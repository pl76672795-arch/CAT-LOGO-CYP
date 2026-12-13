import { motion } from 'framer-motion';

const PARTICLES = [
  { x: '12%', y: '18%', size: 3, dur: 9, delay: 0 },
  { x: '28%', y: '72%', size: 2, dur: 11, delay: 1.2 },
  { x: '45%', y: '25%', size: 3, dur: 10, delay: 0.5 },
  { x: '68%', y: '15%', size: 2, dur: 12, delay: 2.0 },
  { x: '82%', y: '58%', size: 3, dur: 8.5, delay: 0.8 },
  { x: '90%', y: '22%', size: 2, dur: 13, delay: 1.5 },
  { x: '18%', y: '88%', size: 2, dur: 10.5, delay: 2.2 },
  { x: '58%', y: '80%', size: 3, dur: 9.5, delay: 0.3 },
];

export default function LuxuryBg() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04100C]">
      {/* Subtle architectural tech grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.35) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black 35%, transparent 100%)',
        }}
      />

      {/* Emerald aurora orb */}
      <motion.div
        animate={{ x: [0, 40, -25, 0], y: [0, -30, 20, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-emerald-500/15 blur-[120px]"
      />

      {/* Champagne gold orb */}
      <motion.div
        animate={{ x: [0, -35, 30, 0], y: [0, 35, -20, 0], scale: [1, 1.1, 0.94, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-amber-400/12 blur-[125px]"
      />

      {/* Deep teal bottom glow */}
      <motion.div
        animate={{ opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-120px] left-1/3 h-[380px] w-[380px] rounded-full bg-teal-400/12 blur-[120px]"
      />

      {/* Floating golden stardust particles */}
      {PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{ y: [0, -28, 0], opacity: [0.15, 0.75, 0.15] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute rounded-full bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.85)]"
        />
      ))}
    </div>
  );
}
