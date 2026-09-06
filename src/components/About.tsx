"use client";
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { techStack } from '@/data/tech';
import { SectionHeading } from '@/components/SectionHeading';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About me"
          title="Craftsmanship over shortcuts"
          description="I'm Mostafizur Rahman Maruf — a full-stack developer who treats every pixel and every query like it matters. Because it does."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Bio + photo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-7"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="relative shrink-0">
                <div className="absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-br from-violet-300/40 to-violet-100/20 blur-2xl" />
                <div className="h-28 w-28 overflow-hidden rounded-2xl border border-slate-200 shadow-soft sm:h-32 sm:w-32">
                  <img
                    src="https://images.pexels.com/photos/34803969/pexels-photo-34803969.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                    alt="Maruf"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 text-[15px] leading-relaxed text-ink-700">
                <p>
                  For the past six years I&apos;ve been building products that people actually use —
                  from solo-founder MVPs to platforms serving thousands. My sweet spot is the
                  full stack: a polished Flutter UI talking to a carefully designed backend.
                </p>
                <p>
                  I care about the things users never see: clean architecture, type safety,
                  accessible markup, and deploys that just work. The result is software that
                  feels fast, reliable, and genuinely pleasant to use.
                </p>
                <ul className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                  {[
                    'Clean, maintainable code',
                    'Performance-first mindset',
                    'Accessible & responsive',
                    'End-to-end ownership',
                  ].map((trait) => (
                    <li key={trait} className="flex items-center gap-2 text-sm font-medium text-ink-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-600" />
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { value: '5+', label: 'Years of experience', sub: 'Web & mobile' },
                { value: '200+', label: 'Projects delivered', sub: 'Production-ready' },
                { value: '99.9%', label: 'Average uptime', sub: 'Across deploys' },
                { value: '<1s', label: 'Page load target', sub: 'Core Web Vitals' },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-card-hover"
                >
                  <div className="font-display text-3xl font-bold text-ink-900">{card.value}</div>
                  <div className="mt-1 text-sm font-semibold text-ink-900">{card.label}</div>
                  <div className="text-xs text-ink-500">{card.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="mt-20">
        <p className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-ink-500">
          Tools I reach for daily
        </p>
        <div className="relative mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee gap-4">
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={`${tech.name}-${i}`}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-soft"
              >
                <img
                    src={tech.icon}
                    alt="Maruf"
                    className="h-8 w-8 object-contain"
                  />
                <span className="whitespace-nowrap font-display text-base font-semibold text-ink-900">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
