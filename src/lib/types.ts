export type Stat = {
  value: string;
  label: string;
};

export type AboutStat = Stat & {
  sub: string;
  icon: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};

export type AboutData = {
  eyebrow: string;
  title: string;
  description: string;
  avatarUrl: string;
  location: string;
  bio: string[];
  traits: string[];
  stats: AboutStat[];
  focusAreas: string[];
};

export type ContactData = {
  email: string;
  whatsapp: string;
  resumeUrl: string;
  location: string;
  socials: SocialLink[];
};

export type ThemeData = {
  brandColor: string; // #RRGGBB
};

export type Project = {
  id?: number;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  year: string;
  cover: string;
  device: 'desktop' | 'mobile';
  tech: string[];
  liveUrl: string;
  description: string;
  challenge: string;
  outcome: string;
  features: string[];
  role: string;
  duration: string;
  sortOrder?: number;
};

export type ExperienceItem = {
  id?: number;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  logo?: string;
  highlights: string[];
  tech: string[];
  sortOrder?: number;
};
