"use client";
import { motion } from 'framer-motion';

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-violet-300/30 blur-[60px] md:blur-[120px] md:animate-pulse-slow" />
      <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-violet-200/40 blur-[60px] md:blur-[120px] md:animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-0 left-1/4 hidden h-[28rem] w-[28rem] rounded-full bg-violet-100/50 blur-[100px] md:block md:animate-pulse-slow" style={{ animationDelay: '4s' }} />
      <motion.div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent"
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
