"use client";
import { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project;
  nextProject: Project;
}

const ease = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const pad = (n: number) => String(n).padStart(2, '0');

export function ProjectDetailView({ project, nextProject }: Props) {
  return (
    <main className="relative">
      <CaseHero project={project} />
      <CaseBody project={project} />
      <NextProject nextProject={nextProject} />
    </main>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function CaseHero({ project }: { project: Project }) {
  const isMobile = project.device === 'mobile';
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(40);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(124, 58, 237, 0.12), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  // Split title so the last word gets the shimmering gradient treatment
  const words = project.title.split(' ');
  const lastWord = words.pop();
  const leading = words.join(' ');

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Background: spotlight + aurora + grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden mask-fade-b">
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <div className="absolute inset-0 grid-bg opacity-60" />
        <motion.div
          animate={{ x: [0, 45, 0], y: [0, -30, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-20 top-10 h-[28rem] w-[28rem] rounded-full bg-violet-300/35 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 32, 0], scale: [1, 1.14, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute right-[-5rem] top-1/4 h-[30rem] w-[30rem] rounded-full bg-indigo-300/30 blur-[110px]"
        />
        <motion.div
          animate={{ left: ['-20%', '115%'], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
          className="absolute top-[30%] h-[1.5px] w-56 bg-gradient-to-r from-transparent via-violet-500/80 to-transparent"
        />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/80 px-3.5 py-1.5 text-sm font-medium text-violet-700 backdrop-blur"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-600" />
            </span>
            Case Study
            <span className="text-violet-300">/</span>
            {isMobile ? <Smartphone className="h-3.5 w-3.5" /> : <Monitor className="h-3.5 w-3.5" />}
            {project.category}
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={item}
            className="mt-6 max-w-5xl font-display text-[2.75rem] font-bold leading-[1.04] tracking-tight text-ink-900 sm:text-6xl lg:text-[5rem] xl:text-[6rem]"
          >
            {leading && <>{leading} </>}
            <span className="relative inline-block overflow-hidden pb-2">
              <span className="relative z-10 bg-gradient-to-br from-violet-700 via-violet-600 to-violet-500 bg-clip-text text-transparent">
                {lastWord}
              </span>
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-20 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/70 to-transparent"
                animate={{ left: ['-60%', '150%'] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.3, ease: 'easeInOut' }}
              />
              <motion.svg
                className="pointer-events-none absolute bottom-0 left-0 z-0 w-full"
                viewBox="0 0 300 18"
                fill="none"
                preserveAspectRatio="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.9, ease: 'easeInOut' }}
              >
                <motion.path d="M3 13 Q150 3 297 11" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
              </motion.svg>
            </span>
          </motion.h1>

          {/* Tagline + actions */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <motion.p
              variants={item}
              className="max-w-2xl text-lg leading-relaxed text-ink-700 sm:text-xl lg:col-span-7"
            >
              {project.tagline} {project.description}
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-ink-900 py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-violet-700"
              >
                Live demo
                <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white text-ink-900">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-6 group-hover:translate-x-6" />
                  <ArrowUpRight className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
                </span>
              </a>
            </motion.div>
          </div>

          {/* Meta row — styled like the home hero stats */}
          <motion.dl
            variants={item}
            className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-slate-200/80 pt-8 sm:grid-cols-4"
          >
            {[
              { label: 'Role', value: project.role },
              { label: 'Timeline', value: project.duration },
              { label: 'Platform', value: isMobile ? 'Mobile App' : 'Web Platform' },
              { label: 'Year', value: project.year },
            ].map((meta) => (
              <div key={meta.label}>
                <dt className="text-sm font-semibold uppercase tracking-widest text-ink-400">{meta.label}</dt>
                <dd className="mt-2 font-display text-lg font-semibold text-ink-900 sm:text-xl lg:text-2xl">{meta.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <CoverShowcase project={project} />
      </div>
    </section>
  );
}

function CoverShowcase({ project }: { project: Project }) {
  const isMobile = project.device === 'mobile';
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const tilt = useTransform(scrollYProgress, [0, 0.4], [8, 0]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.35, ease }}
      className="relative mt-14 [perspective:1600px]"
    >
      <motion.div
        style={{ rotateX: tilt }}
        className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 shadow-soft"
      >
        {isMobile ? (
          <PhoneStage cover={project.cover} title={project.title} imageY={imageY} />
        ) : (
          <BrowserStage project={project} imageY={imageY} />
        )}
      </motion.div>
    </motion.div>
  );
}

function BrowserStage({ project, imageY }: { project: Project; imageY: MotionValue<string> }) {
  const host = project.slug.replace(/-/g, '') + '.app';
  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-white">
      <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
        </div>
        <div className="mx-auto flex max-w-sm flex-1 items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-1 font-mono text-xs text-ink-400 ring-1 ring-slate-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {host}
        </div>
        <div className="hidden w-[52px] sm:block" />
      </div>
      <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/10]">
        <motion.img
          style={{ y: imageY }}
          src={project.cover}
          alt={project.title}
          className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover"
        />
      </div>
    </div>
  );
}

function PhoneStage({ cover, title, imageY }: { cover: string; title: string; imageY: MotionValue<string> }) {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[1.5rem] sm:aspect-[21/10]">
      {/* Blurred backdrop */}
      <motion.img
        style={{ y: imageY }}
        src={cover}
        alt=""
        aria-hidden
        className="absolute inset-0 h-[116%] w-full -translate-y-[8%] scale-110 object-cover opacity-60 blur-2xl"
      />
      <div className="absolute inset-0 grid-bg opacity-30" />
      {/* Phone */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 h-[86%] aspect-[9/19] rounded-[2.2rem] border-[6px] border-ink-900 bg-ink-900 shadow-2xl"
      >
        <span className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-ink-900" />
        <img src={cover} alt={title} className="h-full w-full rounded-[1.7rem] object-cover" />
      </motion.div>
    </div>
  );
}

/* ───────────────────── Chaptered body ───────────────────── */

function Chapter({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease }}
      className="scroll-mt-28 border-t border-slate-200/80 pt-10 first:border-t-0 first:pt-0"
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm font-medium text-violet-600">{pad(n)}</span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h2>
      </div>
      <div className="mt-6">{children}</div>
    </motion.section>
  );
}

function CaseBody({ project }: { project: Project }) {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Content */}
        <div className="space-y-16 lg:space-y-20">
          <Chapter id="overview" n={1} title="Overview">
            <p className="max-w-3xl font-display text-xl font-medium leading-relaxed text-ink-700 sm:text-2xl sm:leading-relaxed">
              {project.description}
            </p>
          </Chapter>

          <Chapter id="challenge" n={2} title="Challenge → Outcome">
            <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-7 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-ink-400">Before</span>
                <p className="mt-4 text-base leading-relaxed text-ink-700 sm:text-lg">{project.challenge}</p>
              </div>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-violet-500 to-indigo-600 p-7 text-white shadow-glow-violet sm:p-8">
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
                <span className="relative inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-violet-100">
                  <Sparkles className="h-3.5 w-3.5" />
                  After
                </span>
                <p className="relative mt-4 text-base leading-relaxed text-white/95 sm:text-lg">{project.outcome}</p>
              </div>
              <span className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-ink-900 text-white shadow-lg md:flex">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Chapter>

          <Chapter id="features" n={3} title="What I built">
            <ol className="divide-y divide-slate-200/80 border-y border-slate-200/80">
              {project.features.map((feature, i) => (
                <li
                  key={feature}
                  className="group flex items-center gap-6 py-5 transition-colors hover:bg-violet-50/50 sm:py-6"
                >
                  <span className="w-10 shrink-0 font-display text-2xl font-bold text-ink-300 transition-colors group-hover:text-violet-600 sm:text-3xl">
                    {pad(i + 1)}
                  </span>
                  <span className="flex-1 text-base font-medium text-ink-900 transition-transform duration-300 group-hover:translate-x-1 sm:text-lg">
                    {feature}
                  </span>
                </li>
              ))}
            </ol>
          </Chapter>

          <Chapter id="architecture" n={4} title="Architecture">
            <div className="relative overflow-hidden rounded-3xl border border-violet-200/80 bg-gradient-to-br from-violet-50 via-white to-indigo-50 shadow-soft">
              <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-70" />
              <div className="relative flex items-center gap-2 border-b border-violet-200/70 bg-white/60 px-5 py-3 backdrop-blur">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 font-mono text-xs text-ink-500">architecture.md</span>
              </div>
              <div className="relative p-6 sm:p-8">
                <p className="font-mono text-sm leading-7 text-ink-700 sm:text-[15px]">
                  <span className="font-semibold text-violet-600">$</span> {project.architecture}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-full border border-violet-200 bg-white px-3 py-1 text-xs font-semibold text-violet-700 shadow-soft">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Chapter>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Next project ───────────────────── */

function NextProject({ nextProject }: { nextProject: Project }) {
  return (
    <section className="px-5 sm:px-8 lg:px-14 xl:px-20">
      <Link
        href={`/projects/${nextProject.slug}`}
        className="group relative block overflow-hidden rounded-[2rem] border border-white/10 bg-[#09090E] text-white"
      >
        <img
          src={nextProject.cover}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090E] via-[#09090E]/80 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-violet-600/30 blur-[120px]" />

        <div className="relative flex flex-col gap-10 p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:p-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">Next case study</span>
            <h3 className="mt-4 font-display text-4xl font-bold tracking-tight transition-colors group-hover:text-violet-200 sm:text-6xl lg:text-7xl">
              {nextProject.title}
            </h3>
            <p className="mt-3 max-w-xl text-base text-slate-400 sm:text-lg">{nextProject.tagline}</p>
          </div>
          <span className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-ink-900 transition-colors group-hover:bg-violet-200 sm:h-20 sm:w-20">
            <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-10 group-hover:translate-x-10" />
            <ArrowUpRight className="absolute h-6 w-6 -translate-x-10 translate-y-10 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        </div>
      </Link>
    </section>
  );
}
