"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, FileText, Mail, MapPin, MessageCircle } from 'lucide-react';
import { navLinks } from '@/data/site';
import { getIcon } from '@/lib/icons';
import type { ContactData } from '@/lib/types';

export function Footer({ contact, name }: { contact: ContactData; name: string }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer id="contact" className="relative mt-20 border-t border-slate-200 bg-slate-50/80">
      {/* Full-width Colored Contact Row */}
      <div className="w-full border-b border-violet-200/70 bg-gradient-to-br from-violet-100/70 via-violet-50/60 to-indigo-50/70">
        <div className="flex w-full flex-col justify-between gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:px-14 lg:py-16 xl:px-20">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Let&apos;s build <span className="text-violet-600">something great.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
              Have a product idea in mind, or just want to say hi? I&apos;m open for freelance builds
              and full-stack collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-violet-700"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            )}
            {contact.whatsapp && (
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-medium text-ink-800 transition-colors hover:border-slate-300 hover:bg-slate-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              WhatsApp
            </a>
            )}
            {contact.resumeUrl && (
            <a
              href={contact.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-medium text-ink-800 transition-colors hover:border-slate-300 hover:bg-slate-100"
            >
              <FileText className="h-4 w-4 text-violet-600" />
              Resume
              <ArrowUpRight className="h-4 w-4 text-ink-400" />
            </a>
            )}
          </div>
        </div>
      </div>

      <div className="w-full px-5 pb-14 sm:px-8 lg:px-14 xl:px-20">
        {/* Classic Footer Columns */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src="/logo.png"
                  alt="mostafizurmaruf logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-ink-900 sm:text-2xl">
                mostafizur<span className="text-violet-600">maruf</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-600 sm:text-lg">
              Full-Stack Web &amp; Mobile Developer crafting fast, polished, production-ready
              software with React, Flutter, and scalable backends.
            </p>
            <div className="mt-5 flex items-center gap-2 text-base text-ink-500">
              <MapPin className="h-4 w-4 text-violet-600" />
              {contact.location}
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold uppercase tracking-wider text-ink-900 sm:text-lg">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-base text-ink-600 transition-colors hover:text-violet-700 sm:text-lg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold uppercase tracking-wider text-ink-900 sm:text-lg">
              Connect
            </h4>
            <ul className="mt-4 space-y-3">
              {contact.socials.map((social) => {
                const Icon = getIcon(social.icon);
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 text-base text-ink-600 transition-colors hover:text-violet-700 sm:text-lg"
                    >
                      <Icon className="h-5 w-5 text-ink-400" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row">
          <p className="text-sm text-ink-500 sm:text-base">
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p className="text-sm text-ink-500 sm:text-base">Built with React &amp; Next.js</p>
        </div>
      </div>

      {/* Full-width MARUF wordmark */}
      <div aria-hidden className="w-full select-none overflow-hidden px-2 pt-2">
        <p className="text-center font-display text-[22vw] font-bold uppercase leading-[0.8] tracking-tighter bg-gradient-to-b from-slate-300/80 via-slate-200/60 to-transparent bg-clip-text text-transparent">
          MARUF
        </p>
      </div>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink-800 shadow-soft transition-colors hover:border-violet-300 hover:text-violet-700"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
