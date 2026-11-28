"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, FileText, Mail, MapPin, Heart, MessageCircle } from 'lucide-react';
import { navLinks, socials } from '@/data/site';

const EMAIL = 'mostafizurrahman942@gmail.com';

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer id="contact" className="relative isolate mt-24 border-t border-slate-200 bg-slate-50">
      {/* Decorative grid + glow */}
      <div className="pointer-events-none absolute inset-0 z-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute -top-24 left-1/2 z-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-violet-300/20 blur-[100px]" />

      {/* Tech abstract background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.1),transparent_60%)]" />
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-purple-500/40 blur-[90px]" />
        <div className="absolute -bottom-24 -left-28 h-72 w-72 rounded-full bg-purple-600/35 blur-[110px]" />
        <div className="absolute -right-16 bottom-1/4 h-80 w-80 rounded-full bg-indigo-300/20 blur-[120px]" />
      </div>

      {/* CTA banner */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative -mt-16 z-10 overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-ink-900 via-[#171130] to-violet-950 px-6 py-14 text-center shadow-[0_30px_80px_-20px_rgba(124,58,237,0.45)] sm:px-12 sm:py-20"
        >
          {/* Subtle grid & top hairline glow */}
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-15" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />

          {/* Floating ambient orbs */}
          <motion.div
            aria-hidden
            animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-500/25 blur-3xl"
          />
          <motion.div
            aria-hidden
            animate={{ x: [0, -20, 0], y: [0, 18, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"
          />

          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative z-10 mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-violet-200 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new projects
          </motion.div>

          <h2 className="relative z-10 mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s build{' '}
            <span className="bg-gradient-to-r from-violet-300 via-white to-violet-300 bg-clip-text text-transparent">
              something great.
            </span>
          </h2>
          <p className="relative z-10 mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Have a product idea in mind, or just want to say hi? I&apos;m currently open for
            select freelance builds and full-stack collaborations.
          </p>

          {/* Action buttons */}
          <div className="relative z-10 mt-9 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href={`mailto:${EMAIL}`}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 shadow-lg transition-shadow hover:shadow-white/20"
            >
              <Mail className="h-4 w-4 text-violet-600" />
              Email Me
              <ArrowUpRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-600" />
            </motion.a>

            <motion.a
              href="https://wa.me/8801609081623"
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/15"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              WhatsApp
            </motion.a>

            <motion.a
              href="/summary.pdf"
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="group inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/15 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-violet-300/60 hover:bg-violet-500/25"
            >
              <FileText className="h-4 w-4 text-violet-300" />
              My Resume
              <ArrowUpRight className="h-4 w-4 text-violet-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Footer body */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl shadow-glow-violet">
                <Image
                  src="/logo.png"
                  alt="mostafizurmaruf logo"
                  width={36}
                  height={36}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-ink-900">
                mostafizur<span className="text-violet-600">maruf</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-700">
              Full-Stack Web & Mobile Developer crafting fast, polished, production-ready
              software with React, Flutter, and scalable backends.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <MapPin className="h-4 w-4 text-violet-500" />
              Remote · Worldwide
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-900">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-700 transition-colors hover:text-violet-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-900">
              Connect
            </h4>
            <ul className="mt-4 space-y-2.5">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-ink-700 transition-colors hover:text-violet-700"
                    >
                      <Icon className="h-4 w-4 text-ink-500 transition-colors group-hover:text-violet-600" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-sm text-ink-500">
            © {new Date().getFullYear()} Mostafizur Rahman Maruf. Built with
            <Heart className="h-3.5 w-3.5 fill-violet-500 text-violet-500" />
            and React.
          </p>
          <p className="text-sm text-ink-500">Designed & developed from scratch.</p>
        </div>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 text-white shadow-glow-violet transition-transform hover:scale-110 active:scale-95"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
