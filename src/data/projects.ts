export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  year: string;
  cover: string;
  device: 'desktop' | 'mobile';
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  description: string;
  challenge: string;
  outcome: string;
  metrics: ProjectMetric[];
  features: string[];
  architecture: string;
  role: string;
  duration: string;
}

export const projects: Project[] = [
  {
    slug: 'nexus-commerce',
    title: 'Nexus Commerce',
    category: 'E-commerce Platform',
    tagline: 'Headless storefront with sub-second checkout.',
    year: '2025',
    cover: 'https://images.pexels.com/photos/5632391/pexels-photo-5632391.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    device: 'desktop',
    tech: ['Next.js', 'TypeScript', 'Stripe', 'Supabase', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    description:
      'A headless e-commerce platform with server-side rendering, edge-cached product pages, and a one-tap checkout that converts. Built to handle flash-sale traffic without breaking a sweat.',
    challenge:
      'Legacy storefront pages took 3.8s+ to load during traffic spikes and suffered from cart race conditions when limited inventory dropped.',
    outcome:
      'Re-architected the storefront on edge-cached SSR with optimistic cart locking, cutting checkout friction and lifting conversion by 34%.',
    metrics: [
      { label: 'Page Load (LCP)', value: '0.7s' },
      { label: 'Conversion Lift', value: '+34%' },
      { label: 'Flash-Sale Uptime', value: '99.99%' },
    ],
    features: [
      'Server-rendered product catalog with edge caching',
      'Stripe-powered one-tap checkout & subscriptions',
      'Real-time inventory sync across channels',
      'Admin dashboard with live order analytics',
    ],
    architecture:
      'Next.js App Router on Vercel edge functions, Supabase Postgres + RLS for data, Redis for inventory locking, and an event queue for order fulfillment webhooks.',
    role: 'Full-Stack Engineer & Lead',
    duration: '4 months',
  },
  {
    slug: 'pulse-fitness',
    title: 'Pulse Fitness',
    category: 'Mobile Health App',
    tagline: 'AI coaching that adapts to your recovery.',
    year: '2025',
    cover: 'https://images.pexels.com/photos/4108167/pexels-photo-4108167.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    device: 'mobile',
    tech: ['Flutter', 'Laravel', 'PostgreSQL', 'OpenAI', 'HealthKit'],
    liveUrl: '#',
    githubUrl: '#',
    description:
      'A cross-platform fitness companion that reads wearable data, scores recovery, and rewrites your daily workout plan with an AI coach. Offline-first so it works in the gym basement.',
    challenge:
      'Athletes frequently lost workout logs in low-connectivity gyms, and static training templates ignored daily sleep and HRV recovery signals.',
    outcome:
      'Shipped an offline-first Flutter engine with seamless background sync and adaptive AI programming used daily by 12k+ active members.',
    metrics: [
      { label: 'Active Members', value: '12k+' },
      { label: 'App Store Rating', value: '4.9★' },
      { label: 'Offline Sync', value: 'Zero loss' },
    ],
    features: [
      'Wearable sync (Apple Health & Google Fit)',
      'AI-driven adaptive training plans',
      'Offline-first sync with conflict resolution',
      'Social challenges with live leaderboards',
    ],
    architecture:
      'Flutter frontend with local Drift cache, Laravel API behind a queue, Postgres for state, and an OpenAI-powered planning service called via server-side edge functions.',
    role: 'Mobile & Backend Engineer',
    duration: '6 months',
  },
  {
    slug: 'atlas-dashboard',
    title: 'Atlas Analytics',
    category: 'SaaS Dashboard',
    tagline: 'Real-time analytics for 10k+ events/sec.',
    year: '2024',
    cover: 'https://images.pexels.com/photos/34804001/pexels-photo-34804001.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    device: 'desktop',
    tech: ['React', 'Node.js', 'ClickHouse', 'WebSockets', 'Docker'],
    liveUrl: '#',
    githubUrl: '#',
    description:
      'A product analytics suite ingesting thousands of events per second, with live funnel and cohort visualizations that update in real time without locking the browser.',
    challenge:
      'Existing SQL dashboards timed out on multi-million-row cohort queries and froze the UI when streaming live telemetry.',
    outcome:
      'Built a ClickHouse-backed query layer paired with virtualized WebSocket charts, delivering sub-second funnel breakdowns at 60fps.',
    metrics: [
      { label: 'Throughput', value: '10k+ ev/s' },
      { label: 'Query Latency', value: '<180ms' },
      { label: 'Frame Rate', value: '60 fps' },
    ],
    features: [
      'Streaming WebSocket charts with virtualization',
      'ClickHouse-backed sub-second query engine',
      'Drag-and-drop dashboard builder',
      'Role-based access & audit logging',
    ],
    architecture:
      'React + Zustand frontend, Node.js ingestion gateway with backpressure, ClickHouse column store, and Dockerized services orchestrated on a managed cluster.',
    role: 'Founding Engineer',
    duration: '8 months',
  },
  {
    slug: 'halo-booking',
    title: 'Halo Bookings',
    category: 'Marketplace App',
    tagline: 'Two-sided booking marketplace in 8 weeks.',
    year: '2024',
    cover: 'https://images.pexels.com/photos/20770486/pexels-photo-20770486.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    device: 'mobile',
    tech: ['React Native', 'Expo', 'Supabase', 'Stripe', 'Maps'],
    liveUrl: '#',
    githubUrl: '#',
    description:
      'A two-sided marketplace connecting customers with local service providers, featuring availability calendars, in-app messaging, and escrow-protected payments.',
    challenge:
      'Needed to launch both iOS and Android apps with real-time booking conflict prevention and automated split payouts in an 8-week window.',
    outcome:
      'Delivered both store builds on schedule using Expo + Supabase RLS and Stripe Connect, processing 1,500+ bookings in the first quarter.',
    metrics: [
      { label: 'Time to Launch', value: '8 weeks' },
      { label: 'Q1 Bookings', value: '1,500+' },
      { label: 'Payout Flow', value: 'Automated' },
    ],
    features: [
      'Real-time availability & calendar booking',
      'In-app chat with presence indicators',
      'Stripe Connect split payouts & escrow',
      'Map-based provider discovery',
    ],
    architecture:
      'React Native + Expo routed app, Supabase for auth & realtime, Postgres RLS policies for marketplace isolation, and Stripe Connect for provider payouts.',
    role: 'Full-Stack Engineer',
    duration: '2 months',
  },
];
