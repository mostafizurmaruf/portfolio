"use client";
import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import type { ExperienceItem } from '@/lib/types';
import { SectionHeading } from '@/components/SectionHeading';

export function Experience({ experiences }: { experiences: ExperienceItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built & shipped"
          description="5+ years of building production web platforms, mobile apps, and scalable backend systems."
          align="center"
        />

        {/* Vertical Timeline */}
        <div ref={containerRef} className="relative mt-16">
          {/* Background track line */}
          <div
            aria-hidden
            className="absolute bottom-0 left-5 top-0 w-[2px] bg-slate-200 lg:left-1/2 lg:-translate-x-1/2"
          />
          {/* Scroll-animated violet progress line */}
          <motion.div
            aria-hidden
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-0 left-5 top-0 w-[2px] origin-top bg-gradient-to-b from-violet-600 via-violet-500 to-indigo-400 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-12 lg:space-y-16">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={exp.id ?? `${exp.company}-${exp.period}`}
                  className="relative grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-14"
                >
                  {/* Timeline "0" node */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
                    className="absolute left-5 top-7 z-10 flex -translate-x-1/2 items-center justify-center lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
                  >
                    {exp.current && (
                      <span className="absolute h-8 w-8 animate-ping rounded-full bg-violet-400/40" />
                    )}
                    <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-violet-600 bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.95)]">
                      {exp.current && (
                        <span className="h-2 w-2 rounded-full bg-violet-600" />
                      )}
                    </span>
                  </motion.div>

                  {/* Connector dash on desktop */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute top-1/2 hidden h-[2px] w-7 -translate-y-1/2 bg-violet-200 lg:block ${
                      isLeft ? 'right-1/2' : 'left-1/2'
                    }`}
                  />

                  {/* Company logo — fills the empty side of the timeline on desktop */}
                  {exp.logo && (
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? 28 : -28 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] as const }}
                      className={`hidden lg:row-start-1 lg:flex ${
                        isLeft ? 'lg:col-start-2 lg:justify-start' : 'lg:col-start-1 lg:justify-end'
                      }`}
                    >
                      <div className="flex h-24 min-w-24 items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-6 shadow-soft">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          loading="lazy"
                          className="h-12 w-auto max-w-[200px] object-contain"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Card */}
                  <motion.article
                    initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 12 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
                    className={`group relative ml-12 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-card-hover sm:p-7 lg:row-start-1 lg:ml-0 ${
                      isLeft ? 'lg:col-start-1' : 'lg:col-start-2'
                    }`}
                  >
                    {/* Top row: period & current badge */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      )}
                    </div>

                    {/* Mobile/tablet: there's no empty side, so the logo sits above the role */}
                    {exp.logo && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        loading="lazy"
                        className="mt-4 h-9 w-auto max-w-[160px] object-contain lg:hidden"
                      />
                    )}

                    {/* Role & Company */}
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink-900 transition-colors group-hover:text-violet-700 sm:text-2xl xl:text-[1.65rem]">
                      {exp.role}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-ink-500">
                      <span className="inline-flex items-center gap-1.5 text-ink-700">
                        <Briefcase className="h-4 w-4 text-violet-500" />
                        {exp.company}
                      </span>
                      <span className="text-ink-300">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-ink-400" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Highlights */}
                    <ul className="mt-4 space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700 sm:text-[15px]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-xs font-medium text-ink-700 transition-colors group-hover:border-violet-200 group-hover:bg-violet-50/70 group-hover:text-violet-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
