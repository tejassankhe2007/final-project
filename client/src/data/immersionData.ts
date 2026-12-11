export interface MindGame {
  title: string;
  cat: 'strategy' | 'leadership' | 'technical';
  focus: string;
  fit: string;
  desc: string;
}

export interface DelhiLandmark {
  name: string;
  tag: string;
  desc: string;
  featured?: boolean;
}

export interface ItineraryDay {
  key: string;
  label: string;
  title: string;
  items: string[];
}

export const MIND_GAMES: MindGame[] = [
  {
    title: 'The Sealed Brief',
    cat: 'strategy',
    focus: 'Information-Based Strategy',
    fit: 'All Disciplines',
    desc: 'Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy.',
  },
  {
    title: 'Blind Commander',
    cat: 'leadership',
    focus: 'Communication & Coordination',
    fit: 'Management & Engineering',
    desc: 'Tests clarity, trust, and precision when operational instructions must flow without direct visual contact.',
  },
  {
    title: 'Survival Simulation',
    cat: 'strategy',
    focus: 'Resource Management',
    fit: 'All Disciplines',
    desc: 'Forces rapid prioritisation of scarce assets when every allocation carries an immediate trade-off.',
  },
  {
    title: 'Build Under Pressure',
    cat: 'technical',
    focus: 'Creative & Technical Execution',
    fit: 'Engineering & Design',
    desc: 'Combines rapid ideation with hands-on structural or workflow prototyping against a ticking clock.',
  },
  {
    title: 'The Great Negotiation',
    cat: 'leadership',
    focus: 'Strategic Decision-Making',
    fit: 'Management, Law & Policy',
    desc: 'Multi-party negotiation where teams balance competition, alliances, and InteractUp Credits.',
  },
  {
    title: 'The Final Code',
    cat: 'strategy',
    focus: 'Observation & Logic',
    fit: 'All Disciplines',
    desc: 'High-stakes analytical puzzle requiring sharp observation, pattern recognition, and teamwork.',
  },
  {
    title: 'The Market Pulse',
    cat: 'technical',
    focus: 'Quantitative & Pricing',
    fit: 'Commerce & Management',
    desc: 'Data-driven market simulation testing unit economics, demand forecasting, and margin strategy.',
  },
  {
    title: 'Digital & Tech Sprint',
    cat: 'technical',
    focus: 'Applied Technical Thinking',
    fit: 'Computer Science & STEM',
    desc: 'Teams architect a rapid digital workflow or AI-assisted solution for a real urban challenge.',
  },
  {
    title: 'Crisis Room Simulation',
    cat: 'leadership',
    focus: 'Crisis Leadership',
    fit: 'Management & Media',
    desc: 'Simulated PR, operational, and stakeholder emergencies requiring calm, decisive action.',
  },
  {
    title: 'Boardroom Ethics Dilemma',
    cat: 'leadership',
    focus: 'Ethical Judgement',
    fit: 'Law, Policy & MBA',
    desc: 'Evaluates principled decision-making when commercial incentives clash with stakeholder trust.',
  },
];

export const FEATURED_MONUMENTS: DelhiLandmark[] = [
  {
    name: 'India Gate',
    tag: 'National Landmark',
    desc: 'Iconic civic monument along Kartavya Path offering historical context and evening reflection.',
    featured: true,
  },
  {
    name: 'Qutub Minar',
    tag: 'UNESCO World Heritage',
    desc: "12th-century sandstone tower and archaeological complex showcasing Delhi's architectural evolution.",
    featured: true,
  },
  {
    name: "Humayun's Tomb",
    tag: 'UNESCO World Heritage',
    desc: 'Celebrated Mughal garden-tomb architecture providing rich historical and design perspective.',
    featured: true,
  },
  {
    name: 'Lotus Temple',
    tag: 'Architectural Icon',
    desc: 'Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds.',
    featured: true,
  },
  {
    name: 'Red Fort (Lal Qila)',
    tag: 'UNESCO World Heritage',
    desc: "Historic Mughal citadel and national symbol of India's heritage (subject to itinerary timing).",
    featured: true,
  },
];

