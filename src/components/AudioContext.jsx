import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AUDIO_GUIDES } from '../data/invitesData';

const AudioCtx = createContext(null);
const MUSIC_LOOP_SRC = '/assets/audio/musica_fondo_loop.mp3';
const VOL_DUCKED = 0.22;
const VOL_FULL = 0.85;

export function AudioProvider({ children }) {
  const { pathname } = useLocation();
  const voiceRef = useRef(null);
  const bgRef = useRef(null);
  const unlockedRef = useRef(false);
  const userPausedRef = useRef(false);
  const fadeTimerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [musicMode, setMusicMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentGuide = AUDIO_GUIDES[pathname] || AUDIO_GUIDES['/'];

  function clearFade() {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }

  function fadeBgTo(targetVol) {
    const bg = bgRef.current;
    if (!bg) return;
    clearFade();
    const steps = 15;
    const stepVal = (targetVol - bg.volume) / steps;
    let count = 0;
    fadeTimerRef.current = setInterval(() => {
      count += 1;
      if (!bgRef.current) {
        clearFade();
        return;
      }
      if (count >= steps) {
        bgRef.current.volume = targetVol;
        clearFade();
      } else {
        bgRef.current.volume = Math.max(0, Math.min(1, bgRef.current.volume + stepVal));
      }
    }, 60);
  }

  function startTrackForPath(path) {
    const voice = voiceRef.current;
    const bg = bgRef.current;
    if (!voice || !bg) return;

    const guide = AUDIO_GUIDES[path] || AUDIO_GUIDES['/'];
    clearFade();
    setMusicMode(false);

    voice.pause();
    voice.loop = false;
    voice.src = guide.src;
    voice.currentTime = 0;
    voice.volume = 1.0;

    if (guide.needsBed) {
      bg.volume = VOL_DUCKED;
    } else {
      bg.pause();
    }

    if (!userPausedRef.current) {
      const promises = [voice.play()];
      if (guide.needsBed && bg.paused) {
        promises.push(bg.play());
      }
      Promise.all(promises)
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
    const voice = new Audio();
    voice.preload = 'auto';
    voiceRef.current = voice;

    const bg = new Audio(MUSIC_LOOP_SRC);
    bg.preload = 'auto';
    bg.loop = true;
    bg.volume = VOL_DUCKED;
    bgRef.current = bg;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => {
      if (bg.paused) setIsPlaying(false);
    };
    const onTime = () => {
      if (!voice.paused) {
        setCurrentTime(voice.currentTime || 0);
      }
    };
    const onMeta = () => setDuration(voice.duration || 0);

    const onBgTime = () => {
      if (voice.paused || voice.ended) {
        setCurrentTime(bg.currentTime || 0);
        if (bg.duration) setDuration(bg.duration);
      }
    };

    const onEnded = () => {
      // Smoothly bring up the continuous music loop so the site never goes silent
      setMusicMode(true);
      if (bg.paused) {
        bg.currentTime = 0;
        bg.volume = VOL_DUCKED;
        bg.play().catch(() => {});
      }
      fadeBgTo(VOL_FULL);
    };

    voice.addEventListener('play', onPlay);
    voice.addEventListener('pause', onPause);
    voice.addEventListener('timeupdate', onTime);
    voice.addEventListener('loadedmetadata', onMeta);
    voice.addEventListener('ended', onEnded);
    bg.addEventListener('timeupdate', onBgTime);

    const unlock = () => {
      if (unlockedRef.current || userPausedRef.current) return;
      const guide = AUDIO_GUIDES[window.location.pathname] || AUDIO_GUIDES['/'];
      const promises = [];
      if (voice.paused && voice.src && !voice.ended) {
        promises.push(voice.play());
      }
      if (guide.needsBed && bg.paused) {
        bg.volume = VOL_DUCKED;
        promises.push(bg.play());
      }
      if (promises.length) {
        Promise.all(promises)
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
      clearFade();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
      voice.pause();
      bg.pause();
    };
  }, []);

  useEffect(() => {
    userPausedRef.current = false;
    startTrackForPath(pathname);
  }, [pathname]);

  function togglePlay() {
    const voice = voiceRef.current;
    const bg = bgRef.current;
    if (!voice || !bg) return;

    if (isPlaying) {
      userPausedRef.current = true;
      voice.pause();
      bg.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      unlockedRef.current = true;
      const guide = AUDIO_GUIDES[pathname] || AUDIO_GUIDES['/'];
      if (musicMode || voice.ended) {
        bg.volume = VOL_FULL;
        bg.play().then(() => setIsPlaying(true)).catch(() => {});
      } else {
        const promises = [voice.play()];
        if (guide.needsBed) {
          bg.volume = VOL_DUCKED;
          promises.push(bg.play());
        }
        Promise.all(promises).then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  }

  function seekTo(pct) {
    const voice = voiceRef.current;
    if (!voice || !voice.duration) return;
    voice.currentTime = (pct / 100) * voice.duration;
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
