export interface CommitteeMember {
  id: string;
  name: string;
  tenure: string;
  trait: string;
  desc: string;
  email?: string;
}

export interface LeaderboardMember {
  id: string;
  name: string;
  points: number;
}

export interface CompetitionItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  link: string;
  template: 'speaking' | 'casing' | 'wellness';
}

export interface TeamDataPayload {
  tenures: string[];
  leaderboard: LeaderboardMember[];
  committeeMembers: CommitteeMember[];
  competitions: CompetitionItem[];
  peerRatings: Array<{
    id: string;
    fromMember: string;
    targetMember: string;
    projectName: string;
    stars: number;
    description: string;
    createdAt: string;
  }>;
  demerits: Array<{
    id: string;
    memberName: string;
    points: number;
    reason: string;
    createdAt: string;
  }>;
  warnings: Array<{
    id: string;
    memberName: string;
    category: string;
    reason: string;
    createdAt: string;
  }>;
  offerLetterRequests: Array<{
    id: string;
    memberName: string;
    email: string;
    status: 'pending' | 'approved' | 'rejected';
    requestedAt: string;
  }>;
  appreciations: Array<{
    id: string;
    memberName: string;
    points: number;
    reason: string;
    createdAt: string;
  }>;
  appreciationTasks: Array<{
    id: string;
    title: string;
    desc: string;
    points: number;
    allowTeam: boolean;
    status: 'open' | 'allotted' | 'completed';
    createdAt: string;
    claims: Array<{
      id: string;
      memberId: string;
      memberName: string;
      teammateName: string | null;
      teammateStatus: 'none' | 'pending' | 'accepted' | 'declined';
      isAllotted: boolean;
      claimedAt: string;
    }>;
  }>;
  impactContent: {
    heroTag: string;
    heroTitle: string;
    heroLead: string;
    metrics: Array<{ id: string; num: string; label: string; sub: string }>;
    pillars: Array<{ id: string; title: string; desc: string; icon: string }>;
    ctaHeading: string;
    ctaBody: string;
  };
  vaultContent: {
    heroTitle: string;
    heroSubtitle: string;
    offerSubtitle: string;
    offerLockMode: 'points_required' | 'unlocked' | 'locked';
    offerMinPoints: number;
    exemptPastSubmitters: boolean;
    completionSubtitle: string;
    lorSubtitle: string;
    alumniSubtitle: string;
    boardSubtitle: string;
    moreSubtitle: string;
  };
}

