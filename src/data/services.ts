import { Code2, Smartphone, Server, Plug, Palette, Gauge } from 'lucide-react';

export const services = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Pixel-perfect, accessible web apps built with React, Next.js & TypeScript — optimized for speed and SEO.',
    points: ['React / Next.js', 'Type-safe APIs', 'SEO & Core Web Vitals'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Cross-platform native-feeling mobile apps with Flutter and React Native that ship to both stores.',
    points: ['Flutter', 'React Native', 'Store deployment'],
  },
  {
    icon: Server,
    title: 'Backend Architecture',
    desc: 'Scalable, secure server design with clean separation of concerns, queues, and observability built in.',
    points: ['Node.js / Laravel', 'Microservices', 'Observability'],
  },
  {
    icon: Plug,
    title: 'API Integration',
    desc: 'Third-party and internal API integrations — payments, auth, maps, AI — wired in with robust error handling.',
    points: ['REST / GraphQL', 'Stripe / OAuth', 'Webhooks'],
  },
  {
    icon: Palette,
    title: 'UI / UX Craft',
    desc: 'Design systems and micro-interactions that make products feel premium and genuinely delightful to use.',
    points: ['Design systems', 'Motion design', 'Accessibility'],
  },
  {
    icon: Gauge,
    title: 'Performance & DevOps',
    desc: 'CI/CD pipelines, containerization, and relentless performance tuning so deploys are boring (in a good way).',
    points: ['Docker / CI/CD', 'Caching strategies', 'Load testing'],
  },
];
