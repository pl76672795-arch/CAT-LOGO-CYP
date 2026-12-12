import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS, waLink } from '../data/invitesData';
import AudioGuideBar from '../components/AudioGuideBar';
import { WhatsAppIcon } from '../components/Icons3D';

export default function Preguntas() {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState(0);

  const items = FAQS.filter(
    (f) =>
      !query.trim() ||
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-goldGlow">Transparencia Total</span>
            <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Preguntas Frecuentes</h1>
          </div>
          <div className="lg:col-span-6">
            <AudioGuideBar />
          </div>
        </div>

        <div className="relative mt-10 mb-6">
          <Search className="absolute left-4 top-3.5 h-4 w-4 text-goldGlow" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca tu duda (ej. Yape, entrega, cambios, provincia, música...)"
            className="w-full rounded-full border border-amber-300/35 bg-emeraldObsidian-950/80 py-3 pl-11 pr-5 text-sm text-white placeholder:text-slate-500 focus:border-amber-300 focus:outline-none"
          />
        </div>

        <div className="space-y-3">
          {items.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={f.q}
                className={`glass-panel overflow-hidden rounded-2xl ${f.highlight ? 'border-amber-300/60' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-base font-bold text-white sm:text-lg">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-goldGlow transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="border-t border-amber-300/15 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-300">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="glass-panel mt-12 rounded-3xl p-8 text-center border-amber-300/40">
          <h2 className="font-display text-3xl font-bold text-white">¿Te quedó alguna otra consulta?</h2>
          <a
            href={waLink('Hola CyP Invitaciones, tengo una consulta antes de hacer mi pedido ✨')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa mt-5 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Hablar por WhatsApp ahora</span>
          </a>
        </div>
      </div>
    </div>
  );
}
