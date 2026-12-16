"use client";
import * as motion from 'framer-motion/m';
import { techStack } from '@/data/tech';

export function ToolsMarquee() {
  const items = [...techStack, ...techStack];

  return (
    <section className="relative pt-16 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        className="relative z-10 w-full"
      >
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-ink-500">
          Tools I reach for daily
        </p>
        <div className="relative mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee gap-3.5 hover:[animation-play-state:paused]">
            {items.map((tech, i) => (
              <div
                key={`${tech.name}-${i}`}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-surface/95 px-4 py-2.5 shadow-soft transition-colors hover:border-tint-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- tiny local SVGs; the name is right beside it */}
                <img src={tech.icon} alt="" width={24} height={24} loading="lazy" className="icon-chip h-6 w-6 rounded-md object-contain" />
                <span className="whitespace-nowrap font-display text-sm font-semibold text-ink-900">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
