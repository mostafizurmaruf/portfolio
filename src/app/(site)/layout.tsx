import { MotionProvider } from '@/components/MotionProvider';

// Smooth scrolling + motion only for the public site, not the admin panel.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}
