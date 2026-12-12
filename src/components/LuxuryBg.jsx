import React from 'react';
import { motion } from 'framer-motion';

export default function LuxuryBg() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="luxury-grid absolute inset-0 opacity-75" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 -top-24 h-[480px] w-[480px] rounded-full bg-amber-400/15 blur-[130px]"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.14, 0.25, 0.14] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full bg-emerald-500/15 blur-[130px]"
      />
    </div>
  );
}
