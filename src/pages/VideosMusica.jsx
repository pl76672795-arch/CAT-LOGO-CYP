import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Music, Video } from 'lucide-react';
import { waLink } from '../data/invitesData';
import AudioGuideBar from '../components/AudioGuideBar';
import TiltCard from '../components/TiltCard';
import { WhatsAppIcon } from '../components/Icons3D';

export default function VideosMusica() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-goldGlow">Impacto Audiovisual</span>
            <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
              Videos MP4 en 3D y Música Personalizada
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              Eleva la emoción de tu celebración con un video animado listo para estados de WhatsApp y una canción original compuesta con sus nombres y fecha.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AudioGuideBar />
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <TiltCard className="flex flex-col justify-between p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-300/15 px-3.5 py-1 text-xs font-bold text-goldGlow">
                  <Video className="h-3.5 w-3.5" /> Formato Vertical HD
                </span>
                <span className="font-display text-4xl font-bold text-white">S/ 50</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold text-white">Video Invitación MP4 en 3D</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Ideal para WhatsApp, Estados, Reels y TikTok. Incluye animaciones fluidas, transiciones cinematográficas, tus fotos, textos clave y música.
              </p>
              <div className="mt-6 rounded-2xl border border-amber-300/30 bg-emeraldObsidian-950/80 p-4 text-xs text-slate-300 flex gap-3">
                <Lock className="h-4 w-4 shrink-0 text-goldGlow mt-0.5" />
                <span>
                  <strong className="text-white">Muestras exclusivas al privado:</strong> enviamos nuestros videos reales directo a tu WhatsApp en máxima calidad.
                </span>
              </div>
            </div>
            <a
              href={waLink('Hola CyP Invitaciones, quiero ver muestras de Videos Invitación MP4 3D al privado (S/ 50) 🎬')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-7 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Pedir muestras de videos al privado</span>
            </a>
          </TiltCard>

          <TiltCard className="flex flex-col justify-between p-8 border-amber-300/45 shadow-goldGlow">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full btn-gold px-3.5 py-1 text-xs font-extrabold">
                  <Music className="h-3.5 w-3.5" /> Servicio Extra Exclusivo
                </span>
                <span className="font-display text-4xl font-bold text-goldGlow">S/ 20</span>
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold text-white">Música Personalizada Original</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Componemos una canción original con sus nombres, historia y fecha del evento en bachata suave, balada romántica, pop acústico o vals. Te entregamos el MP3 completo de recuerdo.
              </p>
            </div>
            <a
              href={waLink('Hola CyP Invitaciones, quiero pedir el servicio extra de Música Personalizada (S/ 20) 🎵')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-7 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Pedir mi canción personalizada</span>
            </a>
          </TiltCard>
        </div>

        <div className="glass-panel mt-12 rounded-3xl p-8 text-center border-amber-300/35">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-goldGlow">Ahorra S/ 30</span>
          <h3 className="mt-2 font-display text-3xl font-bold text-white">
            Llévate Web + Video + Música Personalizada por solo S/ 110
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/precios" className="btn-gold rounded-full px-7 py-3.5 text-xs font-extrabold">
              Ir al Cotizador y Combos →
            </Link>
            <Link to="/primer-modelo" className="rounded-full border border-amber-300/40 px-7 py-3.5 text-xs font-bold text-goldGlow hover:bg-amber-300/10">
              ★ ¿Evento nuevo? Los 3 a S/ 80
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
