"use client";
import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { techStack } from '@/data/tech';

/** Simple Icons slugs for names that don't slugify cleanly. */
const aliases: Record<string, string> = {
  tailwind: 'tailwindcss',
  'tailwind css': 'tailwindcss',
  'node.js': 'nodedotjs',
  node: 'nodedotjs',
  'next.js': 'nextdotjs',
  'vue.js': 'vuedotjs',
  'nuxt.js': 'nuxtdotjs',
  'express.js': 'express',
  postgres: 'postgresql',
  'react native': 'react',
  'digital ocean': 'digitalocean',
  'google maps': 'googlemaps',
  aws: 'amazonwebservices',
  'c#': 'csharp',
  'c++': 'cplusplus',
};

/** Icon URL for a tech name: tech.ts first, else a guessed Simple Icons slug. */
export function techIconUrl(name: string): string {
  const key = name.trim().toLowerCase();
  const known = techStack.find((t) => t.name.toLowerCase() === key);
  if (known) return known.icon;
  const slug =
    aliases[key] ??
    key
      .replace(/\+/g, 'plus')
      .replace(/\./g, 'dot')
      .replace(/#/g, 'sharp')
      .replace(/[^a-z0-9]/g, '');
  return `https://cdn.simpleicons.org/${slug}`;
}

export function TechPill({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/95 py-2 pl-2 pr-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-glow-violet">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 ring-1 ring-slate-200/80 transition-colors group-hover:bg-violet-50 group-hover:ring-violet-200">
        {failed ? (
          <Code2 className="h-4 w-4 text-violet-600" />
        ) : (
          <img
            src={techIconUrl(name)}
            alt=""
            aria-hidden
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-[18px] w-[18px] object-contain"
          />
        )}
      </span>
      <span className="whitespace-nowrap font-display text-sm font-semibold text-ink-900">{name}</span>
    </span>
  );
}
