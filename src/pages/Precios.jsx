import React, { useState } from 'react';
import { waLink } from '../data/invitesData';
import AudioGuideBar from '../components/AudioGuideBar';
import TiltCard from '../components/TiltCard';
import { WhatsAppIcon } from '../components/Icons3D';

const EVENT_OPTIONS = [
  { label: 'Boda / Matrimonio', promo: false },
  { label: 'Fiesta de XV años', promo: false },
  { label: 'Bautizo', promo: false },
  { label: 'Cumpleaños / Cortapelo', promo: false },
  { label: '★ Graduación o Promoción (Promo 1.er Modelo)', promo: true },
  { label: '★ Misa de Honras / Cabo de Año (Promo)', promo: true },
  { label: '★ Baby Shower o Revelación (Promo)', promo: true },
  { label: '★ Primera Comunión o Confirmación (Promo)', promo: true },
  { label: '★ Aniversario de Bodas (Promo)', promo: true },
  { label: '★ Evento Corporativo o Inauguración (Promo)', promo: true },
];

export default function Precios() {
  const [eventIdx, setEventIdx] = useState(0);
  const [web, setWeb] = useState(true);
  const [video, setVideo] = useState(true);
  const [music, setMusic] = useState(true);
  const [date, setDate] = useState('');

  const ev = EVENT_OPTIONS[eventIdx];
  const regular = (web ? 70 : 0) + (video ? 50 : 0) + (music ? 20 : 0);
  let total = regular;
  let tag = 'Tarifa estándar';

  if (ev.promo) {
    if (web && video && music) {
      total = 80;
      tag = 'Pack Promo 1.er Modelo';
    } else {
      total = (web ? 50 : 0) + (video ? 40 : 0) + (music ? 10 : 0);
      tag = 'Tarifa Promo 1.er Modelo';
    }
  } else {
    if (web && video && music) {
      total = 110;
      tag = 'Combo VIP Full aplicado';
    } else if (web && video) {
      total = 100;
      tag = 'Combo Dúo aplicado';
    }
  }

  const savings = Math.max(0, regular - total);
  const selected = [web && 'Web Interactiva', video && 'Video MP4 3D', music && 'Música Personalizada']
    .filter(Boolean)
    .join(' + ');

  const waMsg = `Hola CyP Invitaciones ✨ Quiero cotizar mi pedido:\n🎉 Evento: ${ev.label}\n📦 Servicios: ${selected || 'Consulta'}\n💰 Total estimado: S/ ${total}${
    date ? `\n📅 Fecha aprox.: ${date}` : ''
  }`;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-goldGlow">Tarifas Claras · Pago Único</span>
            <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
              Precios, Combos y Cotizador Inteligente
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              Separa con el 50% por Yape o Plin y cancela el resto al aprobar tu diseño.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AudioGuideBar />
          </div>
        </div>

        {/* 2 Combos Estrella */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <TiltCard className="p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-bold text-goldGlow">Ahorras S/ 20</span>
                <span className="text-xs text-slate-500 line-through">Antes S/ 120</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold text-white">Combo Dúo</h2>
              <p className="mt-1 text-sm text-slate-400">Invitación Web Interactiva + Video Invitación MP4 3D</p>
              <div className="mt-4 font-display text-5xl font-bold text-white">S/ 100</div>
            </div>
            <a
              href={waLink('Hola CyP Invitaciones, quiero el COMBO DÚO (Web + Video MP4 3D) a S/ 100 ✨')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Elegir Combo Dúo (S/ 100)</span>
            </a>
          </TiltCard>

          <TiltCard className="p-8 border-amber-300/60 shadow-goldGlow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full btn-gold px-3.5 py-1 text-xs font-extrabold">★ Más Vendido · Ahorras S/ 30</span>
                <span className="text-xs text-slate-500 line-through">Antes S/ 140</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold text-white">Combo VIP Full</h2>
              <p className="mt-1 text-sm text-slate-300">Invitación Web + Video MP4 3D + Música Personalizada</p>
              <div className="mt-4 font-display text-5xl font-bold text-goldGlow">S/ 110</div>
            </div>
            <a
              href={waLink('Hola CyP Invitaciones, quiero el COMBO VIP FULL (Web + Video + Música Personalizada) a S/ 110 👑')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Elegir Combo VIP Full (S/ 110)</span>
            </a>
          </TiltCard>
        </div>

        {/* Cotizador Interactivo */}
        <div className="glass-panel mt-12 rounded-[32px] p-6 sm:p-10 border-amber-300/35">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-goldGlow">1. Tipo de evento</label>
                <select
                  value={eventIdx}
                  onChange={(e) => setEventIdx(Number(e.target.value))}
                  className="mt-2 w-full rounded-2xl border border-amber-300/35 bg-emeraldObsidian-950 px-4 py-3.5 text-sm font-semibold text-white focus:border-amber-300 focus:outline-none"
                >
                  {EVENT_OPTIONS.map((o, i) => (
                    <option key={o.label} value={i}>{o.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-goldGlow">2. Servicios</span>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {[
                    ['Web Interactiva', web, setWeb],
                    ['Video MP4 3D', video, setVideo],
                    ['Música Extra', music, setMusic],
                  ].map(([lbl, val, fn]) => (
                    <label
                      key={lbl}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-bold ${
                        val ? 'border-amber-300 bg-amber-300/15 text-white' : 'border-white/10 bg-emeraldObsidian-950/60 text-slate-400'
                      }`}
                    >
                      <input type="checkbox" checked={val} onChange={(e) => fn(e.target.checked)} className="h-4 w-4 accent-amber-400" />
                      <span>{lbl}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-goldGlow">3. Fecha aproximada (opcional)</label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="Ej. 27 de diciembre de 2026"
                  className="mt-2 w-full rounded-2xl border border-amber-300/30 bg-emeraldObsidian-950 px-4 py-3 text-sm text-white focus:border-amber-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-amber-300/35 bg-emeraldObsidian-950/90 p-7 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-goldGlow">Resumen</span>
                <div className="mt-3 font-display text-6xl font-bold text-white">S/ {total}</div>
                <p className="mt-2 text-xs font-bold text-emerald-400">
                  {savings > 0 ? `¡Ahorras S/ ${savings}! (${tag})` : tag}
                </p>
                <div className="my-5 h-px bg-amber-300/20" />
                <p className="text-xs text-slate-300">{selected || 'Selecciona al menos un servicio'}</p>
              </div>
              <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa mt-6 flex w-full items-center justify-center gap-2 rounded-full py-4 text-sm font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Enviar pedido por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