export const MORE_DELHI_PLACES: DelhiLandmark[] = [
  {
    name: 'Connaught Place',
    tag: 'Commercial Hub',
    desc: 'Premier business, retail, and architectural centre in the heart of New Delhi.',
  },
  {
    name: 'Janpath Market',
    tag: 'Street Market',
    desc: 'Vibrant street-market environment ideal for real-world negotiation and observation.',
  },
  {
    name: 'Pradhanmantri Sangrahalaya',
    tag: 'Intellectual Hub',
    desc: 'Interactive national museum chronicling modern Indian governance and leadership.',
  },
  {
    name: 'National Museum',
    tag: 'Cultural Archive',
    desc: 'Curated galleries spanning five millennia of art, history, and civilisational heritage.',
  },
  {
    name: 'Dilli Haat',
    tag: 'Craft & Enterprise',
    desc: 'Open-air craft bazaar showcasing regional artisans, micro-enterprise, and culinary diversity.',
  },
  {
    name: 'Lodhi Garden',
    tag: 'Heritage Park',
    desc: '15th-century architectural park suited to outdoor reflection and group engagement.',
  },
  {
    name: 'Purana Qila & Rajghat',
    tag: 'Historical Circuit',
    desc: "Additional heritage and memorial destinations tailored to your department's focus.",
  },
];

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    key: '1',
    label: 'Day 1',
    title: 'Day 1 — Arrival, Workshops & Market Kickoff',
    items: [
      'Early-morning arrival in New Delhi & accommodation check-in',
      'Orientation, icebreakers, and introductory team-building challenges',
      'Expert-led interactive workshop & personality-based activities',
      'Strategic competitions and initial Real Delhi Market Challenge',
      'Evening live singer performance with interactive jamming session',
    ],
  },
  {
    key: '2',
    label: 'Day 2',
    title: 'Day 2 — Market Mastery, Mind Games & Grand Finale',
    items: [
      'Practical market-based challenge execution & team competitions',
      'Curated mind games, technical sprints, and decision-making arenas',
      'Guided Delhi sightseeing & city exposure across key landmarks',
      'Open-stage student talent showcase & fun performances',
      'Grand Finale closing ceremony with awards, prizes & InteractUp Credits',
    ],
  },
  {
    key: '3',
    label: 'Day 3 (2-Day)',
    title: 'Day 3 — Morning Check-Out (For 2-Day Cohorts)',
    items: [
      'Accommodation check-out by 11:00 AM',
      'Group departure with faculty cohort debrief and post-immersion pathways',
    ],
  },
  {
    key: 'ext',
    label: 'Extendable (3–7+ Days)',
    title: 'Extendable Days (Day 3 to Day 7+) — Deep Immersion Modules',
    items: [
      'Corporate, startup, or NCR industry visits tailored to your academic department',
      'Extended multi-round hackathons, policy debates, or quantitative case competitions',
      'Additional Delhi cultural & intellectual circuits (Pradhanmantri Sangrahalaya, National Museum, Dilli Haat)',
      'Final-day Grand Finale, faculty feedback debrief, and departure',
    ],
  },
];

export const INSTITUTIONAL_PILLARS = [
  {
    badge: 'Deans & Faculty',
    title: 'Pedagogy & Competency Mapping',
    desc: 'Aligned with experiential learning benchmarks, NAAC/IQAC outcome tracking, and cross-disciplinary leadership rubrics.',
  },
  {
    badge: 'Field Execution',
    title: 'The Real Delhi Market Challenge',
    desc: 'Students operate directly inside live New Delhi commercial hubs to test pricing, negotiation, customer discovery, and execution.',
  },
  {
    badge: 'High Accountability',
    title: 'Post-Immersion Pathways',
    desc: 'Top cohort performers advance to the International Youth Summit (Dec Edition) and Special Winners Arena.',
  },
];
