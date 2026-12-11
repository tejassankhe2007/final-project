export const GENZ_TOPICS: string[] = [
  'Why pineapple on pizza is a masterclass in corporate casing strategy',
  'How to explain LinkedIn personal branding to your traditional grandmother',
  'Should standard university degrees be replaced by startup casing chapter matches?',
  'Why making friends at a wellness lounge beats transactional professional networking',
  'How impromptu public speaking conquered my stage fear in less than 3 days',
  'The operations strategy behind running a viral virtual Gen-Z community hub',
  'Why soft skills and emotional wellness are the ultimate modern hard skills',
  'If you had to launch a startup with the peer sitting next to you, what would you co-create?',
  'Why students across every branch should dump transactional card-swapping for authentic wellness chapter circles',
  'How modern theatre and script-reading help builders overcome speaking anxiety',
];

const STOP_WORDS_SET = new Set([
  'why', 'how', 'should', 'the', 'and', 'for', 'with', 'than', 'this', 'that', 'you', 'your',
  'what', 'less', 'more', 'into', 'next', 'under', 'been', 'from', 'most', 'over', 'are',
  'can', 'our', 'all', 'is', 'a', 'an', 'in', 'to', 'of', 'on', 'by', 'at', 'my', 'his', 'her',
  'their', 'its', 'it', 'we', 'they', 'i', 'me', 'us', 'them', 'he', 'she', 'was', 'were',
  'be', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'but', 'so', 'if', 'or', 'as',
  'because', 'very', 'just', 'now', 'then', 'there', 'here', 'also', 'too', 'any', 'some',
  'would', 'could', 'will', 'shall', 'about', 'above', 'below', 'between', 'both', 'each', 'few',
]);

const UNIVERSAL_COMMUNICATION_CONCEPTS = [
  'speak', 'speaking', 'speech', 'talk', 'talking', 'express', 'expression', 'expressing',
  'communicate', 'communication', 'communicating', 'interpersonal', 'confidence', 'confident',
  'fear', 'anxiety', 'nervous', 'nervousness', 'articulate', 'articulation', 'voice', 'vocal',
  'message', 'audience', 'conversation', 'conversations', 'practice', 'practicing', 'skill', 'skills',
  'learn', 'learning', 'improve', 'improving', 'improvement', 'art', 'heart', 'mindset', 'connect',
  'connection', 'relationship', 'relationships', 'impact', 'perspective', 'perspectives', 'idea', 'ideas',
  'share', 'sharing', 'presentation', 'presenting', 'pitch', 'pitching', 'influence', 'presence',
];

interface TopicKnowledge {
  domainTerms: string[];
  alienKeywords: string[];
  allowedAnalogyPhrases?: string[];
}

