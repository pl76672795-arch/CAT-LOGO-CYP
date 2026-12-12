import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CATEGORIES, PROJECTS, waLink } from '../data/invitesData';
import AudioGuideBar from '../components/AudioGuideBar';
import ProjectCard from '../components/ProjectCard';
import { WhatsAppIcon } from '../components/Icons3D';

export default function Catalogo() {
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  const catObj = CATEGORIES.find((c) => c.id === activeCat);
  const isPromo = Boolean(catObj?.isPromo);
  const cleanPromoName = catObj ? catObj.label.replace(' ★', '') : '';

  const filtered = PROJECTS.filter((p) => {
    const matchCat = activeCat === 'all' || p.category === activeCat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.styleNote.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-goldGlow">Portafolio Oficial en Vivo</span>
            <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
              18 Invitaciones Reales listas para probar
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              Filtra por categoría o busca por estilo. Cada tarjeta abre una invitación real funcionando en vivo en tu celular.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AudioGuideBar />
          </div>
        </div>

        {/* Search + Pills */}
        <div className="glass-panel mt-10 rounded-3xl p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-3 h-4 w-4 text-goldGlow" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (isPromo) setActiveCat('all');
                }}
                placeholder="Buscar por boda, safari, XV, rústico, olivo..."
                className="w-full rounded-full border border-amber-300/30 bg-emeraldObsidian-950/80 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-amber-300 focus:outline-none"
              />
            </div>
            <p className="text-xs font-bold text-slate-400">
              {isPromo
                ? `Categoría lista para estrenar: ${cleanPromoName}`
                : `Mostrando ${filtered.length} de ${PROJECTS.length} diseños en vivo`}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const active = c.id === activeCat;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCat(c.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? 'btn-gold'
                      : c.isPromo
                        ? 'border border-amber-300/45 bg-amber-300/10 text-goldGlow hover:bg-amber-300/20'
                        : 'border border-white/10 bg-emeraldObsidian-950/60 text-slate-300 hover:border-amber-300/40 hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {isPromo ? (
          <div className="glass-panel mt-8 rounded-3xl border-amber-300/50 p-8 shadow-goldGlow">
            <span className="inline-block rounded-full btn-gold px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider">
              ★ Promo Sé nuestro Primer Modelo
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Estrena la categoría <span className="text-goldGlow">{cleanPromoName}</span> con precio especial
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300">
              Llévate la <strong className="text-white">Web a S/ 50</strong>, <strong className="text-white">Video MP4 a S/ 40</strong>, <strong className="text-white">Música a S/ 10</strong> o <strong className="text-goldGlow">los 3 por solo S/ 80</strong>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waLink(`Hola CyP Invitaciones, quiero ser su PRIMER MODELO en la categoría ${cleanPromoName} con la promo desde S/ 50 (o los 3 a S/ 80) ⭐`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Quiero ser 1.er Modelo</span>
              </a>
              <Link
                to="/primer-modelo"
                className="inline-flex items-center rounded-full border border-amber-300/40 px-5 py-3.5 text-xs font-bold text-goldGlow hover:bg-amber-300/10"
              >
                Ver las 8 categorías
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
