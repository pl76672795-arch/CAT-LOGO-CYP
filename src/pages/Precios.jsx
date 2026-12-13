import React, { useState } from 'react';
import AnimatedCounter from '../components/AnimatedCounter';
import { waLink } from '../data/invitesData';
import AudioGuideBar from '../components/AudioGuideBar';
import TiltCard from '../components/TiltCard';
import { WhatsAppIcon } from '../components/Icons3D';

const EVENT_OPTIONS = [
  { label: 'Boda / Matrimonio', promo: false },
  { label: 'Fiesta de XV años', promo: false },
  { label: 'Baby Shower / Revelación', promo: false },
  { label: 'Bautizo', promo: false },
  { label: 'Cumpleaños / Cortapelo', promo: false },
  { label: '★ Graduación o Promoción (Promo 1.er Modelo)', promo: true },
  { label: '★ Misa de Honras / Cabo de Año (Promo)', promo: true },
  { label: '★ Primera Comunión o Confirmación (Promo)', promo: true },
  { label: '★ Aniversario de Bodas (Promo)', promo: true },
  { label: '★ Evento Corporativo o Inauguración (Promo)', promo: true },
];

export default function Precios() {
  const [eventIdx, setEventIdx] = useState(0);
  const [web, setWeb] = useState(true);
  const [giftLive, setGiftLive] = useState(false);
  const [video, setVideo] = useState(true);
  const [music, setMusic] = useState(true);
  const [date, setDate] = useState('');

  const ev = EVENT_OPTIONS[eventIdx];
  const giftAddon = web && giftLive ? 20 : 0;
  const regular = (web ? 70 : 0) + giftAddon + (video ? 50 : 0) + (music ? 20 : 0);
  let total = regular;
  let tag = 'Tarifa estándar';

  if (ev.promo) {
    if (web && video && music) {
      total = 80 + giftAddon;
      tag = 'Pack Promo 1.er Modelo';
    } else {
      total = (web ? 50 : 0) + giftAddon + (video ? 40 : 0) + (music ? 10 : 0);
      tag = 'Tarifa Promo 1.er Modelo';
    }
  } else {
    if (web && video && music) {
      total = 110 + giftAddon;
      tag = 'Combo VIP Full aplicado';
    } else if (web && video) {
      total = 100 + giftAddon;
      tag = 'Combo Dúo aplicado';
    }
  }

  const savings = Math.max(0, regular - total);
  const selected = [
    web && (giftLive ? 'Web Interactiva + Sistema de Regalos en Vivo' : 'Web Interactiva'),
    video && 'Video MP4 3D',
    music && 'Música Personalizada',
  ]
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
              <div className="mt-4 font-display text-5xl font-bold text-white">
                <AnimatedCounter value={100} prefix="S/ " />
              </div>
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
              <div className="mt-4 font-display text-5xl font-bold text-goldGlow">
                <AnimatedCounter value={110} prefix="S/ " />
              </div>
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
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {[
                    ['Web Interactiva (desde S/ 70)', web, (v) => { setWeb(v); if (!v) setGiftLive(false); }],
                    ['Sistema de Regalos en Vivo (+S/ 20)', giftLive, (v) => { setGiftLive(v); if (v) setWeb(true); }],
                    ['Video MP4 3D (S/ 50)', video, setVideo],
                    ['Música Personalizada (S/ 20)', music, setMusic],
                  ].map(([lbl, val, fn]) => (
                    <label
                      key={lbl}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3.5 text-xs font-bold transition ${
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
                <div className="mt-3 font-display text-6xl font-bold text-white">
                  <AnimatedCounter value={total} prefix="S/ " duration={550} />
                </div>
                <p className="mt-2 text-xs font-bold text-emerald-400">
                  {savings > 0 ? `¡Ahorras S/ ${savings}! (${tag})` : tag}
                </p>
                <div className="my-5 h-px bg-amber-300/20" />
                <p className="text-xs leading-relaxed text-slate-300">{selected || 'Selecciona al menos un servicio'}</p>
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

        {/* Destacado Sistema de Regalos en Vivo S/ 90 */}
        <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-amber-400/35 bg-gradient-to-r from-emerald-950/90 via-[#082018] to-amber-950/40 p-6 shadow-[0_0_40px_rgba(212,175,55,0.12)] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-xs font-semibold tracking-wide text-amber-200">
                ★ NUEVA TECNOLOGÍA · SIN REGALOS REPETIDOS
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Sistema de Regalos en Vivo · <span className="text-amber-300"><AnimatedCounter value={90} prefix="S/ " /></span>
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-emerald-100/80">
                Tus invitados ven la lista de regalos en tiempo real y marcan cuál llevarán al instante para que nadie repita obsequios. Ideal para <strong className="text-white">Baby Shower, Bodas y XV Años</strong> (web base desde <strong className="text-amber-200">S/ 70</strong>, +S/ 20 por el módulo en vivo).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://invitacion-beby-shower.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-amber-300/50 bg-amber-400/15 px-4 py-3 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/25"
              >
                Ver Demo Baby Shower ↗
              </a>
              <a
                href={waLink('Hola CyP Invitaciones, quiero cotizar una invitación web con Sistema de Regalos en Vivo (S/ 90).')}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 px-5 py-3 text-sm font-bold text-emerald-950 shadow-lg transition hover:brightness-110"
              >
                Pedir con Regalos en Vivo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