const COMPREHENSIVE_TOPIC_KNOWLEDGE: Record<string, TopicKnowledge> = {
  pizza: {
    domainTerms: [
      'customer', 'market', 'product', 'taste', 'flavor', 'sweet', 'savory', 'topping', 'decision',
      'polarizing', 'risk', 'bold', 'choice', 'divide', 'brand', 'controversial', 'consumer', 'opinion',
      'stand', 'differentiate', 'segment', 'loyalty', 'preference', 'pineapple', 'crust', 'strategy',
      'casing', 'consulting', 'marketing', 'audience', 'debate', 'positioning', 'target',
    ],
    alienKeywords: ['cricket', 'football', 'gym', 'workout', 'hospital', 'doctor'],
  },
  grandmother: {
    domainTerms: [
      'explain', 'family', 'elder', 'social media', 'internet', 'profile', 'post', 'posts', 'career',
      'job', 'opportunity', 'reputation', 'community', 'resume', 'company', 'recruit', 'network',
      'networking', 'modern', 'workplace', 'story', 'trust', 'generation', 'grandma', 'relatives',
      'values', 'word of mouth', 'digital', 'platform', 'online', 'professional',
    ],
    alienKeywords: ['cooking', 'cook', 'recipe', 'kitchen', 'bake', 'baking', 'eat', 'eating', 'delicious', 'tasty', 'resort', 'hotel'],
    allowedAnalogyPhrases: ['like', 'metaphor', 'analogy', 'as if', 'recipe for success', 'secret sauce'],
  },
  university: {
    domainTerms: [
      'practical', 'skills', 'real world', 'job', 'career', 'learning', 'theory', 'knowledge',
      'employment', 'industry', 'experience', 'replace', 'curriculum', 'traditional', 'value',
      'worth', 'waste', 'future', 'degree', 'degrees', 'college', 'portfolio', 'showcase', 'hire',
      'hiring', 'talent', 'proof of work', 'projects', 'practicality',
    ],
    alienKeywords: ['cooking', 'recipe', 'kitchen', 'fashion', 'makeup'],
  },
  'wellness lounge': {
    domainTerms: [
      'authentic', 'people', 'bonds', 'mental', 'friends', 'friendship', 'community', 'circle',
      'conversation', 'real', 'genuine', 'lonely', 'isolation', 'trust', 'transactional', 'support',
      'stress', 'empathy', 'wellbeing', 'listen', 'listening', 'unwind', 'belonging',
    ],
    alienKeywords: ['cryptocurrency', 'blockchain', 'bitcoin', 'trading', 'stocks'],
  },
  'stage fear': {
    domainTerms: [
      'audience', 'voice', 'hands', 'shaking', 'nervous', 'anxiety', 'butterflies', 'mic',
      'breathe', 'breathing', 'words', 'confidence', 'fluent', 'practice', 'overcome', 'scared',
      'terrified', 'shyness', 'courage', 'mind', 'adrenaline', 'stage', 'freeze', 'freezing',
      'panic', 'preparation', 'exposure', 'comfort zone', 'spotlight',
    ],
    alienKeywords: ['cooking', 'recipe', 'crypto', 'coding', 'software'],
  },
  viral: {
    domainTerms: [
      'growth', 'members', 'engagement', 'algorithm', 'content', 'reach', 'platform', 'online',
      'retention', 'scale', 'community', 'moderation', 'events', 'discord', 'whatsapp', 'culture',
      'gen-z', 'student', 'campus', 'ambassador', 'word of mouth', 'hype', 'network effect', 'funnel',
    ],
    alienKeywords: ['hospital', 'surgery', 'medicine', 'doctor'],
  },
  'soft skills': {
    domainTerms: [
      'empathy', 'communication', 'listening', 'leadership', 'eq', 'interpersonal', 'teamwork',
      'feelings', 'human', 'negotiation', 'collaboration', 'workplace', 'career', 'success',
      'future', 'artificial intelligence', 'ai', 'moat', 'automation', 'robots', 'uniquely human',
      'adaptability', 'critical thinking', 'persuasion',
    ],
    alienKeywords: ['cooking', 'football', 'cricket', 'gaming'],
  },
  'co-create': {
    domainTerms: [
      'founder', 'company', 'problem', 'solution', 'product', 'market', 'customer', 'build',
      'money', 'revenue', 'partner', 'team', 'app', 'service', 'solve', 'venture', 'industry',
      'prototype', 'mvp', 'ideation', 'startup', 'brainstorm', 'complimentary', 'execution', 'pitch',
    ],
    alienKeywords: ['cooking', 'cricket', 'astrology', 'horoscope'],
  },
  'card-swapping': {
    domainTerms: [
      'corporate', 'career', 'human', 'authentic', 'connections', 'network', 'friend', 'support',
      'pressure', 'exams', 'placement', 'internship', 'business cards', 'mental', 'wellness',
      'peers', 'engineering', 'medical', 'law', 'management', 'hustle', 'burnout', 'rat race',
      'sanity', 'circle', 'balance',
    ],
    alienKeywords: ['cooking', 'cricket', 'football', 'gaming'],
  },
  theatre: {
    domainTerms: [
      'acting', 'drama', 'voice', 'projection', 'role', 'character', 'rehearse', 'rehearsal',
      'stage', 'presence', 'body language', 'expression', 'express', 'script', 'fear', 'vocal',
      'performer', 'speak', 'speaking', 'speech', 'talk', 'interpersonal', 'skills', 'skill',
      'anxiety', 'builder', 'builders', 'confidence', 'art', 'heart', 'dialogue', 'improv',
      'impromptu', 'audience', 'inculcate', 'empathy', 'storytelling', 'overcome',
    ],
    alienKeywords: ['crypto', 'coding', 'finance', 'accounting'],
  },
};

