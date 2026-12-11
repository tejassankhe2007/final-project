export interface MatchOption {
  value: string;
  label: string;
  sub: string;
}

export interface MatchStep {
  step: number;
  title: string;
  options: MatchOption[];
}

export interface ReadinessQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PeerProfile {
  name: string;
  initials: string;
  role: string;
  desc: string;
  tags: string[];
}

export const MATCHMAKER_STEPS: MatchStep[] = [
  {
    step: 1,
    title: '1. What is your current profile?',
    options: [
      { value: 'student', label: 'Undergraduate Student (All Streams & Disciplines)', sub: 'Engineering, Commerce, Arts, Law, Medical' },
      { value: 'mba-ca', label: 'Postgraduate or Specialized Degree (Any Field)', sub: 'MBA, CA, Law, Master’s Cohorts' },
      { value: 'founder', label: 'Early Stage Founder or Entrepreneur', sub: 'Building MVPs, Startups & Syndicates' },
      { value: 'corporate', label: 'General Corporate Working Professional', sub: 'Cross-industry careers & referrals' },
      { value: 'creative', label: 'Creative Writer, Actor, or Artist', sub: 'Storytelling, Theatre & Expression' },
    ],
  },
  {
    step: 2,
    title: '2. What is your highest upskilling priority?',
    options: [
      { value: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency', sub: 'Speak Booth & Fluency Coaching' },
      { value: 'branding', label: 'Personal Branding & LinkedIn Networks', sub: 'Organic Reach & Mind Nutrients' },
      { value: 'friendship', label: 'Mental Wellness, Support & True Friends', sub: 'Connect Circles & Community' },
      { value: 'casing', label: 'Structured Problem-Solving, Casework & Analytical Skills', sub: 'Live Projects & Strategy' },
      { value: 'startup', label: 'Pitching Startups & Raising Venture Funding', sub: 'Start-Up Group & Blueprint Syndicate' },
    ],
  },
  {
    step: 3,
    title: '3. What is your weekly commitment capability?',
    options: [
      { value: 'weekly', label: 'Highly consistent: Active weekly meetings', sub: 'Weekly fluency batches & sprints' },
      { value: 'biweekly', label: 'Flexible: Bi-weekly workshops & panels', sub: 'Connect Circles & InspireTalk' },
      { value: 'weekend', label: 'Casual: Weekend debates & open DMs', sub: 'Impromptu battles & Speak Booth' },
    ],
  },
];

export function matchInitiativesIds(profile: string, priority: string): string[] {
  if (priority === 'speaking') return ['fluency-sessions', 'core-community', 'theatre-group'];
  if (priority === 'branding') return ['linkedin-branding', 'mind-nutrients'];
  if (priority === 'friendship') return ['connect-circle', 'interactup-social', 'theatre-group'];
  if (priority === 'casing') return ['live-projects', 'mind-nutrients', 'core-community'];
  if (priority === 'startup') return ['startup-group', 'blueprint-syndicate', 'linkedin-branding'];

  if (profile === 'student') return ['fluency-sessions', 'core-community', 'connect-circle'];
  if (profile === 'mba-ca') return ['linkedin-branding', 'mind-nutrients', 'live-projects'];
  if (profile === 'founder') return ['startup-group', 'blueprint-syndicate', 'linkedin-branding'];
  if (profile === 'creative') return ['theatre-group', 'connect-circle', 'core-community'];
  return ['professionals', 'connect-circle', 'core-community'];
}

export const READINESS_QUESTIONS: ReadinessQuestion[] = [
  {
    id: 'q1',
    question: 'What is the ideal conversational pacing range in the InteractUp 30-Second Speak Booth?',
    options: ['60–80 WPM', '115–155 WPM', '200–240 WPM', '30–50 WPM'],
    correctIndex: 1,
    explanation: '115–155 WPM balances vocal energy with clarity so listeners process every argument effortlessly.',
  },
  {
    id: 'q2',
    question: 'Which approach best resolves stage freeze during an impromptu JAM or Turncoat round?',
    options: [
      'Memorize a 200-word script word-for-word beforehand',
      'Repeat the prompt keywords continuously to fill time',
      'Anchor on one thesis + one real-world example + a concise takeaway',
      'Avoid eye contact and speak as fast as possible',
    ],
    correctIndex: 2,
    explanation: 'A clear Thesis → Example → Takeaway structure prevents parroting and eliminates mid-speech drift.',
  },
  {
    id: 'q3',
    question: 'Which InteractUp wing pairs 10–12 peers in judgment-free circles for wellness and authentic friendships?',
    options: ['Stock Audit Taskforce', 'Connect Circle', 'Blueprint Syndicate', 'Mystery Audit'],
    correctIndex: 1,
    explanation: 'Connect Circle curates 10–12 peer circles focused on emotional wellbeing and genuine human connections.',
  },
  {
    id: 'q4',
    question: 'What distinguishes Mind Nutrients from general weekend speaking sessions?',
    options: [
      'It focuses on invite-only hard skills like valuations, AI tools, and business strategy',
      'It is solely an outdoor sports club',
      'It replaces academic degrees automatically',
      'It only allows solo silent reading',
    ],
    correctIndex: 0,
    explanation: 'Mind Nutrients is InteractUp’s invite-only peer network for practical AI, financial valuations, and strategy.',
  },
  {
    id: 'q5',
    question: 'Why does the Speak Booth penalize excessive filler words ("um", "like", "basically")?',
    options: [
      'They shorten speech duration too much',
      'They dilute authority and interrupt persuasive momentum',
      'They make microphones clip hardware gain',
      'They violate copyright rules',
    ],
    correctIndex: 1,
    explanation: 'Replacing filler words with intentional 0.5-second pauses projects executive composure.',
  },
];

export const ACTIVE_PEERS: PeerProfile[] = [
  {
    name: 'Aarav Mehta',
    initials: 'AM',
    role: 'B.Tech CSE • Speaking & Venture Track',
    desc: 'Practicing 30s impromptu pitches every Sunday and co-building inside Blueprint Syndicate.',
    tags: ['SpeakBooth', 'Startups', 'CampusLead'],
  },
  {
    name: 'Ananya Sharma',
    initials: 'AS',
    role: 'MBA Strategy • Mind Nutrients',
    desc: 'Sharing financial valuation breakdowns and prepping for consulting case competitions.',
    tags: ['Valuations', 'Casing', 'Fluency'],
  },
  {
    name: 'Rohan Kulkarni',
    initials: 'RK',
    role: 'Law & Policy • National Debate Circle',
    desc: 'Love Turncoat debates, Mock Press rounds, and meeting peers across India.',
    tags: ['Debate', 'Leadership', 'ConnectCircle'],
  },
  {
    name: 'Diya Nair',
    initials: 'DN',
    role: 'Product Design • Theatre Collective',
    desc: 'Overcame stage anxiety through Weirdo Theatre improv and Connect Circle mixers.',
    tags: ['Theatre', 'Storytelling', 'Wellness'],
  },
  {
    name: 'Kabir Verma',
    initials: 'KV',
    role: 'Finance Analyst • InteractUp Professionals',
    desc: 'Helping final-year students optimize LinkedIn profiles and navigate corporate referrals.',
    tags: ['LinkedIn', 'Referrals', 'Professionals'],
  },
];
