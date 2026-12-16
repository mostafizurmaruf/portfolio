"use client";
import Link from 'next/link';
import * as motion from 'framer-motion/m';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';
import { SectionHeading } from '@/components/SectionHeading';

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <SectionHeading
          eyebrow="What I do"
          title="Services built for ambitious products"
          description="From a single landing page to a full platform, I cover every layer of the stack with the same obsessive attention to detail."
        />

        <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] as const }}
                className="group relative w-[82%] max-w-sm shrink-0 snap-center overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-300 hover:shadow-card-hover sm:w-auto sm:max-w-none"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-100/0 blur-2xl transition-all duration-500 group-hover:bg-violet-100/80" />

                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 text-white shadow-glow-violet transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-ink-900 sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-700 sm:text-base">
                  {service.desc}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-xs font-medium text-ink-700 transition-colors group-hover:border-violet-200 group-hover:bg-violet-50 group-hover:text-violet-700"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/#contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 opacity-0 transition-all duration-300 group-hover:opacity-100"
                >
                  Discuss a project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
