import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, waLink } from '../data/invitesData';
import { WhatsAppIcon } from './Icons3D';

export default function Footer() {
  return (
    <>
      <footer className="border-t border-amber-300/15 bg-emeraldObsidian-950/95 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img src="/assets/logo_cyp.webp" alt="CyP Invitaciones" className="h-14 w-14 rounded-full border border-amber-300/45 object-cover" />
                <div>
                  <p className="font-display text-2xl font-bold text-white">CyP Invitaciones</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-goldGlow">
                    Invitaciones Interactivas &amp; Videos 3D
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                Diseñamos invitaciones web interactivas, videos MP4 en 3D y música personalizada para bodas, XV años, bautizos, cumpleaños, graduaciones, misas de honras y todo tipo de celebraciones en Perú y el extranjero.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-goldGlow">Secciones</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="transition hover:text-goldGlow">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-goldGlow">Atención Directa</h3>
              <p className="mt-4 text-sm text-slate-400">
                ¿Tienes fecha para tu evento? Escríbenos ahora, te enviamos muestras de videos 3D al privado y separamos tu diseño hoy mismo.
              </p>
              <a
                href={waLink('Hola CyP Invitaciones, quiero consultar disponibilidad y pedir mi invitación ✨')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Oficial</span>
              </a>
            </div>
          </div>

          <div className="my-8 h-px bg-gradient-to-r from-transparent via-amber-300/30 to-transparent" />
          <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 CyP Invitaciones para Eventos · Lima, Perú.</p>
            <p>Entrega 24–48 h · Pago seguro 50/50 vía Yape y Plin</p>
          </div>
        </div>
      </footer>

      <a
        href={waLink('Hola CyP Invitaciones, vengo de su catálogo y quiero pedir mi modelo aquí ✨')}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-pulse fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-waGreen px-4 py-3 text-xs font-extrabold text-white shadow-waGlow transition hover:scale-105 hover:bg-waHover sm:px-5 sm:py-3.5 sm:text-sm"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Pide tu modelo aquí</span>
      </a>
    </>
  );
}
