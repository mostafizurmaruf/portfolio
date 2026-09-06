"use client";
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, FolderGit2, Sparkles, Dot } from 'lucide-react';

const workModes = ['Remote Work', 'Hybrid', 'On Site'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Hero() {
  const [modeIndex, setModeIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setModeIndex((prev) => (prev + 1) % workModes.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div variants={item} className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50/80 px-3.5 py-1.5 text-sm font-medium text-violet-700 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-600" />
            </span>
            Open for Opportunities
            <Dot className="h-4 w-4 text-violet-400" />
            <span className="relative inline-grid overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={workModes[modeIndex]}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
                  className="col-start-1 row-start-1 whitespace-nowrap"
                >
                  {workModes[modeIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink-900 sm:text-6xl lg:text-[4.2rem]"
          >
            I build
            <span className="relative mx-2 inline-block overflow-hidden">
              <span className="relative z-10 bg-gradient-to-br from-violet-700 via-violet-600 to-violet-500 bg-clip-text text-transparent">
                full-stack
              </span>
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-20 skew-x-[-20deg] w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                animate={{ left: ['-60%', '150%'] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.3, ease: 'easeInOut' }}
              />
              <motion.svg
                className="pointer-events-none absolute -bottom-1 left-0 z-0 w-full"
                viewBox="0 0 300 18"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.9, ease: 'easeInOut' }}
              >
                <motion.path d="M3 13 Q150 3 297 11" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
              </motion.svg>
            </span>
            web & mobile experiences that feel effortless.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-ink-700">
            Full-Stack Developer specializing in React, Flutter, Laravel and scalable backend
            architecture. I turn ambitious product ideas into polished, production-ready
            software — end to end.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-violet transition-transform hover:scale-[1.03] active:scale-95"
            >
              <span className="absolute inset-0 -z-10 bg-gradient-to-r from-violet-400 to-violet-300 opacity-0 blur-lg transition-opacity group-hover:opacity-60" />
              View Projects
              <FolderGit2 className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-violet-300 bg-white px-6 py-3.5 text-sm font-semibold text-violet-700 shadow-soft transition-all hover:border-violet-500 hover:shadow-glow-violet"
            >
              Hire Me
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            {[
              { value: '5+', label: 'Years building' },
              { value: '200+', label: 'Projects shipped' },
              { value: '50', label: 'Happy clients' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <span className="font-display text-2xl font-bold text-ink-900">{stat.value}</span>
                <span className="max-w-[6rem] text-sm leading-tight text-ink-500">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            {/* Glow */}
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-300/40 to-violet-100/20 blur-3xl" />

            {/* Code card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-card-hover backdrop-blur"
            >
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs font-medium text-ink-500">developer.ts</span>
              </div>
              <pre className="p-5 text-sm leading-relaxed">
                <code className="block space-y-1.5">
                  <span className="block">
                    <span className="text-violet-600">const</span>{' '}
                    <span className="text-ink-900">developer</span>{' '}
                    <span className="text-ink-500">=</span> {'{'}
                  </span>
                  <span className="block text-ink-500">
                    <span className="text-violet-600">name</span>:{' '}
                    <span className="text-emerald-600">&apos;Mostafizur Rahman Maruf&apos;</span>,
                  </span>
                  <span className="block text-ink-500">
                    <span className="text-violet-600">role</span>:{' '}
                    <span className="text-emerald-600">&apos;Full-Stack Engineer&apos;</span>,
                  </span>
                  <span className="block text-ink-500">
                    <span className="text-violet-600">stack</span>:{' '}
                    <span className="text-emerald-600">&apos;React&apos;</span>,{' '}
                    <span className="text-emerald-600">&apos;Flutter&apos;</span>,{' '}
                    <span className="text-emerald-600">&apos;Node&apos;</span>,
                    <span className="text-emerald-600">&apos;Laravel&apos;</span>,
                  </span>
                  <span className="block text-ink-500">
                    <span className="text-violet-600">focus</span>:{' '}
                    <span className="text-emerald-600">&apos;craft &amp; performance&apos;</span>,
                  </span>
                  <span className="block text-ink-500">
                    <span className="text-violet-600">available</span>:{' '}
                    <span className="text-violet-600">true</span>,
                  </span>
                  <span className="block text-ink-500">{'}'};</span>
                </code>
              </pre>
            </motion.div>

            {/* Floating chips */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -left-6 bottom-0 hidden rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-soft sm:block"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-ink-700">
                <Sparkles className="h-4 w-4 text-violet-500" />
                Pixel-perfect UI
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute -right-4 top-0 hidden rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-soft sm:block"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-ink-700">
                <span className="flex h-2 w-2 rounded-full bg-green-500" />
                99.9% uptime
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
