export type EventTemplateCategory = 'all' | 'speaking' | 'casing' | 'wellness';

export interface LiveEventItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  link: string;
  template: Exclude<EventTemplateCategory, 'all'>;
  deadline: string;
  prizeOrPerks: string;
}

export interface AnnouncementItem {
  id: string;
  tag: string;
  date: string;
  title: string;
  desc: string;
  ctaLabel?: string;
  ctaUrl?: string;
  tone: 'cyan' | 'emerald' | 'gold';
}

export const LIVE_COMPETITIONS: LiveEventItem[] = [
  {
    id: 'event-1796730341935',
    title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
    badge: 'Active Competition',
    desc: 'Experiential entrepreneurship competition designed for aspiring founders ready to move beyond ideas and build a scalable venture in the social experiences industry. Up to ₹1,00,000 investment opportunity awaits the strongest team.',
    link: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
    template: 'speaking',
    deadline: 'Open Registration',
    prizeOrPerks: 'Up to ₹1,00,000 Investment + Co-Founder Track',
  },
  {
    id: 'event-1796730181486',
    title: 'InteractUp Nexus National Hackathon',
    badge: 'National Hackathon',
    desc: "Multi-round project-based innovation challenge where participants redesign, build, and deploy a next-generation digital experience for InteractUp—with a ₹50,000 prize pool, ₹50,000 exceptional-work bonus, and internships.",
    link: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
    template: 'speaking',
    deadline: 'Active Rounds',
    prizeOrPerks: '₹50,000 Pool + ₹50,000 Bonus + Internships',
  },
  {
    id: 'event-1796730103660',
    title: 'The Great Debate: Delimitation & Political Representation',
    badge: 'National Debate',
    desc: "National-level debate examining population-based representation vs. federal fairness through assigned-side arguments, crossfire, and surprise motions.",
    link: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490',
    template: 'speaking',
    deadline: 'Open Registration',
    prizeOrPerks: 'National Speaker Recognition & Certificates',
  },
  {
    id: 'event-1796729982608',
    title: 'Valuation Vanguard 2026 (Live Financial Modelling Mentorship)',
    badge: 'Finance & Valuation',
    desc: 'Free live mentorship covering financial modeling, valuation techniques, and equity research, followed by a practical corporate research report challenge.',
    link: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
    template: 'casing',
    deadline: 'Open Cohort',
    prizeOrPerks: 'Free Live Mentorship + Equity Research Recognition',
  },
  {
    id: 'debate-impromptu',
    title: 'Impromptu Debates & Stage Presence',
    badge: 'Active Competition',
    desc: 'Ditch stage fright! Get a surprise topic, share your ideas in 2 minutes, and earn your certified winner badge in a 100% friendly setting.',
    link: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    template: 'speaking',
    deadline: 'Weekly Weekend Cohort',
    prizeOrPerks: 'Verified Winner Badge & Streak Progress',
  },
  {
    id: 'wellness-mixer',
    title: 'Connect Circle Wellness Mixer',
    badge: 'Live Workshop',
    desc: 'Jump into our curated wellness session—share stories, play bonding games, and connect with peers who support your mental health and soft-skills goals.',
    link: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    template: 'wellness',
    deadline: 'Bi-Weekly Sessions',
    prizeOrPerks: 'Curated 10–12 Peer Circle Access',
  },
  {
    id: 'casing-nutrients',
    title: 'Collaborative Soft Skills Casing Challenge',
    badge: 'Ongoing Challenge',
    desc: 'Solve practical business and social problems in friendly groups of 3 to sharpen team leadership, active communication, and analytical clarity.',
    link: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    template: 'casing',
    deadline: 'Rolling Teams',
    prizeOrPerks: 'Team Leadership & Casing Certificate',
  },
];

export const ANNOUNCEMENTS_FEED: AnnouncementItem[] = [
  {
    id: 'fluency-slots',
    tag: 'Active Slots',
    date: 'Community Dispatch',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    desc: 'Remaining slot allocations are open for intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize personalized diagnostics.',
    ctaLabel: 'Book Slot Allocation',
    ctaUrl: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
    tone: 'cyan',
  },
  {
    id: 'bangalore-meetup',
    tag: 'Community Update',
    date: 'City Chapter',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    desc: 'Offline Bangalore Chapter mixer for students and professionals across all streams. Exchange zero-ego referrals, share CV diagnostics, and build authentic local support chapters.',
    ctaLabel: 'Request Invite',
    ctaUrl: 'https://forms.gle/VrsZXdP883nYTSEh6',
    tone: 'emerald',
  },
  {
    id: 'builder-milestone',
    tag: 'Global Achievement',
    date: 'Ecosystem Milestone',
    title: 'InteractUp Crosses 6,000+ Global Builders & Speakers',
    desc: 'Celebrating thousands of active members across 45+ partner campuses solving hundreds of business cases and conquering stage anxiety together.',
    tone: 'gold',
  },
];
