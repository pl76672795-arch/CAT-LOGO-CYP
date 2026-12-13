import AnimatedCounter from '../components/AnimatedCounter';
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Infinity as InfinityIcon, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { PROJECTS, waLink } from '../data/invitesData';
import AudioGuideBar from '../components/AudioGuideBar';
import ProjectCard from '../components/ProjectCard';
import TiltCard from '../components/TiltCard';
import { WhatsAppIcon } from '../components/Icons3D';

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-300/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-goldGlow">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Catálogo Digital 2026 · Perú y Extranjero</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[62px]">
                Invitaciones digitales que{' '}
                <span className="text-gradient-gold">emocionan</span> antes de que empiece tu evento.
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Sorprende a tus invitados con una <strong className="text-white">Invitación Web Interactiva</strong> con sobre animado, QR de Yape/Plin, álbum grupal de WhatsApp, GPS y confirmación directa a tu celular, además de <strong className="text-white">Videos MP4 en 3D</strong> y <strong className="text-white">Música Personalizada</strong>.
              </p>

              {/* VISIBLE AUTO-PLAYING AUDIO GUIDE */}
              <div className="mt-7 max-w-xl">
                <AudioGuideBar />
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/catalogo"
                  className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
                >
                  <span>Explorar 19 Diseños en Vivo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waLink('Hola CyP Invitaciones, vi su web y quiero cotizar mi invitación ✨')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Pide tu modelo aquí</span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Web Interactiva', val: 70, to: '/precios' },
                  { label: 'Regalos en Vivo', val: 90, to: '/precios' },
                  { label: 'Video MP4 3D', val: 50, to: '/videos-musica' },
                  { label: 'Combo VIP Full', val: 110, to: '/precios', gold: true },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`rounded-2xl p-3 text-center transition ${
                      item.gold
                        ? 'border border-amber-300/60 bg-amber-300/15 hover:bg-amber-300/25'
                        : 'glass-panel hover:border-amber-300/50'
                    }`}
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-goldGlow">{item.label}</span>
                    <span className="mt-0.5 block font-display text-2xl font-bold text-white">
                      <AnimatedCounter value={item.val} prefix="S/ " />
                    </span>
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* RIGHT 3D SHOWCASE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <TiltCard className="mx-auto max-w-md p-5 shadow-goldGlow">
                <div className="relative overflow-hidden rounded-2xl border border-amber-300/30">
                  <img
                    src="/assets/card_boda_olivo.webp"
                    alt="Invitación Digital CyP"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-emeraldObsidian-950/85 px-3 py-1.5 border border-amber-300/40 backdrop-blur-md">
                    <img src="/assets/logo_cyp.webp" alt="CyP" className="h-5 w-5 rounded-full object-cover" />
                    <span className="text-[10px] font-bold text-goldGlow">CyP Invitaciones</span>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl border border-amber-300/20 bg-emeraldObsidian-950/80 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-goldGlow">Todo Incluido</span>
                  <p className="mt-1 font-display text-lg font-bold text-white">QR Yape/Plin · Álbum WhatsApp · GPS · RSVP</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Envíos ilimitados</span>
                    <Link to="/funciones" className="btn-gold rounded-full px-4 py-1.5 text-[11px] font-extrabold">
                      Probar Demo →
                    </Link>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-emeraldObsidian-950/70 p-2.5 border border-amber-300/15">
                    <Zap className="mx-auto h-4 w-4 text-goldGlow" />
                    <span className="mt-1 block text-[10px] font-bold text-white">24–48 h</span>
                  </div>
                  <div className="rounded-xl bg-emeraldObsidian-950/70 p-2.5 border border-amber-300/15">
                    <InfinityIcon className="mx-auto h-4 w-4 text-goldGlow" />
                    <span className="mt-1 block text-[10px] font-bold text-white">Ilimitado</span>
                  </div>
                  <div className="rounded-xl bg-emeraldObsidian-950/70 p-2.5 border border-amber-300/15">
                    <ShieldCheck className="mx-auto h-4 w-4 text-goldGlow" />
                    <span className="mt-1 block text-[10px] font-bold text-white">Pago 50/50</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED DESIGNS */}
      <section className="border-t border-amber-300/15 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-goldGlow">Colección Destacada</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">Prueba nuestros diseños favoritos</h2>
            </div>
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-6 py-3 text-xs font-bold text-goldGlow transition hover:bg-amber-300/20"
            >
              <span>Ver los 19 modelos completos</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* PROMO 1ER MODELO BANNER */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="glass-panel rounded-[32px] border-amber-300/40 p-8 sm:p-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <span className="inline-block rounded-full btn-gold px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest">
                ★ Promo Primer Modelo
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold text-white">
                ¿Graduación, misa de honras, baby shower o comunión?
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Estrena tu categoría con precio de lanzamiento: <strong className="text-white">Web S/ 50</strong>, <strong className="text-white">Video MP4 S/ 40</strong>, <strong className="text-white">Música S/ 10</strong> o <strong className="text-goldGlow">los 3 juntos por solo S/ 80</strong>.
              </p>
            </div>
            <Link
              to="/primer-modelo"
              className="btn-gold shrink-0 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
            >
              <span>Ver las 8 categorías</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
