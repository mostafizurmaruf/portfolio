"use client";
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import * as motion from 'framer-motion/m';
import { ArrowLeft, Loader2 } from 'lucide-react';
import type { Project } from '@/lib/types';
import { WorkCard } from './Projects';

type Page = { projects: Project[]; total: number; nextOffset: number | null };

export function ProjectsArchive({ initial, seed, pageSize }: { initial: Page; seed: number; pageSize: number }) {
  const [projects, setProjects] = useState(initial.projects);
  const [nextOffset, setNextOffset] = useState(initial.nextOffset);
  // Keep the first seed, so every page comes from the same shuffled order.
  const [orderSeed] = useState(seed);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const inFlight = useRef(false);

  const loadMore = useCallback(async () => {
    if (inFlight.current || nextOffset === null) return;
    inFlight.current = true;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/projects?offset=${nextOffset}&limit=${pageSize}&seed=${orderSeed}`);
      if (!res.ok) throw new Error(String(res.status));
      const page: Page = await res.json();
      setProjects((prev) => {
        // Guard against duplicates if the list changed between requests.
        const seen = new Set(prev.map((p) => p.slug));
        return [...prev, ...page.projects.filter((p) => !seen.has(p.slug))];
      });
      setNextOffset(page.nextOffset);
    } catch {
      setError(true);
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }, [nextOffset, pageSize, orderSeed]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || nextOffset === null || error) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) void loadMore();
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [loadMore, nextOffset, error]);

  return (
    <section className="always-dark relative min-h-screen overflow-hidden bg-[#09090E] pb-24 pt-32 text-white sm:pb-32 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-violet-600/20 blur-[80px] md:blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-[60rem] h-[30rem] w-[30rem] rounded-full bg-indigo-600/15 blur-[80px] md:blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>

        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] lg:leading-[1.05]"
          >
            All projects
          </motion.h1>
          <p className="font-mono text-sm text-slate-400">
            {initial.total} {initial.total === 1 ? 'project' : 'projects'}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:mt-14 lg:gap-x-8 lg:gap-y-14">
          {projects.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i % pageSize} />
          ))}
        </div>

        <div ref={sentinel} className="mt-14 flex min-h-12 items-center justify-center">
          {loading && <Loader2 className="h-6 w-6 animate-spin text-violet-400" aria-label="Loading more projects" />}
          {error && (
            <button
              type="button"
              onClick={() => void loadMore()}
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-violet-400/50 hover:bg-violet-500/15"
            >
              Couldn&apos;t load more. Try again
            </button>
          )}
          {nextOffset === null && projects.length > 0 && (
            <p className="text-sm text-slate-400">You&apos;ve reached the end.</p>
          )}
          {projects.length === 0 && <p className="text-sm text-slate-400">No projects yet.</p>}
        </div>
      </div>
    </section>
  );
}
