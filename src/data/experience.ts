import type { ExperienceItem } from '../lib/types';

export type { ExperienceItem } from '../lib/types';

/** Seed data — the live site reads experience from the database. */

export const experiences: ExperienceItem[] = [
  {
    role: 'Full Stack Developer',
    company: 'ShareDeal Private Ltd',
    location: 'Dhaka',
    period: 'Sep 2025 – Present',
    current: true,
    highlights: [
      'Grew platform sales by 75% by designing and shipping interactive sales dashboards, charts, and date-range filters.',
      'Improved local product discovery and engagement with city- and zone-wise search filters across Laravel, MySQL, and Flutter.',
      'Increased promotional reach by implementing real-time push notifications via Firebase Cloud Messaging (FCM).',
      'Built accounting and POS-style invoicing and reporting for accurate, real-time transaction tracking.',
    ],
    tech: ['Laravel', 'Flutter', 'MySQL', 'Firebase FCM', 'REST API'],
  },
  {
    role: 'Laravel Developer',
    company: 'Ayaan Technologies Ltd',
    location: 'Cumilla',
    period: 'Jul 2023 – Aug 2025',
    highlights: [
      'Eliminated 100% of manual attendance entry by building and integrating a card-punch Attendance System API.',
      'Supported result and attendance management for 500+ students with an automated Result Sheet generation module.',
      'Standardized deployment across 40 school websites by introducing Git-based version control and release workflows.',
      'Implemented automated SMS notifications for parents and guardians and resolved critical performance bottlenecks.',
    ],
    tech: ['Laravel', 'MySQL', 'REST API', 'Git CI/CD', 'SMS Gateway'],
  },
  {
    role: 'Software Developer (Remote / Contract)',
    company: 'International & Local Clients',
    location: 'Upwork, Fiverr & Direct',
    period: '2020 – 2023',
    highlights: [
      'Delivered 200+ production web and mobile projects for clients across the USA, India, Nepal, and Japan.',
      'Owned end-to-end delivery from requirement gathering and architecture to store and cloud deployment.',
    ],
    tech: ['Flutter', 'React', 'Next.js', 'Laravel', 'Node.js', 'PostgreSQL'],
  },
];
