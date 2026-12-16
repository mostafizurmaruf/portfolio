"use client";
import { useRef } from 'react';
import { useScroll, useSpring } from 'framer-motion';
import * as motion from 'framer-motion/m';
import type { ExperienceItem } from '@/lib/types';
import { SectionHeading } from '@/components/SectionHeading';

/** Start of a free-text period: "Sep 2025 – Present" → Sep, 2025; "2020 – 2023" → 2020. */
function parseStart(period: string) {
  const match = period.match(/(?:([a-z]{3,})\.?\s+)?(\d{4})/i);
  return match && { month: match[1], year: match[2] };
}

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
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="My journey so far"
          description="A few great teams, and a lot of websites and apps along the way."
          align="center"
        />

        <div ref={containerRef} className="relative mt-16">
          {/* Timeline track, filled in as you scroll */}
          <div aria-hidden className="absolute inset-y-0 left-2.5 w-[2px] -translate-x-1/2 bg-slate-200" />
          <div aria-hidden className="absolute inset-y-0 left-2.5 w-[2px] -translate-x-1/2">
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-violet-600 via-violet-500 to-violet-400"
            />
          </div>

          <div className="space-y-8 lg:space-y-12">
            {experiences.map((exp) => (
              <div key={exp.id ?? `${exp.company}-${exp.period}`} className="relative pl-9 sm:pl-14 lg:pl-16">
                {/* Connector from the line to the card */}
                <div
                  aria-hidden
                  className="absolute left-2.5 top-16 h-[2px] w-[1.625rem] -translate-y-1/2 bg-tint-200 sm:w-[2.875rem] lg:top-1/2 lg:w-[3.375rem]"
                />
                {/* Dot; blinks on the current job */}
                <div
                  aria-hidden
                  className="absolute left-2.5 top-16 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:top-1/2"
                >
                  {exp.current && <span className="absolute h-8 w-8 animate-ping rounded-full bg-violet-400/40" />}
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-[3px] border-accent-600 bg-surface">
                    {exp.current && <span className="h-2 w-2 rounded-full bg-accent-600" />}
                  </span>
                </div>

                <JobCard exp={exp} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function JobCard({ exp }: { exp: ExperienceItem }) {
  const start = parseStart(exp.period);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-soft lg:grid lg:grid-cols-12"
    >
      {/* Date side */}
      <div className="flex flex-col justify-center bg-violet-600 px-6 py-7 text-white sm:px-8 lg:col-span-5 lg:p-10">
        <div aria-hidden>
          {start?.month && (
            <p className="font-display text-2xl font-semibold text-violet-200 lg:text-4xl">{start.month}</p>
          )}
          {start && (
            <p className="-ml-[0.04em] mt-1 font-display text-7xl font-bold leading-none tracking-tight sm:text-8xl lg:text-[7.5rem] xl:text-[9.5rem]">
              {start.year}
            </p>
          )}
        </div>
        <p className="mt-4 text-base font-medium text-violet-100 lg:mt-5 lg:text-lg">{exp.period}</p>
      </div>

      {/* Job side */}
      <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10 xl:p-12">
        <h3 className="font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl xl:text-4xl xl:leading-tight">
          {exp.role}
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg">
          {exp.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={exp.logo} alt="" loading="lazy" className="h-8 w-auto max-w-[140px] object-contain" />
          )}
          <span className="font-semibold text-accent-700">{exp.company}</span>
          {exp.location && <span className="text-ink-500">{exp.location}</span>}
          {exp.current && (
            <span className="inline-flex items-center gap-2 text-base font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Working here now
            </span>
          )}
        </div>

        <ul className="mt-6 space-y-3 text-base leading-relaxed text-ink-700 xl:text-lg xl:leading-relaxed">
          {exp.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {exp.tech.length > 0 && (
          <p className="mt-6 text-base text-ink-500">
            Built with <span className="font-medium text-ink-900">{exp.tech.join(', ')}</span>
          </p>
        )}
      </div>
    </motion.article>
  );
}
