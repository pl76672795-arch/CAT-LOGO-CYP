import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, waLink } from '../data/invitesData';
import { WhatsAppIcon } from './Icons3D';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-amber-300/15 bg-emeraldObsidian-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 group">
          <img
            src="/assets/logo_cyp.webp"
            alt="Logo CyP Invitaciones"
            className="h-11 w-11 rounded-full border border-amber-300/45 object-cover shadow-goldGlow transition group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-white">
              CyP <span className="text-goldGlow">Invitaciones</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Para Todo Tipo de Eventos
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-amber-300/15 text-goldGlow ring-1 ring-amber-300/45'
                    : item.highlight
                      ? 'border border-amber-300/45 bg-amber-400/10 text-goldGlow hover:bg-amber-300/20'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink('Hola CyP Invitaciones, vi su catálogo digital y quiero cotizar una invitación para mi evento ✨')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Pedir por WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/30 bg-emeraldObsidian-900 text-goldGlow lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-amber-300/15 bg-emeraldObsidian-950/98 px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-bold ${
                  pathname === item.to ? 'bg-amber-300/15 text-goldGlow' : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={waLink('Hola CyP Invitaciones, quiero pedir mi invitación personalizada ✨')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-3 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Pide tu modelo por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
