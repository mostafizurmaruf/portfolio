"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '@/data/site';

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  // The projects archive sits on a dark background, so keep the bar solid there.
  const solidAlways = pathname === '/projects';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('/#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return;
    }
    const sections = ['#home', '#projects', '#experience', '#about', '#contact'];
    const observers: IntersectionObserver[] = [];
    sections.forEach((id) => {
      const el = document.querySelector(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(`/${id}`),
        { rootMargin: '-45% 0px -50% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [isHome]);

  const currentActive = pathname.startsWith('/projects') ? '/#projects' : active;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`flex w-full items-center justify-between border-b px-5 transition-all duration-300 sm:px-8 lg:px-14 xl:px-20 ${
            scrolled || solidAlways
              ? 'border-slate-200/70 bg-surface/95 py-3.5 shadow-soft md:bg-surface/80 md:backdrop-blur-xl'
              : 'border-transparent bg-transparent py-5'
          }`}
        >
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl shadow-glow-violet">
              <Image
                src="/logo.png"
                alt="mostafizurmaruf logo"
                width={36}
                height={36}
                className="h-full w-full object-cover"
                priority
              />
              <span className="absolute -inset-0.5 -z-10 rounded-xl bg-violet-400/40 opacity-0 blur transition group-hover:opacity-100" />
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-ink-900 lg:text-lg">
              mostafizur<span className="text-accent-600">maruf</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1.5 md:flex">
            {navLinks.map((link) => {
              const isActive = currentActive === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-4 py-2 text-base font-medium transition-colors lg:text-[17px] ${
                    isActive ? 'text-accent-700' : 'text-ink-700 hover:text-accent-600'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-tint-100"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#contact"
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow-violet transition-transform hover:scale-[1.03] active:scale-95 sm:flex lg:text-base"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-surface/70 text-ink-900 backdrop-blur md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-night/30 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[78%] max-w-sm flex-col bg-surface p-6 shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-semibold">
                  Mostafizur<span className="text-accent-600">Rahman Maruf</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-ink-700"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-10 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium text-ink-700 transition-colors hover:bg-tint-50 hover:text-accent-700"
                    >
                      {link.label}
                      <ArrowUpRight className="h-4 w-4 text-violet-400" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 px-4 py-3.5 text-base font-semibold text-white shadow-glow-violet"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
