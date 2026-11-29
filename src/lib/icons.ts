import {
  AtSign,
  Award,
  Briefcase,
  Clock,
  Code2,
  GitBranch,
  Globe,
  Heart,
  Link as LinkIcon,
  Mail,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Star,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/** Icons selectable from the settings panel (stored by name in the DB). */
export const iconMap: Record<string, LucideIcon> = {
  Clock,
  Rocket,
  ShieldCheck,
  Zap,
  Star,
  Award,
  Users,
  Code2,
  Heart,
  GitBranch,
  Briefcase,
  AtSign,
  Mail,
  Globe,
  MessageCircle,
  Link: LinkIcon,
};

export const iconNames = Object.keys(iconMap);

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? LinkIcon;
}
