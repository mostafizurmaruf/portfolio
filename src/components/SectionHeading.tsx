"use client";
import * as motion from 'framer-motion/m';

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, description, align = 'center' }: Props) {
  const center = align === 'center';
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 rounded-full border border-tint-200 bg-tint-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-700"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] lg:leading-[1.08]"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-4 text-lg leading-relaxed text-ink-700 sm:text-xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
