"use client";
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Mail, MapPin, Heart, Bolt, MessageCircle, Send } from 'lucide-react';
import { navLinks, socials } from '@/data/site';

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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative -mt-16 z-10 overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-600 to-violet-500 px-6 pt-16 pb-12 text-center shadow-glow-violet sm:px-12 sm:pt-20 sm:pb-16"
        >
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-violet-300/30 blur-2xl" />
          <h2 className="relative z-10 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build something great.
          </h2>
          <p className="relative z-10 mx-auto mt-4 max-w-xl text-base leading-relaxed text-violet-100">
            Have a project in mind, or just want to say hi? I&apos;m currently open for new
            opportunities and freelance work.
          </p>
          <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:hello@alexmercer.dev"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-violet-700 shadow-lg transition-transform hover:scale-[1.03] active:scale-95"
            >
              <Mail className="h-4 w-4" />
              Mail
            </a>
            <a
              href="https://wa.me/15551234567"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00CC4B] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="https://t.me/alexmercer"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00C4F7] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-95"
            >
              <Send className="h-4 w-4" />
              Telegram
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer body */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 font-display text-sm font-bold text-white shadow-glow-violet">
                <Bolt className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-semibold tracking-tight text-ink-900">
                MostafizurMaruf<span className="text-violet-600">.Dev</span>
              </span>
            </a>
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
                  <a
                    href={link.href}
                    className="text-sm text-ink-700 transition-colors hover:text-violet-700"
                  >
                    {link.label}
                  </a>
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
