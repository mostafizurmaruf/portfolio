import { z } from 'zod';

const str = z.string().trim();
const req = (label: string) => str.min(1, `${label} is required`);
const strList = z.array(str.min(1)).default([]);
const stat = z.object({ value: req('Value'), label: req('Label') });

export const aboutSchema = z.object({
  eyebrow: str.max(191).default(''),
  title: req('Title').max(191),
  description: str.default(''),
  avatarUrl: str.max(1024).default(''),
  location: str.max(191).default(''),
  bio: strList,
  traits: strList,
  stats: z.array(stat.extend({ sub: str.default(''), icon: str.default('Star') })).default([]),
  focusAreas: strList,
});

export const contactSchema = z.object({
  email: z.email('Invalid email').max(191),
  whatsapp: str.max(191).regex(/^\d*$/, 'WhatsApp must be digits only (country code included)').default(''),
  resumeUrl: str.max(1024).default(''),
  location: str.max(191).default(''),
  socials: z
    .array(z.object({ label: req('Label'), href: req('Link'), icon: str.default('Link') }))
    .default([]),
});

export const themeSchema = z.object({
  brandColor: str.regex(/^#[0-9a-fA-F]{6}$/, 'Use a 6-digit color code like #2B004F').toUpperCase(),
});

export const projectSchema = z.object({
  slug: req('Slug')
    .max(191)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase letters, numbers and dashes'),
  title: req('Title').max(191),
  category: str.max(191).default(''),
  tagline: str.max(191).default(''),
  year: str.max(191).default(''),
  cover: req('Cover image').max(1024),
  device: z.enum(['desktop', 'mobile']),
  tech: strList,
  liveUrl: str.max(1024).default(''),
  description: str.default(''),
  challenge: str.default(''),
  outcome: str.default(''),
  features: strList,
  role: str.max(191).default(''),
  duration: str.max(191).default(''),
  sortOrder: z.coerce.number().int().default(0),
});

export const experienceSchema = z.object({
  role: req('Role').max(191),
  company: req('Company').max(191),
  location: str.max(191).default(''),
  period: str.max(191).default(''),
  current: z.boolean().default(false),
  logo: str.max(1024).default(''),
  highlights: strList,
  tech: strList,
  sortOrder: z.coerce.number().int().default(0),
});

const email = z.string().trim().toLowerCase().max(191).pipe(z.email('Invalid email'));
const newPassword = z.string().min(8, 'Password must be at least 8 characters').max(200);

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required').max(200),
});

export const setupSchema = z.object({ email, password: newPassword });

export const accountSchema = z.object({
  email,
  currentPassword: z.string().min(1, 'Current password is required').max(200),
  newPassword: newPassword.optional().or(z.literal('').transform(() => undefined)),
});
