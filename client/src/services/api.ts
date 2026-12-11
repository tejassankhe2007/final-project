export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'admin';
  tenure: string;
  streak: number;
}

export interface CommitteeMember {
  id: string;
  name: string;
  tenure: string;
  trait: string;
  desc: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
}

export interface CompetitionEntry {
  id: string;
  title: string;
  badge: string;
  desc: string;
  link: string;
  template: 'speaking' | 'casing' | 'wellness';
}

export interface AppreciationTask {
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
    teammateStatus: string;
    isAllotted: boolean;
    claimedAt: string;
  }>;
}

export interface TeamData {
  tenures: string[];
  leaderboard: LeaderboardEntry[];
  committeeMembers: CommitteeMember[];
  competitions: CompetitionEntry[];
  peerRatings: Array<{
    id: string;
    fromMember: string;
    targetMember: string;
    projectName: string;
    stars: number;
    description: string;
    createdAt: string;
  }>;
  demerits: Array<{ id: string; memberName: string; points: number; reason: string; createdAt: string }>;
  warnings: Array<{ id: string; memberName: string; category: string; reason: string; createdAt: string }>;
  offerLetterRequests: Array<{ id: string; memberName: string; email: string; status: string; requestedAt: string }>;
  appreciations: Array<{ id: string; memberName: string; points: number; reason: string; createdAt: string }>;
  appreciationTasks: AppreciationTask[];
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

export const TOKEN_STORAGE_KEY = 'interactup_jwt';

export function getStoredToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    else window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore storage restrictions
  }
}

async function apiRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  const res = await fetch(url, { ...options, headers });
  const json = await res.json().catch(() => ({ ok: false, error: 'Invalid server response' }));
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || `Request failed (${res.status})`);
  }
  return json as T;
}

export const api = {
  getPublicData: () => apiRequest<{ ok: true; data: TeamData }>('/api/public-data'),
  signup: (payload: { name: string; email: string; password: string }) =>
    apiRequest<{ ok: true; token: string; user: AuthUser }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload: { email: string; password: string }) =>
    apiRequest<{ ok: true; token: string; user: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  me: () => apiRequest<{ ok: true; user: AuthUser }>('/api/auth/me'),
  getPortalData: () =>
    apiRequest<{
      ok: true;
      user: AuthUser;
      data: TeamData;
      quizHistory: Array<{ id: string; quiz_type: string; score: number; total: number; created_at: string }>;
      eventRegistrations: Array<{ id: string; event_id: string; event_title: string; created_at: string }>;
      users?: AuthUser[];
    }>('/api/portal-data'),
  memberAction: (payload: Record<string, unknown>) =>
    apiRequest<{ ok: true; data: TeamData }>('/api/member-action', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitQuiz: (payload: { quizType: string; score: number; total: number; details?: unknown }) =>
    apiRequest<{ ok: true; id: string }>('/api/quizzes/submit', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  registerEvent: (payload: { eventId: string; eventTitle: string; name?: string; email?: string }) =>
    apiRequest<{ ok: true; id: string }>('/api/events/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitStartupPitch: (payload: { name: string; lookingFor: string }) =>
    apiRequest<{ ok: true; id: string; createdAt: string }>('/api/startup/pitches', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminAction: (type: string, payload: Record<string, unknown>) =>
    apiRequest<{ ok: true; data: TeamData }>('/api/admin/action', {
      method: 'POST',
      body: JSON.stringify({ type, payload }),
    }),
  adminSaveData: (data: TeamData) =>
    apiRequest<{ ok: true }>('/api/admin-save', {
      method: 'POST',
      body: JSON.stringify({ data }),
    }),
  adminSetMemberPassword: (payload: { email: string; password: string; displayName?: string }) =>
    apiRequest<{ ok: true; mode: string }>('/api/admin-set-member-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