export const INITIAL_TEAM_DATA: TeamDataPayload = {
  tenures: ['Tenure 2026 - 2027', 'Tenure 2025 - 2026', 'Founding Tenure'],
  leaderboard: [
    { id: 'mem-1795162242983', name: 'Megha', points: 250 },
    { id: 'mem-1795162281804', name: 'Nayna', points: 250 },
    { id: 'mem-1795021652387', name: 'Farahan', points: 110 },
    { id: 'mem-1794330510426', name: 'Sai', points: 80 },
    { id: 'mem-1794967119119', name: 'Ananya', points: 80 },
    { id: 'mem-1794330618398', name: 'Somyaditya', points: 65 },
    { id: 'mem-1795022790260', name: 'Nishita', points: 60 },
    { id: 'mem-1795022575355', name: 'Deven', points: 50 },
    { id: 'mem-1795025433931', name: 'Vedika', points: 35 },
    { id: 'mem-1795021279010', name: 'Indhuja', points: 20 },
    { id: 'mem-1794347581353', name: 'Nikhil', points: 15 },
  ],
  committeeMembers: [
    { id: 'comm-megha', name: 'Megha', tenure: 'Tenure 2026 - 2027', trait: 'Energetic | People-oriented | Cultivated mind', desc: 'President' },
    { id: 'comm-nayna', name: 'Nayna', tenure: 'Tenure 2026 - 2027', trait: 'Stoic | Levelheaded optimistic voice | Resolute leader', desc: 'General Secretary' },
    { id: 'comm-kritika', name: 'Kritika', tenure: 'Tenure 2026 - 2027', trait: 'Smart and Responsible', desc: "Founder's Office" },
    { id: 'comm-farahan', name: 'Farahan', tenure: 'Tenure 2026 - 2027', trait: 'Curious Initiator | Vocal Visionary', desc: 'Core Member' },
    { id: 'comm-nishita', name: 'Nishita', tenure: 'Tenure 2026 - 2027', trait: 'Driven Dreamer | Articulate Organizer', desc: 'Core Member' },
    { id: 'comm-indhuja', name: 'Indhuja', tenure: 'Tenure 2026 - 2027', trait: 'Dynamic Explorer | Tech Catalyst', desc: 'Core Member' },
    { id: 'comm-deven', name: 'Deven', tenure: 'Tenure 2026 - 2027', trait: 'Resourceful Strategist | Inspiring Collaborator', desc: 'Core Member' },
    { id: 'comm-sai', name: 'Sai', tenure: 'Tenure 2026 - 2027', trait: 'Meticulous Planner | Operational Anchor', desc: 'Core Member' },
    { id: 'comm-ananya', name: 'Ananya', tenure: 'Tenure 2026 - 2027', trait: 'Eloquent Communicator | Community Builder', desc: 'Core Member' },
    { id: 'comm-somyaditya', name: 'Somyaditya', tenure: 'Tenure 2026 - 2027', trait: 'Proactive Networker | Growth Catalyst', desc: 'Core Member' },
    { id: 'comm-vedika', name: 'Vedika', tenure: 'Tenure 2026 - 2027', trait: 'Empathetic Mentor | Creative Thinker', desc: 'Core Member' },
    { id: 'comm-ankur', name: 'Ankur', tenure: 'Tenure 2026 - 2027', trait: 'Dedicated Student Leader | Empowering Peers', desc: 'Core Member' },
    { id: 'comm-tauheed', name: 'Tauheed', tenure: 'Tenure 2026 - 2027', trait: 'Active Contributor | Youth Engagement Catalyst', desc: 'Core Member' },
    { id: 'comm-dhruv', name: 'Dhruv', tenure: 'Tenure 2026 - 2027', trait: 'Strategic Thinker | Initiative Driver', desc: 'Core Member' },
    { id: 'comm-shreenithi', name: 'Shreenithi Shanmuganathan', tenure: 'Tenure 2026 - 2027', trait: 'New Energy', desc: 'Core Member' },
    { id: 'comm-nikhil', name: 'Nikhil', tenure: 'Tenure 2026 - 2027', trait: 'Energetic | People-oriented | Cultivated mind', desc: 'Core Member' },
  ],
  competitions: [
    {
      id: 'event-1796730341935',
      title: "Be a Co-Founder: Build India's Next Social Experiences Brand",
      badge: 'Active Competition',
      desc: 'Experiential entrepreneurship competition for aspiring founders ready to build a scalable venture in social experiences. Up to ₹1,00,000 investment opportunity awaits.',
      link: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
      template: 'speaking',
    },
    {
      id: 'event-1796730181486',
      title: 'InteractUp Nexus National Hackathon',
      badge: 'National Hackathon',
      desc: 'Multi-round project-based innovation challenge with a ₹50,000 prize pool, ₹50,000 exceptional-work bonus, and internship opportunities.',
      link: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645',
      template: 'speaking',
    },
    {
      id: 'event-1796730103660',
      title: 'The Great Debate: Delimitation & Political Representation',
      badge: 'National Debate',
      desc: 'National debate examining population-based representation vs. federal fairness through assigned-side arguments and crossfire.',
      link: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490',
      template: 'speaking',
    },
    {
      id: 'event-1796729982608',
      title: 'Valuation Vanguard 2026 (Live Financial Modelling Mentorship)',
      badge: 'Finance & Valuation',
      desc: 'Free live mentorship covering financial modeling, valuation techniques, and equity research followed by a research challenge.',
      link: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496',
      template: 'casing',
    },
    {
      id: 'debate-impromptu',
      title: 'Impromptu Debates & Stage Presence',
      badge: 'Active Competition',
      desc: 'Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge.',
      link: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
      template: 'speaking',
    },
    {
      id: 'wellness-mixer',
      title: 'Connect Circle Wellness Mixer',
      badge: 'Live Workshop',
      desc: 'Curated wellness session with bonding games and supportive peer mentorship.',
      link: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
      template: 'wellness',
    },
    {
      id: 'casing-nutrients',
      title: 'Collaborative Soft Skills Casing Challenge',
      badge: 'Ongoing Challenge',
      desc: 'Solve practical business and social problems in friendly teams of 3.',
      link: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
      template: 'casing',
    },
  ],
  peerRatings: [],
  demerits: [],
  warnings: [],
  offerLetterRequests: [],
  appreciations: [
    {
      id: 'appr-1',
      memberName: 'Megha',
      points: 50,
      reason: 'National Core Committee Leadership & Cohort Coordination',
      createdAt: '11/10/2026',
    },
    {
      id: 'appr-2',
      memberName: 'Nayna',
      points: 50,
      reason: 'General Secretary Operations & Community Governance',
      createdAt: '11/10/2026',
    },
  ],
  appreciationTasks: [
    {
      id: 'task-1794330689740',
      title: 'Lead a competition',
      desc: 'Conduct end-to-end speaking battle to help members conquer stage fear',
      points: 50,
      allowTeam: true,
      status: 'open',
      createdAt: '11/10/2026',
      claims: [],
    },
  ],
  impactContent: {
    heroTag: 'Global Impact & Community Showcase',
    heroTitle: 'WHERE NERVOUS TALKERS BECOME NATIONAL LEADERS.',
    heroLead:
      'InteractUp was born with a singular mission: to eradicate stage anxiety, dismantle transactional networking, and build a peer-led sanctuary where students and aspiring professionals discover the power of their voice.',
    metrics: [
      { id: 'm1', num: '6,000+', label: 'Active Student Members', sub: 'Across 45+ premier institutions' },
      { id: 'm2', num: '120+', label: 'National Showcases', sub: 'Impromptu & parliamentary formats' },
      { id: 'm3', num: '45+', label: 'Campus Chapters', sub: 'Tier-1 B-schools to regional universities' },
      { id: 'm4', num: '15,000+', label: 'Peer Connections', sub: 'Zero business-card transactional bias' },
      { id: 'm5', num: '98%', label: 'Anxiety Reduction', sub: 'Reported within first 3 speaking cohorts' },
    ],
    pillars: [
      {
        id: 'p1',
        title: 'Fearless Impromptu Expression',
        desc: 'Members practice spontaneous 2-minute table topics with instant, supportive feedback so stage fear vanishes.',
        icon: 'mic',
      },
      {
        id: 'p2',
        title: 'Non-Transactional Fellowship',
        desc: 'First-year undergrads connect as genuine peers with top-tier MBA scholars, founders, and working leaders.',
        icon: 'handshake',
      },
      {
        id: 'p3',
        title: 'Placement & Corporate Edge',
        desc: 'Master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling.',
        icon: 'briefcase',
      },
      {
        id: 'p4',
        title: 'Mental Wellness & Sanctuary',
        desc: 'Connect Circles foster emotional safety, real friendships, and community belonging across India and abroad.',
        icon: 'heart',
      },
    ],
    ctaHeading: 'Ready to Experience the Movement?',
    ctaBody:
      'Join 6,000+ ambitious learners across Connect Circles, Speak Booth, Live Projects, and National Core Committees.',
  },
  vaultContent: {
    heroTitle: 'Career Vault & Tenure Endowments',
    heroSubtitle:
      'Official credential repository, institutional assets, board profit-shares, and post-tenure career honors. As you deliver impact, earn appreciation, and maintain high accountability, each executive milestone unlocks automatically.',
    offerSubtitle:
      'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, role, and community credentials.',
    offerLockMode: 'points_required',
    offerMinPoints: 100,
    exemptPastSubmitters: true,
    completionSubtitle:
      'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with verifiable verification code.',
    lorSubtitle:
      'Bespoke executive reference letter for university admissions, venture grants, and leadership roles authored based on your tenure performance.',
    alumniSubtitle:
      'Lifetime VIP access to our closed executive alumni directory and all future Alum initiatives.',
    boardSubtitle:
      'Receive annual financial distributions for 20 years post-tenure from the Special Board Fund based on appreciation standing and zero-infraction contribution.',
    moreSubtitle: 'Classified institutional benefits unsealed as tenure milestones are conquered.',
  },
};