const ABSURD_PATTERNS = [
  /\beat\s+(linkedin|software|internet|crypto|ai|algorithm|cloud|corporate|pitch|branding|website|network)\b/i,
  /\b(eat|eating|ate|chew|chewing)\s+(linkedin|technology|facebook|twitter|instagram|reddit|google)\b/i,
  /\b(i\s+love\s+you|marry\s+me|kiss\s+me|love\s+you)\b/i,
  /\b(sauce\s+is\s+masterclass|masterclass\s+is\s+sauce|pizza\s+is\s+corporate)\b/i,
  /\b(bla\s+bla|blah\s+blah|yada\s+yada|gibberish|nonsense)\b/i,
];

const DISCONNECT_PHRASES = [
  'not related',
  'no sense',
  'unrelated',
  'nothing to do',
  'dont know',
  "don't know",
  'is not related',
  'are not related',
  'makes no sense',
];

export interface CoherenceResult {
  isCoherent: boolean;
  reason: string;
  title: string;
  detail: string;
  score: number;
}

export interface BoothEvaluation {
  fluency: number;
  relevanceLabel: string;
  relevanceTone: 'emerald' | 'gold' | 'rose';
  wpm: number;
  fillerCount: number;
  fillerSummary: string;
  wordCount: number;
  transcript: string;
  feedbackTitle: string;
  feedbackDetail: string;
}

