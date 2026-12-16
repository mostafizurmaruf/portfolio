"use client";
import * as motion from 'framer-motion/m';
import { SiteImage } from '@/components/SiteImage';
import { CheckCircle2, Layers, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { getIcon } from '@/lib/icons';
import type { AboutData } from '@/lib/types';

export function About({ about, name, role }: { about: AboutData; name: string; role: string }) {
  const { traits, stats, focusAreas } = about;
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          description={about.description}
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Structured Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-surface p-6 shadow-soft sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div>
              {/* Profile Header */}
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1.5 -z-10 rounded-2xl bg-gradient-to-br from-violet-300/40 to-tint-100/20 blur-xl" />
                    <div className="h-20 w-20 overflow-hidden rounded-2xl border border-slate-200 shadow-soft sm:h-24 sm:w-24">
                      <SiteImage
                        src={about.avatarUrl}
                        alt={name}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink-900 sm:text-2xl">
                      {name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-accent-600 sm:text-base">
                      {role}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-ink-500">
                      <MapPin className="h-3.5 w-3.5 text-accent-500" />
                      {about.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bio Copy */}
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-700 sm:text-lg">
                {about.bio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Principles */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-500">
                How I work
              </p>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {traits.map((trait) => (
                  <li
                    key={trait}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-ink-900 sm:text-[15px]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-600" />
                    {trait}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Stats Bento + Focus Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-col justify-between gap-5 lg:col-span-5"
          >
            <div className="grid flex-1 grid-cols-2 gap-3 sm:gap-4">
              {stats.map((card, i) => {
                const Icon = getIcon(card.icon);
                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] as const }}
                    className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-surface p-4 shadow-soft sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-tint-200 hover:shadow-card-hover"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex h-9 w-9 shrink-0 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-tint-50 text-accent-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-medium leading-tight text-ink-500 sm:text-xs">{card.sub}</span>
                    </div>
                    <div className="mt-4 sm:mt-5">
                      <div className="font-display text-2xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                        {card.value}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-ink-700 sm:text-base">
                        {card.label}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Core Focus Card */}
            <div className="rounded-3xl border border-tint-200/70 bg-gradient-to-br from-tint-50/80 via-surface to-tint-50/60 p-6 shadow-soft">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-700">
                <Layers className="h-4 w-4" />
                Core Focus
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-xl border border-tint-200/80 bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-800 shadow-sm sm:text-sm"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
