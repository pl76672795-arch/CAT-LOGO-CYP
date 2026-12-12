import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useAudioGuide } from './AudioContext';

function fmt(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function AudioGuideBar() {
  const { currentGuide, isPlaying, musicMode, currentTime, duration, togglePlay, seekTo } = useAudioGuide();
  const [showScript, setShowScript] = useState(false);

  const pct = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`glass-panel rounded-3xl p-4 sm:p-5 border-amber-300/30 shadow-goldGlow ${isPlaying ? 'is-playing' : ''}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar audio guía' : 'Reproducir audio guía'}
            className="btn-gold flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldGlow">
                {musicMode ? 'Música Continua ♪' : isPlaying ? 'Audio Guía en Vivo' : 'Audio Guía Automática'}
              </span>
              <span className="eq-bars text-goldGlow" aria-hidden="true">
                <span /><span /><span /><span />
              </span>
            </div>
            <p className="font-display text-base font-bold text-white sm:text-lg leading-snug">
              {currentGuide.title}
            </p>
            <p className="text-xs text-slate-400">{currentGuide.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:shrink-0">
          <span className="font-mono text-xs text-goldGlow">
            {fmt(currentTime)} / {fmt(duration)}
          </span>
          <button
            type="button"
            onClick={() => setShowScript(!showScript)}
            className="rounded-full border border-amber-300/35 px-3 py-1 text-[11px] font-bold text-goldGlow transition hover:bg-amber-300/10"
          >
            {showScript ? 'Ocultar' : 'Ver guía'}
          </button>
        </div>
      </div>

      <div className="mt-3">
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={pct}
          onChange={(e) => seekTo(Number(e.target.value))}
          className="gold-range w-full"
          aria-label="Progreso del audio"
        />
      </div>

      {showScript && (
        <p className="mt-3 rounded-2xl border border-amber-300/20 bg-black/30 px-4 py-3 text-xs leading-relaxed text-slate-300">
          «{currentGuide.script}»
        </p>
      )}
    </div>
  );
}
