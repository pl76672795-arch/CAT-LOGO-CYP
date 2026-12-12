import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AUDIO_GUIDES } from '../data/invitesData';

const AudioCtx = createContext(null);
const MUSIC_LOOP_SRC = '/assets/audio/musica_fondo_loop.mp3';

export function AudioProvider({ children }) {
  const { pathname } = useLocation();
  const audioRef = useRef(null);
  const unlockedRef = useRef(false);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [musicMode, setMusicMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentGuide = AUDIO_GUIDES[pathname] || AUDIO_GUIDES['/'];

  function startTrackForPath(path) {
    const audio = audioRef.current;
    if (!audio) return;
    const guide = AUDIO_GUIDES[path] || AUDIO_GUIDES['/'];
    setMusicMode(false);
    audio.loop = false;
    audio.src = guide.src;
    audio.currentTime = 0;

    if (!userPausedRef.current) {
      audio.play()
        .then(() => {
          unlockedRef.current = true;
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onMeta = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      // Seamlessly switch to continuous background song loop so the page NEVER goes silent
      setMusicMode(true);
      audio.src = MUSIC_LOOP_SRC;
      audio.loop = true;
      audio.currentTime = 0;
      audio.play().catch(() => {});
    };

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnded);

    // Unlock autoplay on first user gesture if browser blocked initial play
    const unlock = () => {
      if (unlockedRef.current || userPausedRef.current) return;
      if (audio.paused && audio.src) {
        audio.play()
          .then(() => {
            unlockedRef.current = true;
            setIsPlaying(true);
          })
          .catch(() => {});
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
      audio.pause();
    };
  }, []);

  // Auto-play each section's narration whenever route changes
  useEffect(() => {
    userPausedRef.current = false;
    startTrackForPath(pathname);
  }, [pathname]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userPausedRef.current = false;
      unlockedRef.current = true;
      audio.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  }

  function seekTo(pct) {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = (pct / 100) * audio.duration;
  }

  return (
    <AudioCtx.Provider
      value={{
        currentGuide,
        isPlaying,
        musicMode,
        currentTime,
        duration,
        togglePlay,
        seekTo,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudioGuide() {
  return useContext(AudioCtx);
}
