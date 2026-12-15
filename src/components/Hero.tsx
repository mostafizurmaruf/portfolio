"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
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
  const sectionRef = useRef<HTMLElement>(null);
  // Pause the decorative background (and the typewriter) once the hero is off-screen.
  const inView = useInView(sectionRef, { margin: '200px 0px' });
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(40);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {inView && <HeroBackground smoothX={smoothX} smoothY={smoothY} />}
      <div className="relative z-10 my-auto grid w-full grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-14 xl:px-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50/80 px-3.5 py-1.5 text-sm font-medium text-violet-700 backdrop-blur"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-600" />
            </span>
            <span className="whitespace-nowrap">Open for Opportunities</span>
            <Dot className="h-4 w-4 shrink-0 text-violet-400" />
            <Typewriter words={workModes} active={inView} />
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[min(2.75rem,11.8vw)] font-bold leading-[1.04] tracking-tight text-ink-900 sm:text-6xl lg:text-[4rem] xl:text-[5.25rem]"
          >
            Turn Your{' '}
            <span className="block whitespace-nowrap">Digital Dreams</span>{' '}
            Into{' '}
            <span className="relative inline-block overflow-hidden pb-[0.12em] align-top">
              <span className="relative z-10 bg-gradient-to-br from-bright-700 via-bright-600 to-bright-500 bg-clip-text text-transparent">
                Reality
              </span>
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 z-20 skew-x-[-20deg] w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                animate={{ x: ['-180%', '450%'] }}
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
                <motion.path d="M3 13 Q150 3 297 11" className="stroke-violet-300" strokeWidth="4" strokeLinecap="round" />
              </motion.svg>
            </span>
            .
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-700 sm:text-xl">
            I&apos;m a full-stack developer. I build websites and mobile apps with React, Flutter
            and Laravel. Got an idea? Let&apos;s build it together.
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

          <motion.div
            variants={item}
            className="mt-10 grid grid-cols-3 sm:mt-12 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-4"
          >
            {[
              { value: '5+', label: 'Years building' },
              { value: '200+', label: 'Projects shipped' },
              { value: '50', label: 'Happy clients' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 border-slate-200 px-3 first:pl-0 [&:not(:first-child)]:border-l sm:flex-row sm:items-center sm:gap-3 sm:border-0 sm:px-0"
              >
                <span className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">{stat.value}</span>
                <span className="text-xs leading-tight text-ink-500 sm:max-w-[6.5rem] sm:text-[15px]">{stat.label}</span>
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
          <div className="relative mx-auto max-w-md lg:max-w-lg xl:max-w-xl">
            {/* Ambient violet glow */}
            <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-violet-400/40 via-indigo-300/30 to-violet-100/20 blur-3xl" />

            {/* Portrait frame with theme-matched animated backdrop */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="group relative overflow-hidden rounded-[2rem] border border-violet-200/80 bg-gradient-to-br from-violet-600 via-violet-500 to-indigo-600 pt-4 shadow-card-hover"
            >
              {/* Subtle grid & animated inner aura */}
              <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
              <motion.div
                aria-hidden
                animate={{ opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25 blur-3xl"
              />

              {/* Portrait image */}
              <div className="relative z-10 aspect-[5/5.4] w-full overflow-hidden">
                <Image
                  src="/me-hero.png"
                  alt="Mostafizur Rahman Maruf"
                  width={559}
                  height={673}
                  priority
                  className="h-full w-full origin-bottom object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Minimal glassmorphic footer bar */}
              <div className="relative z-20 flex items-center justify-between border-t border-white/15 bg-ink-900/55 px-5 py-3.5 md:bg-ink-900/35 md:backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Mostafizur Rahman Maruf
                  </p>
                  <p className="text-xs text-violet-200">Full-Stack Web &amp; Mobile Engineer</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available
                </span>
              </div>
            </motion.div>

            {/* Floating chips */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -left-6 bottom-20 z-20 hidden rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-soft sm:block"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-ink-700">
                <Sparkles className="h-4 w-4 text-violet-500" />
                Pixel-perfect UI
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute -right-4 top-6 z-20 hidden rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-soft sm:block"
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

/** Types each word out, holds it, deletes it, then moves on to the next. */
function Typewriter({ words, active }: { words: string[]; active: boolean }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[wordIndex];

  useEffect(() => {
    if (!active) return;
    let delay = deleting ? 45 : 95;
    if (!deleting && length === word.length) delay = 1600; // hold the full word
    if (deleting && length === 0) delay = 350; // short pause before the next word

    const id = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(id);
  }, [active, deleting, length, word, words.length]);

  return (
    <span className="relative inline-grid py-0.5">
      <span className="sr-only">{words.join(', ')}</span>
      {/* Invisible copies reserve the widest word, so the pill never resizes */}
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap pr-1">
          {w}
        </span>
      ))}
      <span aria-hidden className="col-start-1 row-start-1 whitespace-nowrap">
        {word.slice(0, length)}
        <span className="ml-px inline-block h-[1em] w-[1.5px] translate-y-[0.15em] animate-caret bg-violet-600" />
      </span>
    </span>
  );
}

const particles = [
  { left: '10%', top: '24%', size: 7, duration: 5.5, delay: 0 },
  { left: '24%', top: '72%', size: 5, duration: 7, delay: 0.8 },
  { left: '44%', top: '18%', size: 6, duration: 6, delay: 0.4 },
  { left: '62%', top: '76%', size: 7, duration: 7.5, delay: 1.2 },
  { left: '82%', top: '24%', size: 6, duration: 6.5, delay: 0.6 },
  { left: '90%', top: '62%', size: 5, duration: 5.8, delay: 1.5 },
];

function HeroBackground({
  smoothX,
  smoothY,
}: {
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
}) {
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, color-mix(in srgb, var(--color-violet-600) 12%, transparent), transparent 70%)`;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden mask-fade-b">
      {/* Interactive cursor spotlight */}
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />

      {/* Phones: static, lighter glows (animated blurs are too heavy for mobile GPUs) */}
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-violet-300/35 blur-[60px] md:hidden" />
      <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-indigo-300/30 blur-[60px] md:hidden" />

      {/* Desktop: animated breathing aurora blobs, beams, rings and particles */}
      <div className="absolute inset-0 hidden md:block">
        <motion.div
          animate={{ x: [0, 45, 0], y: [0, -30, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-20 top-10 h-[28rem] w-[28rem] rounded-full bg-violet-300/35 blur-[100px] will-change-transform"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 32, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute right-[-5rem] top-1/4 h-[30rem] w-[30rem] rounded-full bg-indigo-300/30 blur-[110px] will-change-transform"
        />

        {/* Rotating orbital rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute right-[4%] top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-dashed border-violet-300/60 lg:block"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-violet-500 shadow-[0_0_14px_var(--color-violet-500)]" />
          <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-indigo-500 shadow-[0_0_12px_var(--color-indigo-500)]" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
          className="absolute right-[10%] top-1/2 hidden h-[24rem] w-[24rem] -translate-y-1/2 rounded-full border border-violet-200/70 lg:block"
        >
          <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400" />
        </motion.div>

        {/* Full-span gliding light beams (transform-only, no layout work per frame) */}
        <motion.div
          animate={{ x: ['-20vw', '115vw'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
          className="absolute left-0 top-[26%] h-[1.5px] w-56 bg-gradient-to-r from-transparent via-violet-500/80 to-transparent"
        />
        <motion.div
          animate={{ x: ['115vw', '-20vw'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 2, delay: 1.2, ease: 'easeInOut' }}
          className="absolute left-0 top-[68%] h-[1.5px] w-64 bg-gradient-to-r from-transparent via-indigo-500/70 to-transparent"
        />
        <motion.div
          animate={{ y: ['-20vh', '115vh'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 6, repeat: Infinity, repeatDelay: 2, delay: 0.8, ease: 'easeInOut' }}
          className="absolute left-[20%] top-0 w-[1.5px] h-48 bg-gradient-to-b from-transparent via-violet-500/70 to-transparent"
        />
        <motion.div
          animate={{ y: ['115vh', '-20vh'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 7, repeat: Infinity, repeatDelay: 1.8, delay: 2.2, ease: 'easeInOut' }}
          className="absolute right-[22%] top-0 w-[1.5px] h-48 bg-gradient-to-b from-transparent via-violet-400/70 to-transparent"
        />

        {/* Floating particles */}
        {particles.map((p, i) => (
          <motion.span
            key={i}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -24, 0], opacity: [0.25, 0.8, 0.25], scale: [1, 1.35, 1] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
            className="absolute rounded-full bg-violet-400/60"
          />
        ))}
      </div>
    </div>
  );
}
