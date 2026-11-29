import type { AboutData, ContactData } from './types';

/** Initial content — used by the seed script and as a fallback when a row is missing. */

export const defaultAbout: AboutData = {
  eyebrow: 'About me',
  title: 'Craftsmanship over shortcuts',
  description:
    "I'm Mostafizur Rahman Maruf — a full-stack developer who treats every pixel and every query like it matters. Because it does.",
  avatarUrl:
    'https://images.pexels.com/photos/34803969/pexels-photo-34803969.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  location: 'Remote · Worldwide',
  bio: [
    "For the past five years I've been building products that people actually use — from solo-founder MVPs to platforms serving thousands. My sweet spot is the full stack: a polished Flutter or React UI talking to a carefully designed backend.",
    'I care about the things users never see: clean architecture, type safety, accessible markup, and deploys that just work. The result is software that feels fast, reliable, and genuinely pleasant to use.',
  ],
  traits: [
    'Clean, maintainable code',
    'Performance-first mindset',
    'Accessible & responsive',
    'End-to-end ownership',
  ],
  stats: [
    { value: '5+', label: 'Years of experience', sub: 'Web & mobile', icon: 'Clock' },
    { value: '200+', label: 'Projects delivered', sub: 'Production-ready', icon: 'Rocket' },
    { value: '99.9%', label: 'Average uptime', sub: 'Across deploys', icon: 'ShieldCheck' },
    { value: '<1s', label: 'Page load target', sub: 'Core Web Vitals', icon: 'Zap' },
  ],
  focusAreas: ['React & Next.js', 'Flutter & Dart', 'Laravel & Node.js', 'System Architecture'],
};

export const defaultContact: ContactData = {
  email: 'mostafizurrahman942@gmail.com',
  whatsapp: '8801609081623',
  resumeUrl: '/summary.pdf',
  location: 'Remote · Worldwide',
  socials: [
    { label: 'GitHub', href: 'https://github.com/mostafizurmaruf', icon: 'GitBranch' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/devmostafizurmaruf', icon: 'Briefcase' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'AtSign' },
    { label: 'Email', href: 'mailto:mostafizurrahman942@gmail.com', icon: 'Mail' },
  ],
};
