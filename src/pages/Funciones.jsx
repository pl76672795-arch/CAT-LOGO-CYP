import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Calendar, Gift, MapPin, MailOpen, CheckCircle2 } from 'lucide-react';
import AudioGuideBar from '../components/AudioGuideBar';

const MODULES = [
  { id: 'yape', badge: 'Regalos sin Estrés', title: 'QR de Yape / Plin', short: 'Mesa de regalos moderna con QR descargable en 1 toque.', icon: Gift },
  { id: 'fotos', badge: 'Recuerdos en Vivo', title: 'QR Grupo WhatsApp de Fotos', short: 'Recopila todas las fotos y videos que graben tus invitados.', icon: Camera },
  { id: 'rsvp', badge: 'Organización', title: 'Confirmación RSVP a WhatsApp', short: 'Nombre, acompañantes y mensaje llegan directo a tu chat.', icon: CheckCircle2 },
  { id: 'maps', badge: 'Cero Pérdidas', title: 'GPS Google Maps + Calendar', short: 'Ruta exacta con 1 toque y recordatorio automático.', icon: MapPin },
  { id: 'sobre', badge: 'Factor Wow', title: 'Sobre Animado 3D + Música', short: 'Apertura elegante con sello dorado y canción al abrir.', icon: MailOpen },
  { id: 'itinerario', badge: 'Todo en Orden', title: 'Cuenta Regresiva + Itinerario', short: 'Reloj en vivo, horarios, dress code y envíos ilimitados.', icon: Calendar },
];

export default function Funciones() {
  const [active, setActive] = useState('yape');

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-goldGlow">Simulador Interactivo</span>
            <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
              Mira todo lo que incluye tu Invitación Web
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              Toca cada módulo a la izquierda para probar cómo lo verán tus invitados en su celular sin descargar ninguna aplicación.
            </p>
          </div>
          <div className="lg:col-span-5">
            <AudioGuideBar />
          </div>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
            {MODULES.map((m, idx) => {
              const Icon = m.icon;
              const isAct = active === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(m.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    isAct
                      ? 'border-amber-300 bg-amber-300/15 shadow-goldGlow'
                      : 'glass-panel hover:border-amber-300/45'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-goldGlow">
                      0{idx + 1} · {m.badge}
                    </span>
                    <Icon className="h-4 w-4 text-goldGlow" />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{m.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{m.short}</p>
                </button>
              );
            })}
          </div>

          {/* 3D Smartphone Preview */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[320px] rounded-[46px] border-2 border-amber-300/40 bg-emeraldObsidian-950 p-3.5 shadow-goldGlow">
              <div className="min-h-[430px] rounded-[36px] bg-gradient-to-b from-emeraldObsidian-900 to-emeraldObsidian-950 p-6 flex flex-col justify-between text-center border border-white/10">
                <div className="mx-auto h-1.5 w-16 rounded-full bg-white/20" />
                <div className="my-auto py-4">
                  {active === 'yape' && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldGlow">Mesa de Regalos</span>
                      <h4 className="mt-2 font-display text-2xl font-bold text-white">QR Yape / Plin</h4>
                      <p className="mt-1 text-xs text-slate-400">Descargable en 1 toque para tus invitados</p>
                      <div className="mx-auto mt-5 flex h-32 w-32 items-center justify-center rounded-2xl bg-white p-3 text-emeraldObsidian-950 font-display font-bold text-xs">
                        QR YAPE / PLIN
                      </div>
                    </>
                  )}
                  {active === 'fotos' && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldGlow">Álbum Colaborativo</span>
                      <h4 className="mt-2 font-display text-2xl font-bold text-white">Grupo WhatsApp de Fotos</h4>
                      <p className="mt-2 text-xs text-slate-300">Todos tus invitados suben sus fotos y videos en un solo lugar.</p>
                      <div className="mt-5 rounded-full btn-wa py-2.5 text-xs font-bold">Unirme al Grupo</div>
                    </>
                  )}
                  {active === 'rsvp' && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldGlow">Confirmación RSVP</span>
                      <h4 className="mt-2 font-display text-2xl font-bold text-white">Confirma tu Asistencia</h4>
                      <div className="mt-4 space-y-2 text-xs text-left">
                        <div className="rounded-xl bg-white/10 px-3 py-2 text-white">Nombre: Familia Rojas</div>
                        <div className="rounded-xl bg-white/10 px-3 py-2 text-white">Acompañantes: 2 adultos</div>
                        <div className="rounded-full btn-wa py-2.5 text-center font-bold">Confirmar por WhatsApp</div>
                      </div>
                    </>
                  )}
                  {active === 'maps' && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldGlow">Ubicación Exacta</span>
                      <h4 className="mt-2 font-display text-2xl font-bold text-white">Google Maps + Calendar</h4>
                      <p className="mt-2 text-xs text-slate-300">Ruta GPS directa a la iglesia y recepción sin que nadie se pierda.</p>
                      <div className="mt-5 rounded-full btn-gold py-2.5 text-xs font-extrabold">Abrir en Google Maps ↗</div>
                    </>
                  )}
                  {active === 'sobre' && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldGlow">Primera Impresión</span>
                      <h4 className="mt-2 font-display text-2xl font-bold text-white">Sobre Animado 3D</h4>
                      <p className="mt-2 text-xs text-slate-300">Sello dorado interactivo que abre tu invitación con música.</p>
                      <div className="mt-5 inline-block rounded-full border border-amber-300/50 px-4 py-2 text-xs font-bold text-goldGlow">
                        Tocar para abrir sobre
                      </div>
                    </>
                  )}
                  {active === 'itinerario' && (
                    <>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-goldGlow">Cuenta Regresiva</span>
                      <div className="mt-4 grid grid-cols-4 gap-1.5">
                        {[['18', 'DÍAS'], ['09', 'HRS'], ['42', 'MIN'], ['15', 'SEG']].map(([n, l]) => (
                          <div key={l} className="rounded-xl bg-amber-300/15 border border-amber-300/30 py-2">
                            <span className="block font-display text-lg font-bold text-white">{n}</span>
                            <span className="text-[9px] text-goldGlow">{l}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 text-xs text-slate-300">Horarios, dress code y padrinos siempre ordenados.</p>
                    </>
                  )}
                </div>
                <span className="text-[10px] text-slate-500">CyP Invitaciones · Simulador en Vivo</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link to="/precios" className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-extrabold">
            <span>Ver Precios y Cotizador →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
