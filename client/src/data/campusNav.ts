export interface CampusRouteItem {
  id: string;
  label: string;
  path: string;
  description: string;
  accent: 'blue' | 'cyan' | 'violet' | 'gold' | 'emerald';
  primaryNav?: boolean;
}

export const CAMPUS_ROUTES: CampusRouteItem[] = [
  {
    id: 'home',
    label: 'Home Lounge',
    path: '/',
    description: '3D Digital Campus & InteractUp Hub',
    accent: 'blue',
    primaryNav: true,
  },
  {
    id: 'immersion',
    label: 'Immersion',
    path: '/immersion',
    description: 'New Delhi University Immersion Program',
    accent: 'gold',
    primaryNav: true,
  },
  {
    id: 'booth',
    label: 'Speak Booth',
    path: '/booth',
    description: '30-Second Speaker Booth & Coherence Lab',
    accent: 'cyan',
    primaryNav: true,
  },
  {
    id: 'matchmaker',
    label: 'Circle Matches',
    path: '/matchmaker',
    description: 'Peer Matchmaker Quiz & Directory',
    accent: 'emerald',
    primaryNav: true,
  },
  {
    id: 'announcements',
    label: 'Events & News',
    path: '/announcements',
    description: 'Competitions, Opportunities & Newsletters',
    accent: 'violet',
    primaryNav: true,
  },
  {
    id: 'committee',
    label: 'Core Committee',
    path: '/committee',
    description: 'National Core Committee & Benefits',
    accent: 'gold',
    primaryNav: true,
  },
  {
    id: 'gallery',
    label: 'Event Gallery',
    path: '/gallery',
    description: 'Talks, Debates, Battles & Workshops',
    accent: 'violet',
  },
  {
    id: 'streak',
    label: 'Streak Arena',
    path: '/streak',
    description: 'Certificate Streak Simulator & LinkedIn Formatter',
    accent: 'gold',
  },
  {
    id: 'startup',
    label: 'Startup Launch',
    path: '/startup',
    description: 'Startup Launchpad & Blueprint Syndicate',
    accent: 'blue',
  },
  {
    id: 'nutrients',
    label: 'Mind Nutrients',
    path: '/nutrients',
    description: 'Hard-Skills Network & Wellness Soundboard',
    accent: 'cyan',
  },
  {
    id: 'impact',
    label: 'Impact & Brand',
    path: '/impact',
    description: 'Global Reach, Stats & Campus Collaborations',
    accent: 'emerald',
  },
];

export interface CampusZone {
  id: string;
  name: string;
  subtitle: string;
  route: string;
  color: string;
}

export const DIGITAL_CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'community-hub',
    name: 'Community Hub',
    subtitle: 'Connect Circles, 6,000+ global peers & co-ed matchmaker',
    route: '/matchmaker',
    color: '#3b82f6',
  },
  {
    id: 'learning-center',
    name: 'Learning Center',
    subtitle: '30-Second Speak Booth, Fluency coaching & Mind Nutrients',
    route: '/booth',
    color: '#06b6d4',
  },
  {
    id: 'leadership-zone',
    name: 'Leadership Zone',
    subtitle: 'National Core Committee, InspireTalk & governance',
    route: '/committee',
    color: '#f59e0b',
  },
  {
    id: 'projects-arena',
    name: 'Projects Arena',
    subtitle: 'Hands-on Live Projects, Blueprint Syndicate & Startup Launch',
    route: '/startup',
    color: '#7c3aed',
  },
  {
    id: 'events-center',
    name: 'Events Center',
    subtitle: 'University Immersion, workshops & global newsletters',
    route: '/immersion',
    color: '#ec4899',
  },
  {
    id: 'competition-arena',
    name: 'Competition Arena',
    subtitle: 'Streak Arena, Nexus Hackathons & national debates',
    route: '/streak',
    color: '#10b981',
  },
  {
    id: 'networking-space',
    name: 'Networking Space',
    subtitle: 'InteractUp Professionals, LinkedIn Branding & gallery',
    route: '/gallery',
    color: '#38bdf8',
  },
];
