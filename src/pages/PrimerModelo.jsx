import React from 'react';
import { CUSTOM_EVENTS, waLink } from '../data/invitesData';
import AudioGuideBar from '../components/AudioGuideBar';
import TiltCard from '../components/TiltCard';
import { Icon3D, WhatsAppIcon } from '../components/Icons3D';

export default function PrimerModelo() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full btn-gold px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest">
              ★ Oferta Especial por Categoría Nueva
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
              Sé nuestro Primer Modelo y llévate todo a precio de estreno
            </h1>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ['Web', 'S/ 50'],
                ['Video MP4', 'S/ 40'],
                ['Música', 'S/ 10'],
                ['Los 3 Juntos', 'S/ 80'],
              ].map(([k, v], i) => (
                <div key={k} className={`rounded-2xl p-3 text-center ${i === 3 ? 'border border-amber-300 bg-amber-300/20' : 'glass-panel'}`}>
                  <span className="block text-[10px] font-bold uppercase text-goldGlow">{k}</span>
                  <span className="font-display text-2xl font-bold text-white">{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <AudioGuideBar />
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOM_EVENTS.map((ev) => (
            <TiltCard key={ev.id} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-300/10 border border-amber-300/30">
                    <Icon3D name={ev.icon} />
                  </span>
                  <span className="rounded-full bg-amber-300/15 px-2.5 py-1 text-[10px] font-bold text-goldGlow">
                    Cupo 1.er Modelo
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-white">{ev.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{ev.desc}</p>
              </div>
              <a
                href={waLink(`Hola CyP Invitaciones ⭐ Quiero ser su PRIMER MODELO para "${ev.selectValue}" y aprovechar la promo (Web S/ 50, Video S/ 40, Música S/ 10 o los 3 por S/ 80).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa mt-5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Estrenar categoría</span>
              </a>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  );
}
