"use client";
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, GitBranch, X, Check, Layers, Wrench, Clock, User } from 'lucide-react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-ink-900/40 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-ink-700 backdrop-blur transition-colors hover:bg-white hover:text-violet-700"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Cover */}
            <div className="relative aspect-[16/8] overflow-hidden bg-slate-100">
              <img src={project.cover} alt={project.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-ink-900/10 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-violet-700 backdrop-blur">
                  {project.category}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="max-h-[55vh] overflow-y-auto p-6 sm:p-8">
              <p className="text-[15px] leading-relaxed text-ink-700">{project.description}</p>

              {/* Meta */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { icon: User, label: 'Role', value: project.role },
                  { icon: Clock, label: 'Duration', value: project.duration },
                  { icon: Layers, label: 'Year', value: project.year },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
                        <Icon className="h-3.5 w-3.5" />
                        {m.label}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-ink-900">{m.value}</div>
                    </div>
                  );
                })}
              </div>

              {/* Features */}
              <h4 className="mt-7 flex items-center gap-2 font-display text-base font-semibold text-ink-900">
                <Check className="h-4 w-4 text-violet-600" />
                Core Features
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 rounded-lg bg-violet-50/60 px-3 py-2.5 text-sm text-ink-700"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Architecture */}
              <h4 className="mt-7 flex items-center gap-2 font-display text-base font-semibold text-ink-900">
                <Wrench className="h-4 w-4 text-violet-600" />
                Architecture
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-700">{project.architecture}</p>

              {/* Tech */}
              <h4 className="mt-7 font-display text-base font-semibold text-ink-900">Tech Stack</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-gradient-to-br from-violet-500 to-violet-700" />
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-glow-violet transition-transform hover:scale-[1.03]"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink-700 transition-all hover:border-violet-300 hover:text-violet-700"
                >
                  <GitBranch className="h-4 w-4" />
                  Source Code
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
