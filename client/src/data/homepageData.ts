export interface HologramSlide {
  id: string;
  question: string;
  sub: string;
  tag: string;
  accentHex: string;
  targetRoute: string;
}

export interface InitiativeItem {
  id: string;
  name: string;
  tag: string;
  category: 'speaking' | 'career' | 'wellness' | 'leadership';
  cost: string;
  duration: string;
  desc: string;
  details: string;
  benefits: string;
  applyUrl?: string;
  internalRoute?: string;
  accent: string;
}

export interface LiveProjectTrack {
  key: string;
  status: string;
  cohort: string;
  title: string;
  desc: string;
}

export interface EventItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  link: string;
  category: string;
  deadline: string;
}

export interface CampusBenefitSlide {
  badge: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PortalFormItem {
  name: string;
  desc: string;
  tag: string;
  url: string;
}

export const HOLOGRAM_SLIDES: HologramSlide[] = [
  {
    id: 'friends',
    question: 'Do you want to make friends?',
    sub: 'Connect with genuine, supportive student builders in curated Connect Circles.',
    tag: 'Community Hub',
    accentHex: '#f59e0b',
    targetRoute: '/matchmaker',
  },
  {
    id: 'speaking',
    question: 'Want to improve public speaking?',
    sub: 'Crush stage anxiety in small-group Fluency Batches and the 30s Speak Booth.',
    tag: 'Learning Center',
    accentHex: '#06b6d4',
    targetRoute: '/booth',
  },
  {
    id: 'stage-fear',
    question: 'Ready to eliminate stage fear?',
    sub: 'Join weekend active debates, impromptu games, and certified showcases.',
    tag: 'Competition Arena',
    accentHex: '#3b82f6',
    targetRoute: '/streak',
  },
  {
    id: 'networking',
    question: 'Looking for organic networking?',
    sub: 'Exchange referrals, operations skills, and build zero-ego career alliances.',
    tag: 'Networking Space',
    accentHex: '#7c3aed',
    targetRoute: '/startup',
  },
];

export const IMPACT_STATS = [
  { label: 'Active Global Members', value: '6,000+', tone: 'cyan' as const },
  { label: 'Partner Campuses', value: '45+', tone: 'blue' as const },
  { label: 'Industry Execution', value: 'Live Projects', tone: 'violet' as const },
  { label: 'National Contests', value: 'Competitions', tone: 'gold' as const },
  { label: 'Career Pathways', value: 'Internships', tone: 'emerald' as const },
  { label: 'Cross-Border Cohorts', value: 'Global Meets', tone: 'cyan' as const },
  { label: 'Founder Ecosystem', value: 'Startup Lab', tone: 'violet' as const },
  { label: 'Hard Skills Network', value: 'AI & Career', tone: 'blue' as const },
];

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    key: 'mystery-audit',
    status: 'Past Live Project • Pan-India',
    cohort: 'Pan-India Multidisciplinary Cohort',
    title: 'Mystery Audit',
    desc: 'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
  },
  {
    key: 'fixed-asset-audit',
    status: 'Past Live Project • Pan-India',
    cohort: 'Pan-India Audit & Operations Taskforce',
    title: 'Fixed Asset Audit',
    desc: 'Physical asset verification, asset tagging, serial reconciliation, and branch condition reporting executed across distributed corporate offices, clinics, and retail locations.',
  },
  {
    key: 'stock-audit',
    status: 'Past Live Project • Pan-India',
    cohort: 'Trained Pan-India Field Audit Teams',
    title: 'Stock Audit',
    desc: 'Physical inventory counting, SKU-level reconciliation, expiry/damage checks, and warehouse verification conducted across regional hubs with disciplined reporting.',
  },
  {
    key: 'market-research',
    status: 'Pan-India Live Project Track',
    cohort: '45+ Campus Research Network',
    title: 'Pan-India Market & Youth Research',
    desc: 'Structured primary field surveys, retail shelf-checks, competitor benchmarking, and authentic Gen-Z / campus consumer insights gathered across Tier-1, Tier-2 & Tier-3 cities.',
  },
  {
    key: 'campus-activation',
    status: 'Pan-India Live Project Track',
    cohort: 'National Corporate & Skill Teams',
    title: 'Campus Activation & Youth Awareness',
    desc: 'High-trust youth awareness campaigns, campus ambassador sprints, product sampling, and interactive workshops reaching 6,000+ community members across premier Indian colleges.',
  },
  {
    key: 'managed-competitions',
    status: 'Pan-India Live Project Track',
    cohort: 'Turnkey Competition Operations',
    title: 'Managed Corporate Competitions',
    desc: 'End-to-end execution of flagship national case challenges, pitch battles, and talent scouting contests—from problem design and campus outreach to industry jury panels.',
  },
];