/** Semantic coherence & anti-parroting engine ported from InteractUp. */
export function analyzeSpeechCoherence(speechText: string, activeTopic: string): CoherenceResult {
  if (!speechText || speechText.trim().length === 0) {
    return {
      isCoherent: false,
      reason: 'SILENCE',
      title: 'No Speech Detected',
      detail: 'No speech detected.',
      score: 0,
    };
  }

  const lowerSpeech = speechText.toLowerCase();
  const cleanSpeech = lowerSpeech.replace(/[^\w\s]/g, ' ');
  const speechWords = cleanSpeech.split(/\s+/).filter((w) => w.length > 0);
  const wordCount = speechWords.length;

  let knowledge: TopicKnowledge | null = null;
  for (const [key, data] of Object.entries(COMPREHENSIVE_TOPIC_KNOWLEDGE)) {
    if (activeTopic.toLowerCase().includes(key)) {
      knowledge = data;
      break;
    }
  }

  const titleContentWords = activeTopic
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS_SET.has(w));

  let titleMatches = 0;
  const nonTitleContentWords: string[] = [];
  speechWords.forEach((w) => {
    if (titleContentWords.includes(w)) {
      titleMatches++;
    } else if (!STOP_WORDS_SET.has(w) && w.length > 2) {
      nonTitleContentWords.push(w);
    }
  });

  const parrotRatio = wordCount > 0 ? titleMatches / wordCount : 0;
  const uniqueNonTitle = new Set(nonTitleContentWords).size;

  for (const pattern of ABSURD_PATTERNS) {
    const match = lowerSpeech.match(pattern);
    if (match) {
      return {
        isCoherent: false,
        reason: 'ABSURD_STATEMENT',
        title: 'Illogical / Nonsensical Statement',
        detail: `Your speech contained an illogical statement ('${match[0]}'). Impromptu speaking evaluates genuine reasoning and realistic examples.`,
        score: 0,
      };
    }
  }

  for (const phrase of DISCONNECT_PHRASES) {
    if (lowerSpeech.includes(phrase)) {
      return {
        isCoherent: false,
        reason: 'DISCONNECT_EXPRESSED',
        title: `Conflict Detected: '${phrase}'`,
        detail: `You stated that the concepts are '${phrase}' rather than developing a persuasive bridge between the prompt ideas.`,
        score: 0,
      };
    }
  }

  if (parrotRatio > 0.45 && uniqueNonTitle < 3) {
    return {
      isCoherent: false,
      reason: 'PARROTING_WITHOUT_SUBSTANCE',
      title: 'Surface Parroting Detected',
      detail: `You repeated prompt keywords (${titleContentWords
        .slice(0, 4)
        .map((w) => `"${w}"`)
        .join(', ')}) without developing arguments or insights.`,
      score: 0,
    };
  }

  const matchedDomain = new Set<string>();
  const matchedCommunication = new Set<string>();
  const matchedTitle = new Set<string>();

  titleContentWords.forEach((tw) => {
    if (speechWords.includes(tw)) matchedTitle.add(tw);
  });

  const matchTermSet = (terms: string[], bucket: Set<string>) => {
    terms.forEach((term) => {
      if (term.includes(' ') && lowerSpeech.includes(term)) {
        bucket.add(term);
        return;
      }
      const found = speechWords.some((w) => {
        if (w === term) return true;
        if (w.length >= 4 && term.length >= 4) {
          const root = term.substring(0, 4);
          return w.startsWith(root) || term.startsWith(w.substring(0, 4));
        }
        return false;
      });
      if (found) bucket.add(term);
    });
  };

  if (knowledge?.domainTerms) matchTermSet(knowledge.domainTerms, matchedDomain);
  matchTermSet(UNIVERSAL_COMMUNICATION_CONCEPTS, matchedCommunication);

  const totalSubstantiveMatches = new Set([
    ...matchedDomain,
    ...matchedCommunication,
    ...matchedTitle,
  ]);
  const substantiveCount = totalSubstantiveMatches.size;

  if (knowledge?.alienKeywords) {
    const foundAlien = knowledge.alienKeywords.filter((k) => lowerSpeech.includes(k));
    const allowedAnalogy = (knowledge.allowedAnalogyPhrases || []).some((p) =>
      lowerSpeech.includes(p)
    );
    if (foundAlien.length >= 2 && !allowedAnalogy) {
      return {
        isCoherent: false,
        reason: 'OFF_DOMAIN_INTRUSION',
        title: 'Irrelevant Topic Diversion',
        detail: `Your speech drifted into unrelated concepts (${foundAlien
          .slice(0, 3)
          .map((w) => `'${w}'`)
          .join(', ')}) without linking them back to the prompt.`,
        score: 0,
      };
    }
  }

  const contentWords = speechWords.filter((w) => !STOP_WORDS_SET.has(w) && w.length > 2);
  if (contentWords.length >= 8) {
    const mid = Math.floor(contentWords.length / 2);
    const firstHalf = contentWords.slice(0, mid);
    const secondHalf = contentWords.slice(mid);
    const isRelevant = (w: string) =>
      totalSubstantiveMatches.has(w) ||
      Array.from(totalSubstantiveMatches).some(
        (m) => m.length >= 4 && (w.startsWith(m.substring(0, 4)) || m.startsWith(w.substring(0, 4)))
      );
    if (
      firstHalf.filter(isRelevant).length >= 2 &&
      secondHalf.filter(isRelevant).length === 0 &&
      secondHalf.length >= 4
    ) {
      return {
        isCoherent: false,
        reason: 'SECOND_HALF_DRIFT',
        title: 'Second Half Derailed',
        detail:
          'You started strong on topic, but your conclusion drifted into unrelated territory. Impromptu speaking requires sustaining your thesis through the finish.',
        score: 0,
      };
    }
  }

  let circularRepeats = 0;
  for (let i = 0; i < speechWords.length - 2; i++) {
    const trigram = `${speechWords[i]} ${speechWords[i + 1]} ${speechWords[i + 2]}`;
    if (speechWords.slice(i + 3).join(' ').includes(trigram)) circularRepeats++;
  }
  if (circularRepeats >= 2 && substantiveCount < 2) {
    return {
      isCoherent: false,
      reason: 'CIRCULAR_NONSENSE',
      title: 'Circular Repetition Detected',
      detail: 'Your speech repeated circular loops without developing progression or insights.',
      score: 0,
    };
  }

  const hasTopicAnchor = matchedDomain.size >= 1 || matchedTitle.size >= 1;
  const hasSubstance =
    (hasTopicAnchor && (matchedCommunication.size >= 1 || matchedDomain.size >= 2)) ||
    substantiveCount >= 3;

  if (!hasSubstance) {
    return {
      isCoherent: false,
      reason: 'OFF_TOPIC',
      title: 'Off-Topic Speech Detected',
      detail: `Your speech did not sufficiently address the assigned prompt: "${activeTopic}".`,
      score: 0,
    };
  }

  const coherenceScore = Math.min(100, Math.round(65 + substantiveCount * 5));
  const sampleTerms = Array.from(totalSubstantiveMatches).slice(0, 5).join(', ');
  return {
    isCoherent: true,
    reason: 'COHERENT_ON_TOPIC',
    title: '100% (On-Topic)',
    detail: `Strong elaboration! You addressed the prompt with ${substantiveCount} substantive concepts (${sampleTerms}).`,
    score: coherenceScore,
  };
}

