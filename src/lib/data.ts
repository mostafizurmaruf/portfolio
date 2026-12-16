import { cache } from 'react';
import { prisma } from './prisma';
import { defaultAbout, defaultContact } from './defaults';
import { defaultBrandColor } from './theme';
import { shuffleProjects } from './shuffle';
import type { AboutData, ContactData, ExperienceItem, Project, ThemeData } from './types';
import type {
  About as AboutRow,
  Contact as ContactRow,
  Experience as ExperienceRow,
  Project as ProjectRow,
} from '@/generated/prisma/client';

const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export function toAbout(row: AboutRow | null): AboutData {
  if (!row) return defaultAbout;
  return {
    eyebrow: row.eyebrow,
    title: row.title,
    description: row.description,
    avatarUrl: row.avatarUrl,
    location: row.location,
    bio: arr(row.bio),
    traits: arr(row.traits),
    stats: arr(row.stats),
    focusAreas: arr(row.focusAreas),
  };
}

export function toContact(row: ContactRow | null): ContactData {
  if (!row) return defaultContact;
  return {
    email: row.email,
    whatsapp: row.whatsapp,
    resumeUrl: row.resumeUrl,
    location: row.location,
    socials: arr(row.socials),
  };
}

export function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    tagline: row.tagline,
    year: row.year,
    cover: row.cover,
    device: row.device,
    tech: arr(row.tech),
    liveUrl: row.liveUrl,
    description: row.description,
    challenge: row.challenge,
    outcome: row.outcome,
    features: arr(row.features),
    role: row.role,
    duration: row.duration,
    sortOrder: row.sortOrder,
  };
}

export function toExperience(row: ExperienceRow): ExperienceItem {
  return {
    id: row.id,
    role: row.role,
    company: row.company,
    location: row.location,
    period: row.period,
    current: row.current,
    logo: row.logo,
    highlights: arr(row.highlights),
    tech: arr(row.tech),
    sortOrder: row.sortOrder,
  };
}

const order = [{ sortOrder: 'asc' as const }, { id: 'asc' as const }];

export const getAbout = cache(async () =>
  toAbout(await prisma.about.findUnique({ where: { id: 1 } })),
);

export const getContact = cache(async () =>
  toContact(await prisma.contact.findUnique({ where: { id: 1 } })),
);

/** Every page needs the theme, so a database problem falls back to the default color. */
export const getTheme = cache(async (): Promise<ThemeData> => {
  try {
    const row = await prisma.theme.findUnique({ where: { id: 1 } });
    return { brandColor: row?.brandColor ?? defaultBrandColor };
  } catch (err) {
    console.error('[theme] could not load the brand color', err);
    return { brandColor: defaultBrandColor };
  }
});

export const getProjects = cache(async () =>
  (await prisma.project.findMany({ orderBy: order })).map(toProject),
);

/**
 * One page of projects, for the infinite-scroll /projects page. With a `seed`
 * the order is random; pass the same seed for every page of one visit.
 */
export async function getProjectsPage(offset: number, limit: number, seed?: number) {
  if (seed !== undefined) {
    const all = shuffleProjects(await getProjects(), seed);
    const nextOffset = offset + limit;
    return {
      projects: all.slice(offset, nextOffset),
      total: all.length,
      nextOffset: nextOffset < all.length ? nextOffset : null,
    };
  }

  const [rows, total] = await Promise.all([
    prisma.project.findMany({ orderBy: order, skip: offset, take: limit }),
    prisma.project.count(),
  ]);
  const nextOffset = offset + rows.length;
  return {
    projects: rows.map(toProject),
    total,
    nextOffset: nextOffset < total ? nextOffset : null,
  };
}

export const getExperiences = cache(async () =>
  (await prisma.experience.findMany({ orderBy: order })).map(toExperience),
);