export const INITIATIVES_LIST: InitiativeItem[] = [
  {
    id: 'core-community',
    name: 'Core Student Community',
    tag: 'Mock Interviews & Contests',
    category: 'speaking',
    cost: '100% Free',
    duration: 'Ongoing Weekly',
    desc: 'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    details: 'Flagship student ecosystem uniting learners across Engineering, Management, Law, Commerce, Medical, and Arts in structured weekend speaking rounds and mock placement interviews.',
    benefits: 'Live weekend debates, mock interviews, certificate streak eligibility, and national contest priority.',
    applyUrl: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    accent: '#3b82f6',
  },
  {
    id: 'professionals',
    name: 'InteractUp Professionals',
    tag: 'Networking & Career Moves',
    category: 'career',
    cost: 'Free Chapter',
    duration: 'Monthly Meetups',
    desc: 'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    details: 'Connects working professionals and ambitious graduates across city chapters and corporate referral circles without cold-outreach friction.',
    benefits: 'Local city meetups, corporate referral channels, cross-industry mentorship, and leadership talks.',
    applyUrl: 'https://forms.gle/VrsZXdP883nYTSEh6',
    accent: '#06b6d4',
  },
  {
    id: 'fluency-sessions',
    name: 'Fluency & Weekend Sessions',
    tag: 'Soft & Interpersonal Skills',
    category: 'speaking',
    cost: 'Free Coaching',
    duration: 'Weekly Batches',
    desc: 'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    details: 'Interactive small-group coaching cohorts led by certified trainer Mrs. Shweta Shukla alongside weekend JAM, Turncoat, and Mock Press arenas.',
    benefits: '4-person safe practice cohorts, personalized fluency feedback, and structured anxiety reduction.',
    applyUrl: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
    internalRoute: '/booth',
    accent: '#22d3ee',
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    tag: 'Valuations, AI & Strategy',
    category: 'career',
    cost: 'Invite-Only Peer',
    duration: 'Weekly Micro-Sessions',
    desc: 'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    details: 'Peer-to-peer hard-skills accelerator covering DCF valuations, practical AI tooling, consulting case frameworks, and analytical decision-making.',
    benefits: 'Weekly high-signal skill briefs, peer deck teardowns, and Wellness Soundboard focus sessions.',
    applyUrl: 'https://forms.gle/HPDf9FKAobU9k91t7',
    internalRoute: '/nutrients',
    accent: '#7c3aed',
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    tag: 'Audits, Research & Corporate',
    category: 'career',
    cost: 'Stipend / Certified',
    duration: 'Sprint Cohorts',
    desc: 'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    details: 'Deployable Pan-India student taskforces executing real corporate audits, youth market research, and campus activations with verified experience letters.',
    benefits: 'Real industry deliverables, Pan-India operations exposure, and verified completion credentials.',
    internalRoute: '/immersion',
    accent: '#f59e0b',
  },
  {
    id: 'inspire-talk',
    name: 'InspireTalk (Leadership)',
    tag: 'Leaders & Founders',
    category: 'leadership',
    cost: 'Open Access',
    duration: 'Bi-Weekly Sessions',
    desc: 'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    details: 'Unfiltered Q&A fireside sessions bridging campus learners with senior executives, venture builders, and public policy voices.',
    benefits: 'Direct Q&A with founders & VPs, execution playbooks, and session highlight reels.',
    internalRoute: '/gallery',
    accent: '#ec4899',
  },
  {
    id: 'theatre-group',
    name: 'Theatre Group',
    tag: 'Stage Acting & Expression',
    category: 'speaking',
    cost: 'Free Collective',
    duration: 'Weekend Jam & Meetups',
    desc: 'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    details: 'Known as the Weirdo Theatre Collective—an expressive playground for improv acting, voice modulation, script-reading, and live Delhi/city stage jams.',
    benefits: 'Vocal projection mastery, body language confidence, scriptwriting, and live stage showcases.',
    applyUrl: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
    accent: '#f43f5e',
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn Personal Branding',
    tag: 'Profile & Audience Growth',
    category: 'career',
    cost: 'Lifetime Cohort',
    duration: 'Self-Paced + Sprints',
    desc: 'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    details: 'Helps students and professionals convert silent profiles into inbound career engines through storytelling frameworks and peer engagement pods.',
    benefits: 'Headline & About rewrites, post formatting tools, CV critiques, and authentic reach growth.',
    applyUrl: 'https://lnkd.in/dD9iUi76',
    internalRoute: '/streak',
    accent: '#0ea5e9',
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    tag: 'Build & Test New Ideas',
    category: 'leadership',
    cost: 'Partner Application',
    duration: 'Cohort Based',
    desc: 'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    details: 'A cross-functional venture studio inside InteractUp where student strategists, engineers, and designers co-build MVP concepts from whiteboard to pilot.',
    benefits: 'Co-founder matching, structured validation sprints, and direct mentorship from operators.',
    applyUrl: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
    internalRoute: '/startup',
    accent: '#8b5cf6',
  },
  {
    id: 'startup-group',
    name: 'Start-Up Group',
    tag: 'Funding Expos & Summits',
    category: 'leadership',
    cost: 'Founder Track',
    duration: 'Ongoing',
    desc: 'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    details: 'Bridges student entrepreneurs and early founders with angel showcases, pitch teardown clinics, and national startup summits.',
    benefits: 'Pitch deck clinics, investor demo exposure, and startup hiring support across 45+ campuses.',
    internalRoute: '/startup',
    accent: '#f59e0b',
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    tag: 'Friendships & Wellbeing',
    category: 'wellness',
    cost: '100% Free',
    duration: 'Bi-Weekly Circles',
    desc: 'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    details: 'Curated batches of 10–12 peers sharing campus experiences, personal bottlenecks, and weekly wins in a judgment-free virtual & offline circle.',
    benefits: 'Curated peer matches, bi-weekly wellness catch-ups, offline social meetups, and lifelong friendships.',
    applyUrl: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    internalRoute: '/matchmaker',
    accent: '#10b981',
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    tag: 'Schools & Community Care',
    category: 'wellness',
    cost: 'Volunteer Driven',
    duration: 'Monthly Drives',
    desc: 'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    details: 'National NGO wing mobilizing student volunteers for school communication workshops, educational kit drives, and community upliftment.',
    benefits: 'Verified NGO volunteering hours, grassroots leadership, and community impact certification.',
    internalRoute: '/impact',
    accent: '#34d399',
  },
  {
    id: 'interactup-international',
    name: 'InteractUp International',
    tag: 'Global Delegates & Summits',
    category: 'leadership',
    cost: 'Global Open',
    duration: 'Monthly Global Meets',
    desc: 'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    details: 'Connects international student delegates and young leaders across time zones for diplomatic roundtables, cultural exchange, and global speaking.',
    benefits: 'Global delegate recognition, cross-border peer teams, and international summit certificates.',
    internalRoute: '/committee',
    accent: '#38bdf8',
  },
];

