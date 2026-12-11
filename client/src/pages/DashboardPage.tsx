import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Award,
  Bell,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Flame,
  LogOut,
  Search,
  ShieldAlert,
  Star,
  Trophy,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ErrorState, LoadingState } from '@/components/ui/StateFeedback';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { useAuth } from '@/context/AuthContext';
import { api, TeamData } from '@/services/api';

type DashboardTab = 'leaderboard' | 'tasks' | 'ratings' | 'activity' | 'demerits' | 'vault';

/**
 * Phase 6.1 — Student & Member Dashboard preserving all InteractUp Member
 * Portal tabs: Leaderboard, Tasks, Peer Ratings, Activity/Quizzes, Accountability, and Career Vault.
 */
export const DashboardPage: React.FC = () => {
  const { user, loading: authLoading, logout } = useAuth();
  const [tab, setTab] = useState<DashboardTab>('leaderboard');
  const [data, setData] = useState<TeamData | null>(null);
  const [quizHistory, setQuizHistory] = useState<
    Array<{ id: string; quiz_type: string; score: number; total: number; created_at: string }>
  >([]);
  const [eventRegs, setEventRegs] = useState<
    Array<{ id: string; event_id: string; event_title: string; created_at: string }>
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [policyOpen, setPolicyOpen] = useState(false);

  // Peer Rating Form
  const [targetMember, setTargetMember] = useState('');
  const [projectName, setProjectName] = useState('');
  const [stars, setStars] = useState(5);
  const [rateDesc, setRateDesc] = useState('');
  const [actionNotice, setActionNotice] = useState('');

  // Vault Offer Letter Email
  const [offerEmail, setOfferEmail] = useState('');
  const [teammateByTask, setTeammateByTask] = useState<Record<string, string>>({});

  const loadPortal = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getPortalData();
      setData(res.data);
      setQuizHistory(res.quizHistory);
      setEventRegs(res.eventRegistrations);
      setOfferEmail(res.user.email);
      if (res.data.leaderboard.length > 0 && !targetMember) {
        setTargetMember(res.data.leaderboard[0].name);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load portal data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadPortal();
  }, [user]);

  const sortedLeaderboard = useMemo(() => {
    if (!data) return [];
    const q = search.trim().toLowerCase();
    return [...data.leaderboard]
      .sort((a, b) => b.points - a.points)
      .filter((m) => !q || m.name.toLowerCase().includes(q));
  }, [data, search]);

  const myStanding = useMemo(() => {
    if (!data || !user) return { points: 0, rank: '-' };
    const sorted = [...data.leaderboard].sort((a, b) => b.points - a.points);
    const idx = sorted.findIndex((m) => m.name.toLowerCase() === user.name.toLowerCase());
    return {
      points: idx >= 0 ? sorted[idx].points : 10,
      rank: idx >= 0 ? `#${idx + 1}` : 'Unranked',
    };
  }, [data, user]);

  if (authLoading) return <div className="mx-auto max-w-5xl px-4 py-12"><LoadingState /></div>;
  if (!user) return <Navigate to="/login" replace />;

  const handleClaimTask = async (taskId: string) => {
    setActionNotice('');
    try {
      const teammateName = teammateByTask[taskId]?.trim();
      const res = await api.memberAction({ action: 'claim_task', taskId, teammateName: teammateName || undefined });
      setData(res.data);
      setActionNotice('Task claim submitted for admin approval!');
    } catch (err) {
      setActionNotice(err instanceof Error ? err.message : 'Failed to claim task');
    }
  };

  const handlePeerRating = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionNotice('');
    try {
      const res = await api.memberAction({
        action: 'peer_rating',
        targetMember,
        projectName,
        stars,
        description: rateDesc,
      });
      setData(res.data);
      setProjectName('');
      setRateDesc('');
      setActionNotice('Peer appreciation rating recorded!');
    } catch (err) {
      setActionNotice(err instanceof Error ? err.message : 'Failed to submit rating');
    }
  };

  const handleOfferLetterRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionNotice('');
    try {
      const res = await api.memberAction({
        action: 'offer_letter_request',
        email: offerEmail || user.email,
      });
      setData(res.data);
      setActionNotice('Executive Offer Letter request submitted to Admin Console!');
    } catch (err) {
      setActionNotice(err instanceof Error ? err.message : 'Request failed');
    }
  };

  const myDemerits = (data?.demerits || []).filter(
    (d) => d.memberName.toLowerCase() === user.name.toLowerCase()
  );
  const myWarnings = (data?.warnings || []).filter(
    (w) => w.memberName.toLowerCase() === user.name.toLowerCase()
  );
  const myAppreciations = (data?.appreciations || []).filter(
    (a) => a.memberName.toLowerCase() === user.name.toLowerCase()
  );

  const offerUnlocked =
    data?.vaultContent.offerLockMode === 'unlocked' ||
    (data?.vaultContent.offerLockMode === 'points_required' &&
      myStanding.points >= (data?.vaultContent.offerMinPoints ?? 100));

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Welcome & Stats Header */}
      <section className="glass-panel-strong rounded-3xl p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 flex items-center justify-center font-heading font-black text-xl text-white shrink-0">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="cyan" pulse>
                {user.role === 'admin' ? 'Master Admin' : 'Active Member'}
              </Badge>
              <Badge tone="gold">{user.tenure}</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
              Welcome, {user.name}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">{user.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user.role === 'admin' && (
            <Link to="/admin">
              <Button variant="violet" size="sm" className="min-h-[44px]">
                Open Master Admin
              </Button>
            </Link>
          )}
          <Button
            variant="outline"
            size="sm"
            className="min-h-[44px]"
            onClick={logout}
            leftIcon={<LogOut className="w-4 h-4" />}
          >
            Sign Out
          </Button>
        </div>
      </section>

      {/* Summary Metric Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <TiltCard3D className="p-4 sm:p-5">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-300" /> Appreciation Points
          </div>
          <div className="text-2xl sm:text-3xl font-black text-cyan-300 mt-1">
            {myStanding.points}
          </div>
        </TiltCard3D>
        <TiltCard3D className="p-4 sm:p-5">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-blue-400" /> Global Rank
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] mt-1">
            {myStanding.rank}
          </div>
        </TiltCard3D>
        <TiltCard3D className="p-4 sm:p-5">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-400" /> Active Streak
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-300 mt-1">
            {user.streak}
          </div>
        </TiltCard3D>
        <TiltCard3D className="p-4 sm:p-5">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-emerald-400" /> Demerits
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-300 mt-1">
            {myDemerits.length}
          </div>
        </TiltCard3D>
      </section>

      {actionNotice && (
        <div className="rounded-2xl p-4 bg-cyan-500/15 border border-cyan-400/35 text-sm text-cyan-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['leaderboard', 'Leaderboard'],
            ['tasks', 'Tasks & Claims'],
            ['ratings', 'Peer Ratings'],
            ['activity', 'Activity & Quizzes'],
            ['demerits', 'Accountability'],
            ['vault', 'Career Vault'],
          ] as [DashboardTab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              tab === key
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-cyan-300/50'
                : 'glass-panel text-[var(--text-secondary)] hover:border-cyan-400/40'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={loadPortal} />
      ) : (
        data && (
          <section className="glass-panel-strong rounded-3xl p-5 sm:p-8 space-y-6">
            {/* TAB 1: LEADERBOARD */}
            {tab === 'leaderboard' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                    Live Community Leaderboard
                  </h2>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Filter members..."
                      className="w-full min-h-[42px] rounded-xl bg-slate-950/70 border border-[var(--border-glass)] pl-9 pr-3 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border-glass)] text-xs uppercase text-[var(--text-muted)]">
                        <th className="py-3 pr-4">Rank</th>
                        <th className="py-3 pr-4">Member</th>
                        <th className="py-3 text-right">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedLeaderboard.map((m, idx) => (
                        <tr
                          key={m.id}
                          className="border-b border-[var(--border-glass)]/60 hover:bg-white/5"
                        >
                          <td className="py-3 pr-4 font-mono font-bold text-amber-300">
                            #{idx + 1}
                          </td>
                          <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">
                            {m.name}
                          </td>
                          <td className="py-3 text-right font-bold text-cyan-300">{m.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: TASKS & CLAIMS */}
            {tab === 'tasks' && (
              <div className="space-y-6">
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  Available Appreciation Tasks
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.appreciationTasks.map((task) => {
                    const alreadyClaimed = task.claims.some(
                      (c) => c.memberName.toLowerCase() === user.name.toLowerCase()
                    );
                    return (
                      <div key={task.id} className="glass-panel rounded-2xl p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <Badge tone="gold">+{task.points} pts</Badge>
                          <Badge tone={task.status === 'allotted' ? 'emerald' : 'cyan'}>
                            {task.status}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">{task.title}</h3>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{task.desc}</p>
                        {task.allowTeam && !alreadyClaimed && (
                          <input
                            value={teammateByTask[task.id] || ''}
                            onChange={(e) => setTeammateByTask((current) => ({ ...current, [task.id]: e.target.value }))}
                            placeholder="Teammate name (optional)"
                            aria-label={`Teammate name for ${task.title}`}
                            className="w-full min-h-[42px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm text-[var(--text-primary)]"
                          />
                        )}
                        <Button
                          variant={alreadyClaimed ? 'glass' : 'primary'}
                          size="sm"
                          disabled={alreadyClaimed}
                          className="min-h-[42px]"
                          onClick={() => handleClaimTask(task.id)}
                          leftIcon={<ClipboardCheck className="w-4 h-4" />}
                        >
                          {alreadyClaimed ? 'Claim Submitted' : 'Claim Task'}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: PEER RATINGS */}
            {tab === 'ratings' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form onSubmit={handlePeerRating} className="lg:col-span-6 space-y-4">
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                    Rate a Peer Contributor
                  </h2>
                  <select
                    value={targetMember}
                    onChange={(e) => setTargetMember(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
                  >
                    {data.leaderboard.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Project or Session Name"
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
                  />
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setStars(n)}
                        className={`min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center ${
                          n <= stars
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'glass-panel text-[var(--text-muted)]'
                        }`}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={3}
                    required
                    value={rateDesc}
                    onChange={(e) => setRateDesc(e.target.value)}
                    placeholder="Share specific appreciation..."
                    className="w-full rounded-xl bg-slate-950/75 border border-[var(--border-glass)] p-3.5 text-sm text-[var(--text-primary)]"
                  />
                  <Button type="submit" variant="primary" size="md" className="min-h-[44px]">
                    Submit Peer Rating
                  </Button>
                </form>

                <div className="lg:col-span-6 space-y-3">
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Recent Peer Ratings ({data.peerRatings.length})
                  </h3>
                  {data.peerRatings.length === 0 ? (
                    <p className="text-sm text-[var(--text-muted)]">No peer ratings submitted yet.</p>
                  ) : (
                    data.peerRatings.slice(0, 8).map((r) => (
                      <div key={r.id} className="glass-panel rounded-2xl p-4 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-cyan-300">
                            {r.fromMember} → {r.targetMember}
                          </span>
                          <Badge tone="gold">{r.stars} ★</Badge>
                        </div>
                        <div className="text-xs font-semibold text-[var(--text-primary)]">
                          {r.projectName}
                        </div>
                        <p className="text-xs text-[var(--text-muted)]">{r.description}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: ACTIVITY, QUIZZES & EVENTS */}
            {tab === 'activity' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="glass-panel rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-300 uppercase">
                    <Bell className="w-4 h-4" /> Appreciations ({myAppreciations.length})
                  </div>
                  {myAppreciations.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">No appreciation logs yet.</p>
                  ) : (
                    myAppreciations.map((a) => (
                      <div key={a.id} className="text-xs border-b border-[var(--border-glass)] pb-2">
                        <span className="font-bold text-emerald-300">+{a.points} pts</span> —{' '}
                        {a.reason}
                      </div>
                    ))
                  )}
                </div>

                <div className="glass-panel rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-violet-300 uppercase">
                    <Award className="w-4 h-4" /> Quiz &amp; Booth History ({quizHistory.length})
                  </div>
                  {quizHistory.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      Complete Speak Booth or Readiness Quiz to log scores here.
                    </p>
                  ) : (
                    quizHistory.map((q) => (
                      <div key={q.id} className="text-xs border-b border-[var(--border-glass)] pb-2">
                        <span className="font-bold text-[var(--text-primary)]">{q.quiz_type}</span>:{' '}
                        <span className="text-cyan-300">
                          {q.score}/{q.total}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <div className="glass-panel rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase">
                    <Calendar className="w-4 h-4" /> Event Registrations ({eventRegs.length})
                  </div>
                  {eventRegs.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">No event registrations yet.</p>
                  ) : (
                    eventRegs.map((ev) => (
                      <div key={ev.id} className="text-xs border-b border-[var(--border-glass)] pb-2">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {ev.event_title}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 5: ACCOUNTABILITY & DEMERITS */}
            {tab === 'demerits' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                    Accountability &amp; Governance Standing
                  </h2>
                  <Button variant="glass" size="sm" onClick={() => setPolicyOpen(true)}>
                    Read Accountability Policy
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glass-panel rounded-2xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-rose-300">Demerits ({myDemerits.length})</h3>
                    {myDemerits.length === 0 ? (
                      <p className="text-xs text-emerald-300">Clean standing — zero demerits.</p>
                    ) : (
                      myDemerits.map((d) => (
                        <div key={d.id} className="text-xs text-[var(--text-secondary)]">
                          -{d.points} pts • {d.reason} ({d.createdAt})
                        </div>
                      ))
                    )}
                  </div>
                  <div className="glass-panel rounded-2xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-amber-300">Warnings ({myWarnings.length})</h3>
                    {myWarnings.length === 0 ? (
                      <p className="text-xs text-emerald-300">No active warnings.</p>
                    ) : (
                      myWarnings.map((w) => (
                        <div key={w.id} className="text-xs text-[var(--text-secondary)]">
                          [{w.category}] {w.reason} ({w.createdAt})
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: CAREER VAULT */}
            {tab === 'vault' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                    {data.vaultContent.heroTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
                    {data.vaultContent.heroSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="glass-panel rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge tone={offerUnlocked ? 'emerald' : 'gold'}>
                        {offerUnlocked
                          ? 'Unlocked'
                          : `Requires ${data.vaultContent.offerMinPoints} pts`}
                      </Badge>
                      <FileCheck2 className="w-5 h-5 text-cyan-400" />
                    </div>
                    <h3 className="font-bold text-lg text-[var(--text-primary)]">
                      Official Executive Offer Letter
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {data.vaultContent.offerSubtitle}
                    </p>
                    {(data.offerLetterRequests || []).filter((request) => request.memberName.toLowerCase() === user.name.toLowerCase()).map((request) => (
                      <div key={request.id} className="text-xs text-[var(--text-secondary)]">
                        Request status: <span className="font-bold capitalize text-cyan-300">{request.status}</span> · {request.requestedAt}
                      </div>
                    ))}
                    <form onSubmit={handleOfferLetterRequest} className="flex flex-col sm:flex-row gap-2 pt-2">
                      <input
                        type="email"
                        required
                        value={offerEmail}
                        onChange={(e) => setOfferEmail(e.target.value)}
                        className="flex-1 min-h-[42px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-xs text-[var(--text-primary)]"
                      />
                      <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                        disabled={!offerUnlocked}
                        className="min-h-[42px]"
                      >
                        Request Letter
                      </Button>
                    </form>
                  </div>

                  <div className="glass-panel rounded-2xl p-5 space-y-3">
                    <Badge tone="violet">End of Tenure &amp; Endowment</Badge>
                    <h3 className="font-bold text-lg text-[var(--text-primary)]">
                      Completion, LOR &amp; 20-Year Board Fund
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {data.vaultContent.completionSubtitle}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {data.vaultContent.boardSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>
        )
      )}

      <Modal
        open={policyOpen}
        onClose={() => setPolicyOpen(false)}
        title="InteractUp Accountability Policy"
      >
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Core members commit to respectful, non-transactional collaboration, timely execution of
          claimed tasks, and transparent reporting. Demerits or warnings reduce eligibility for
          post-tenure LORs and Sovereign Board Fund endowments.
        </p>
      </Modal>
    </div>
  );
};

export default DashboardPage;
