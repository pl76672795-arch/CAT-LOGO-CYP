import React from 'react';
import { ExternalLink } from 'lucide-react';
import { waLink } from '../data/invitesData';
import { WhatsAppIcon } from './Icons3D';
import TiltCard from './TiltCard';

export default function ProjectCard({ p }) {
  const msg = `Hola CyP Invitaciones, me encantó el diseño "${p.title}" (${p.categoryLabel}). Quiero cotizarlo para mi evento ✨`;
  return (
    <TiltCard className="flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-emeraldObsidian-900">
        <img
          src={p.img}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emeraldObsidian-950/80 via-transparent to-transparent" />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
          <span className="rounded-full bg-emeraldObsidian-950/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-goldGlow border border-amber-300/30 backdrop-blur-sm">
            {p.categoryLabel}
          </span>
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold text-emeraldObsidian-950">
            {p.tag}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-xl font-bold text-white">{p.title}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{p.styleNote}</p>
        </div>

        <div className="mt-5 flex flex-col gap-2 pt-2 sm:flex-row">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-amber-300/35 bg-white/5 px-4 py-2.5 text-xs font-bold text-goldGlow transition hover:bg-amber-300/15"
          >
            <span>Probar en vivo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Quiero este</span>
          </a>
        </div>
      </div>
    </TiltCard>
  );
}