export const DEFAULT_EVENTS: EventItem[] = [
  {
    id: 'debate-impromptu',
    title: 'Impromptu Debates & Stage Presence',
    badge: 'Active Competition',
    desc: 'Ditch stage fright! Get a surprise topic, share your ideas in 2 minutes, and claim your certified winner badge.',
    link: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    category: 'Public Speaking',
    deadline: 'Weekly Sunday Cohort',
  },
  {
    id: 'wellness-mixer',
    title: 'Connect Circle Wellness Mixer',
    badge: 'Live Workshop',
    desc: 'Jump into our curated wellness session—share stories, play bonding games, and connect with supportive peers.',
    link: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
    category: 'Community & Wellness',
    deadline: 'Bi-Weekly Friday',
  },
  {
    id: 'casing-nutrients',
    title: 'Collaborative Soft Skills Casing Challenge',
    badge: 'Ongoing Challenge',
    desc: 'Solve practical business and social problems in friendly teams of 3 to sharpen leadership and structured thinking.',
    link: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
    category: 'Strategy & Casing',
    deadline: 'Open Rolling Cohort',
  },
];

export const CAMPUS_BENEFIT_SLIDES: CampusBenefitSlide[] = [
  {
    badge: 'Skill & Leadership',
    title: 'Campus Competitions',
    desc: 'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
  },
  {
    badge: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    desc: 'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
  },
  {
    badge: 'Campus Impact',
    title: 'Campus Live Projects',
    desc: 'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
  },
  {
    badge: 'Career Pathways',
    title: 'Campus Internships',
    desc: 'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
  },
  {
    badge: 'Global Delegates',
    title: 'International Delegation Exposure',
    desc: 'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
  },
  {
    badge: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    desc: 'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
  },
  {
    badge: 'Disclosed to Partner Colleges',
    title: 'Many Other Evolving Benefits',
    desc: 'Additional benefits disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'How can I practice public speaking online for free on InteractUp?',
    answer:
      'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
  },
  {
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
  },
  {
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
  },
];