/** Evaluates speech text + elapsed seconds into a full Speak Booth scorecard. */
export function evaluateBoothSpeech(
  speechText: string,
  topic: string,
  elapsedSeconds: number,
  voiceRatio = 0.5
): BoothEvaluation {
  const fullSpeech = speechText.trim();
  const words = fullSpeech ? fullSpeech.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const safeElapsed = Math.max(2, elapsedSeconds);

  if (wordCount === 0 && voiceRatio < 0.06) {
    return {
      fluency: 0,
      relevanceLabel: '0% (Silent)',
      relevanceTone: 'rose',
      wpm: 0,
      fillerCount: 0,
      fillerSummary: 'None',
      wordCount: 0,
      transcript: '(No audible words detected. Microphone remained quiet.)',
      feedbackTitle: 'No Speech Detected (0%)',
      feedbackDetail:
        'Ensure your microphone is unmuted or use Practice Text mode below, then try again!',
    };
  }

  if (wordCount < 5) {
    const briefWpm = Math.round((wordCount / safeElapsed) * 60);
    return {
      fluency: 15,
      relevanceLabel: 'Incomplete',
      relevanceTone: 'gold',
      wpm: briefWpm,
      fillerCount: 0,
      fillerSummary: 'None',
      wordCount,
      transcript: `"${fullSpeech}"`,
      feedbackTitle: `Speech Too Brief (${wordCount} words)`,
      feedbackDetail:
        'A 30-second impromptu speech needs at least 25–40 words to properly assess fluency, pacing, and vocabulary.',
    };
  }

  const coherence = analyzeSpeechCoherence(fullSpeech, topic);
  const wpm = Math.round((wordCount / safeElapsed) * 60);
  const fillerRegex =
    /\b(um|uh|uhm|er|like|you know|actually|basically|literally|sort of|kind of|i mean|so|right|you see)\b/gi;
  const fillerMatches = fullSpeech.match(fillerRegex) || [];
  const fillerCount = fillerMatches.length;

  const fillerMap: Record<string, number> = {};
  fillerMatches.forEach((f) => {
    const key = f.toLowerCase();
    fillerMap[key] = (fillerMap[key] || 0) + 1;
  });
  const fillerSummary =
    Object.entries(fillerMap)
      .map(([k, v]) => `"${k}" (${v}x)`)
      .join(', ') || 'Zero fillers';

  if (!coherence.isCoherent) {
    return {
      fluency: 0,
      relevanceLabel: `0% (${coherence.reason.replace(/_/g, ' ')})`,
      relevanceTone: 'rose',
      wpm,
      fillerCount,
      fillerSummary,
      wordCount,
      transcript: `"${fullSpeech}"`,
      feedbackTitle: coherence.title,
      feedbackDetail: coherence.detail,
    };
  }

  let baseScore = 75;
  if (wpm >= 115 && wpm <= 155) baseScore += 18;
  else if ((wpm >= 95 && wpm < 115) || (wpm > 155 && wpm <= 175)) baseScore += 8;
  else if (wpm < 80 || wpm > 180) baseScore -= 14;

  if (wordCount >= 30) baseScore += 7;
  else if (wordCount < 12) baseScore -= 12;

  if (fillerCount === 0) baseScore += 5;
  else if (fillerCount <= 2) baseScore -= 4;
  else if (fillerCount <= 4) baseScore -= 10;
  else baseScore -= Math.min(22, fillerCount * 3);

  const fluency = Math.min(98, Math.max(25, baseScore));

  let paceAdvice = 'Ideal conversational cadence (115–155 WPM).';
  if (wpm < 95) paceAdvice = 'Speed up slightly to project higher vocal momentum.';
  else if (wpm > 165) paceAdvice = 'Slow down slightly to let your punchlines land clearly.';

  return {
    fluency,
    relevanceLabel: '100% (On-Topic)',
    relevanceTone: 'emerald',
    wpm,
    fillerCount,
    fillerSummary,
    wordCount,
    transcript: `"${fullSpeech}"`,
    feedbackTitle:
      fluency >= 88
        ? 'Stage-Ready Delivery!'
        : fluency >= 70
        ? 'Strong Impromptu Foundation'
        : 'Good Attempt — Keep Refining',
    feedbackDetail: `${coherence.detail} ${paceAdvice} Detected fillers: ${fillerSummary}.`,
  };
}
