import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudioGuide } from './AudioContext';

export default function FloatingAudioBtn() {
  const { isPlaying, musicMode, togglePlay } = useAudioGuide();

  return (
    <button
      type="button"
      onClick={togglePlay}
      aria-label={isPlaying ? 'Pausar sonido' : 'Activar sonido'}
      title={isPlaying ? 'Pausar audio' : 'Reproducir audio'}
      className={`fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-bold backdrop-blur-md transition hover:scale-105 ${
        isPlaying
          ? 'border-amber-300/50 bg-emeraldObsidian-950/90 text-goldGlow shadow-goldGlow is-playing'
          : 'border-white/15 bg-emeraldObsidian-950/85 text-slate-400 hover:text-white'
      }`}
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 text-goldGlow" />
          <span className="eq-bars text-goldGlow" aria-hidden="true">
            <span /><span /><span />
          </span>
          <span className="hidden sm:inline">{musicMode ? 'Música' : 'Guía'}</span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4" />
          <span className="hidden sm:inline">Silencio</span>
        </>
      )}
    </button>
  );
}