export const PORTAL_FORMS: PortalFormItem[] = [
  {
    name: 'InteractUp WhatsApp Official',
    desc: 'Main entry point to communicate, interact and join weekend debates.',
    tag: 'Community Entry',
    url: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    name: 'Connect Circle Registration',
    desc: 'Join curated emotional wellness circles of 10–12 peers.',
    tag: 'Wellness',
    url: 'https://forms.gle/EJ5njy2RpcLyCZdo7',
  },
  {
    name: 'Certified Fluency Coaching',
    desc: "Secure your place in Mrs. Shweta Shukla's weekly 4-person coaching.",
    tag: 'Speaking',
    url: 'https://forms.gle/SZy3e6jAoV2F4b1NA',
  },
  {
    name: 'LinkedIn Personal Branding',
    desc: 'Accelerate organic LinkedIn reach and network selflessly.',
    tag: 'Career',
    url: 'https://lnkd.in/dD9iUi76',
  },
  {
    name: 'Mind Nutrients Peer Network',
    desc: 'Apply to the invite-only weekly hard-skills micro-sharing network.',
    tag: 'AI & Finance',
    url: 'https://forms.gle/HPDf9FKAobU9k91t7',
  },
  {
    name: 'Blueprint Syndicate Partners',
    desc: 'Apply to co-create business ideas and co-lead startup projects.',
    tag: 'Venture Lab',
    url: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  },
  {
    name: 'Weirdo Theatre Collective',
    desc: 'Volunteer for writing, script-reading and live acting meetups.',
    tag: 'Stage Art',
    url: 'https://forms.gle/PW6s6u4vn4RMKpxs8',
  },
  {
    name: 'Professionals Network (City Meetups)',
    desc: 'Submit details to join local working-professional city networking meetups.',
    tag: 'Networking',
    url: 'https://forms.gle/VrsZXdP883nYTSEh6',
  },
  {
    name: 'Professionals Network (Corporate & Referrals)',
    desc: 'Unlock cross-industry corporate chapters and referrals across every domain.',
    tag: 'Referrals',
    url: 'https://forms.gle/LbWEk6DzjZNLBHP2A',
  },
];
