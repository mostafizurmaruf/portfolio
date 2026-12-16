"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence } from 'framer-motion';
import * as motion from 'framer-motion/m';
import { ArrowUp, ArrowUpRight, FileText, Heart, Mail, MapPin, MessageCircle } from 'lucide-react';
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
      <div className="w-full border-b border-tint-200/70 bg-gradient-to-br from-tint-100/70 via-tint-50/60 to-tint-50/70">
        <div className="flex w-full flex-col justify-between gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:px-14 lg:py-16 xl:px-20">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              Let&apos;s build <span className="text-accent-600">something great.</span>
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
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-surface px-6 py-3.5 text-base font-medium text-ink-800 transition-colors hover:border-slate-300 hover:bg-slate-100"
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
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-surface px-6 py-3.5 text-base font-medium text-ink-800 transition-colors hover:border-slate-300 hover:bg-slate-100"
            >
              <FileText className="h-4 w-4 text-accent-600" />
              Resume
              <ArrowUpRight className="h-4 w-4 text-ink-400" />
            </a>
            )}
          </div>
        </div>
      </div>

      <div className="w-full px-5 pb-14 sm:px-8 lg:px-14 xl:px-20">
        {/* Classic Footer Columns */}
        <div className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-2 lg:gap-16">
          <div>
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
                mostafizur<span className="text-accent-600">maruf</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-600 sm:text-lg">
              I&apos;m a full-stack developer. I build websites and mobile apps with React, Flutter
              and Laravel. Got an idea? Let&apos;s build it together.
            </p>
            <div className="mt-5 flex items-center gap-2 text-base text-ink-500">
              <MapPin className="h-4 w-4 text-accent-600" />
              {contact.location}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold uppercase tracking-wider text-ink-900 sm:text-lg">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {contact.socials.map((social) => {
                const Icon = getIcon(social.icon);
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-20 w-20 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-surface p-2 text-center transition-colors hover:border-violet-300 hover:bg-tint-50/60 sm:h-24 sm:w-24"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white transition-colors group-hover:bg-violet-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="w-full truncate text-xs font-medium text-ink-700 transition-colors group-hover:text-accent-700 sm:text-sm">
                      {social.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row">
          <p className="text-sm text-ink-500 sm:text-base">
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-ink-500 sm:text-base">
            Built with
            <Heart role="img" aria-label="love" className="h-4 w-4 fill-accent-600 text-accent-600" />
            &amp; Care
          </p>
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
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-surface text-ink-800 shadow-soft transition-colors hover:border-violet-300 hover:text-accent-700"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
