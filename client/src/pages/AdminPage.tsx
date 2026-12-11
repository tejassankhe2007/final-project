import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  KeyRound,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ErrorState, LoadingState } from '@/components/ui/StateFeedback';
import { useAuth } from '@/context/AuthContext';
import { api, TeamData } from '@/services/api';

type AdminTab = 'points' | 'committee' | 'tasks' | 'events' | 'vault' | 'oversight';

/**
 * Phase 6.2 — Master Admin Console strictly guarded by role === 'admin'.
 */
export const AdminPage: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const [tab, setTab] = useState<AdminTab>('points');
  const [data, setData] = useState<TeamData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Form states
  const [apprMember, setApprMember] = useState('');
  const [apprPts, setApprPts] = useState(25);
  const [apprReason, setApprReason] = useState('');

  const [demMember, setDemMember] = useState('');
  const [demPts, setDemPts] = useState(10);
  const [demReason, setDemReason] = useState('');

  const [commName, setCommName] = useState('');
  const [commRole, setCommRole] = useState('Core Member');
  const [commTrait, setCommTrait] = useState('Strategic Builder');
  const [commTenure, setCommTenure] = useState('Tenure 2026 - 2027');

  const [credEmail, setCredEmail] = useState('');
  const [credPassword, setCredPassword] = useState('');
  const [credName, setCredName] = useState('');

  const [taskTitle, setTaskTitle] = useState('');
  const [taskPts, setTaskPts] = useState(50);
  const [taskDesc, setTaskDesc] = useState('');

  const [eventTitle, setEventTitle] = useState('');
  const [eventBadge, setEventBadge] = useState('Active Competition');
  const [eventLink, setEventLink] = useState('https://interactup.in');
  const [eventDesc, setEventDesc] = useState('');

  const [minOfferPts, setMinOfferPts] = useState(100);
  const [offerLockMode, setOfferLockMode] = useState<TeamData['vaultContent']['offerLockMode']>('points_required');
  const [vaultSubtitles, setVaultSubtitles] = useState<TeamData['vaultContent'] | null>(null);
  const [warningMember, setWarningMember] = useState('');
  const [warningCategory, setWarningCategory] = useState('Conduct');
  const [warningReason, setWarningReason] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberPoints, setNewMemberPoints] = useState(10);
  const [eventTemplate, setEventTemplate] = useState<'speaking' | 'casing' | 'wellness'>('speaking');
  const [adminPortal, setAdminPortal] = useState<{
    users: Array<{ id: string; name: string; email: string; role: string; tenure: string; streak: number }>;
    quizHistory: Array<{ id: string; quiz_type: string; score: number; total: number; created_at: string }>;
    eventRegistrations: Array<{ id: string; event_id: string; event_title: string; name?: string; email?: string; created_at: string }>;
  }>({ users: [], quizHistory: [], eventRegistrations: [] });

  const loadAdmin = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getPortalData();
      setData(res.data);
      setAdminPortal({ users: res.users || [], quizHistory: res.quizHistory, eventRegistrations: res.eventRegistrations });
      setMinOfferPts(res.data.vaultContent.offerMinPoints);
      setOfferLockMode(res.data.vaultContent.offerLockMode);
      setVaultSubtitles(res.data.vaultContent);
      setWarningMember(res.data.leaderboard[0]?.name || '');
      if (res.data.leaderboard.length > 0) {
        setApprMember(res.data.leaderboard[0].name);
        setDemMember(res.data.leaderboard[0].name);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load admin console');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') loadAdmin();
  }, [user]);

  if (authLoading) return <div className="mx-auto max-w-5xl px-4 py-12"><LoadingState /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <ErrorState
          title="Admin Access Restricted"
          message="This console is protected for InteractUp Master Admins only."
        />
      </div>
    );
  }

  const runAction = async (type: string, payload: Record<string, unknown>, successMsg: string) => {
    setFeedback('');
    try {
      const res = await api.adminAction(type, payload);
      setData(res.data);
      setFeedback(successMsg);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Action failed');
    }
  };

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');
    try {
      const res = await api.adminSetMemberPassword({
        email: credEmail,
        password: credPassword,
        displayName: credName,
      });
      setFeedback(`Member credential ${res.mode} for ${credEmail}`);
      setCredPassword('');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Failed to update password');
    }
  };

  const downloadJson = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'interactup-team-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="glass-panel-strong rounded-3xl p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge tone="violet" pulse>
            <ShieldCheck className="w-3.5 h-3.5" /> Master Admin Console
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] mt-2">
            InteractUp Governance &amp; Operations
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Signed in as {user.email}
          </p>
        </div>
        <Button
          variant="glass"
          size="sm"
          className="min-h-[44px]"
          onClick={downloadJson}
          leftIcon={<Download className="w-4 h-4" />}
        >
          Export Team JSON
        </Button>
      </div>

      {feedback && (
        <div className="rounded-2xl p-4 bg-emerald-500/15 border border-emerald-400/35 text-sm text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['points', 'Points & Discipline'],
            ['committee', 'Committee & Passwords'],
            ['tasks', 'Tasks & Claims'],
            ['events', 'Events Manager'],
            ['vault', 'Vault Policy'],
            ['oversight', 'Members & Activity'],
          ] as [AdminTab, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold border ${
              tab === k
                ? 'bg-violet-600 text-white border-cyan-300/50'
                : 'glass-panel text-[var(--text-secondary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={loadAdmin} />
      ) : (
        data && (
          <section className="glass-panel-strong rounded-3xl p-5 sm:p-8 space-y-6">
            {tab === 'points' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form onSubmit={(e) => { e.preventDefault(); runAction('add_member', { name: newMemberName, points: newMemberPoints }, `Added ${newMemberName} to the leaderboard`); setNewMemberName(''); }} className="glass-panel rounded-2xl p-5 space-y-3">
                  <h2 className="font-bold text-lg text-cyan-300">Add Member to Leaderboard</h2>
                  <input required value={newMemberName} onChange={(e) => setNewMemberName(e.target.value)} placeholder="Member name" className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm" />
                  <input type="number" min={0} value={newMemberPoints} onChange={(e) => setNewMemberPoints(Number(e.target.value))} aria-label="Starting points" className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm" />
                  <Button type="submit" variant="cyan" size="sm">Add Member</Button>
                </form>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(
                      'issue_appreciation',
                      { memberName: apprMember, points: apprPts, reason: apprReason },
                      `Issued +${apprPts} pts to ${apprMember}`
                    );
                    setApprReason('');
                  }}
                  className="glass-panel rounded-2xl p-5 space-y-3"
                >
                  <h2 className="font-bold text-lg text-emerald-300">Issue Appreciation Points</h2>
                  <select
                    value={apprMember}
                    onChange={(e) => setApprMember(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  >
                    {data.leaderboard.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} ({m.points} pts)
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={apprPts}
                    onChange={(e) => setApprPts(Number(e.target.value))}
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Reason for appreciation"
                    value={apprReason}
                    onChange={(e) => setApprReason(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <Button type="submit" variant="primary" size="sm" className="min-h-[44px]">
                    Award Points
                  </Button>
                </form>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(
                      'issue_demerit',
                      { memberName: demMember, points: demPts, reason: demReason },
                      `Issued -${demPts} demerit to ${demMember}`
                    );
                    setDemReason('');
                  }}
                  className="glass-panel rounded-2xl p-5 space-y-3"
                >
                  <h2 className="font-bold text-lg text-rose-300">Issue Demerit</h2>
                  <select
                    value={demMember}
                    onChange={(e) => setDemMember(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  >
                    {data.leaderboard.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} ({m.points} pts)
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={demPts}
                    onChange={(e) => setDemPts(Number(e.target.value))}
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Demerit reason"
                    value={demReason}
                    onChange={(e) => setDemReason(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <Button type="submit" variant="danger" size="sm" className="min-h-[44px]">
                    Record Demerit
                  </Button>
                </form>
              </div>
            )}

            {tab === 'committee' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      runAction(
                        'add_committee',
                        { name: commName, desc: commRole, trait: commTrait, tenure: commTenure },
                        `Added ${commName} to Core Committee`
                      );
                      setCommName('');
                    }}
                    className="glass-panel rounded-2xl p-5 space-y-3"
                  >
                    <h2 className="font-bold text-lg text-[var(--text-primary)]">
                      Add Committee Member
                    </h2>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={commName}
                      onChange={(e) => setCommName(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Role (e.g., Core Member / VP)"
                      value={commRole}
                      onChange={(e) => setCommRole(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Traits"
                      value={commTrait}
                      onChange={(e) => setCommTrait(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Tenure"
                      value={commTenure}
                      onChange={(e) => setCommTenure(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                    />
                    <Button type="submit" variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
                      Add Member
                    </Button>
                  </form>

                  <form onSubmit={handleSetPassword} className="glass-panel rounded-2xl p-5 space-y-3">
                    <h2 className="font-bold text-lg text-cyan-300 flex items-center gap-2">
                      <KeyRound className="w-4 h-4" /> Set / Provision Member Password
                    </h2>
                    <input
                      type="text"
                      placeholder="Display Name"
                      value={credName}
                      onChange={(e) => setCredName(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Member Email"
                      value={credEmail}
                      onChange={(e) => setCredEmail(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      placeholder="New Password (>= 6 chars)"
                      value={credPassword}
                      onChange={(e) => setCredPassword(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                    />
                    <Button type="submit" variant="cyan" size="sm">
                      Save Member Credentials
                    </Button>
                  </form>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {data.committeeMembers.map((m) => (
                    <div key={m.id} className="glass-panel rounded-xl p-3.5 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-[var(--text-primary)]">{m.name}</div>
                        <div className="text-xs text-[var(--text-muted)]">{m.desc}</div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${m.name}`}
                        onClick={() => runAction('delete_committee', { id: m.id }, `Removed ${m.name}`)}
                        className="p-2 text-rose-400 hover:bg-rose-500/15 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'tasks' && (
              <div className="space-y-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(
                      'create_task',
                      { title: taskTitle, points: taskPts, desc: taskDesc, allowTeam: true },
                      `Created task: ${taskTitle}`
                    );
                    setTaskTitle('');
                    setTaskDesc('');
                  }}
                  className="glass-panel rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Task Title"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <input
                    type="number"
                    min={5}
                    value={taskPts}
                    onChange={(e) => setTaskPts(Number(e.target.value))}
                    className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Task Description"
                    value={taskDesc}
                    onChange={(e) => setTaskDesc(e.target.value)}
                    className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <Button type="submit" variant="primary" size="sm" className="min-h-[44px]">
                    Publish Task
                  </Button>
                </form>

                <div className="space-y-3">
                  {data.appreciationTasks.map((t) => (
                    <div key={t.id} className="glass-panel rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">{t.title} (+{t.points} pts)</span>
                        <Badge tone="cyan">{t.claims.length} claims</Badge>
                      </div>
                      {t.claims.map((c) => (
                        <div key={c.id} className="flex items-center justify-between text-xs pt-2 border-t border-[var(--border-glass)]">
                          <span>{c.memberName} ({c.claimedAt})</span>
                          {c.isAllotted ? (
                            <Badge tone="emerald">Points Awarded</Badge>
                          ) : (
                            <Button
                              variant="cyan"
                              size="sm"
                              onClick={() =>
                                runAction(
                                  'award_claim',
                                  { taskId: t.id, claimId: c.id },
                                  `Awarded ${t.points} pts to ${c.memberName}`
                                )
                              }
                            >
                              Approve &amp; Award
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'events' && (
              <div className="space-y-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runAction(
                      'add_event',
                      { title: eventTitle, badge: eventBadge, link: eventLink, desc: eventDesc, template: eventTemplate },
                      `Published event: ${eventTitle}`
                    );
                    setEventTitle('');
                    setEventDesc('');
                  }}
                  className="glass-panel rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Event / Competition Title"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Badge (e.g., Active Competition)"
                    value={eventBadge}
                    onChange={(e) => setEventBadge(e.target.value)}
                    className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <input
                    type="url"
                    required
                    placeholder="Application Link"
                    value={eventLink}
                    onChange={(e) => setEventLink(e.target.value)}
                    className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Short Description"
                    value={eventDesc}
                    onChange={(e) => setEventDesc(e.target.value)}
                    className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                  />
                  <select value={eventTemplate} onChange={(e) => setEventTemplate(e.target.value as typeof eventTemplate)} aria-label="Event category" className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm">
                    <option value="speaking">Speaking &amp; Startups</option><option value="casing">Finance &amp; Casing</option><option value="wellness">Wellness &amp; Community</option>
                  </select>
                  <Button type="submit" variant="primary" size="sm" className="sm:col-span-2 min-h-[44px]">
                    Add Live Competition / Event
                  </Button>
                </form>

                <div className="space-y-2.5">
                  {data.competitions.map((ev) => (
                    <div key={ev.id} className="glass-panel rounded-xl p-4 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm text-[var(--text-primary)]">{ev.title}</div>
                        <div className="text-xs text-[var(--text-muted)]">{ev.badge}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => runAction('delete_event', { id: ev.id }, `Deleted ${ev.title}`)}
                        className="p-2 text-rose-400 hover:bg-rose-500/15 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'vault' && (
              <div className="space-y-4 max-w-2xl">
                <h2 className="font-bold text-lg text-[var(--text-primary)]">
                  Offer Letter Unlock Policy
                </h2>
                <label className="block text-xs text-[var(--text-muted)]">
                  Minimum Appreciation Points Required
                </label>
                <select value={offerLockMode} onChange={(e) => setOfferLockMode(e.target.value as TeamData['vaultContent']['offerLockMode'])} className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm">
                  <option value="points_required">Points required</option>
                  <option value="unlocked">Always unlocked</option>
                  <option value="locked">Always locked</option>
                </select>
                <input
                  type="number"
                  min={0}
                  value={minOfferPts}
                  onChange={(e) => setMinOfferPts(Number(e.target.value))}
                  className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm"
                />
                {vaultSubtitles && (['offerSubtitle', 'completionSubtitle', 'lorSubtitle', 'alumniSubtitle', 'boardSubtitle', 'moreSubtitle'] as const).map((field) => (
                  <textarea key={field} rows={2} aria-label={field} value={vaultSubtitles[field]} onChange={(e) => setVaultSubtitles({ ...vaultSubtitles, [field]: e.target.value })} className="w-full rounded-xl bg-slate-950/75 border border-[var(--border-glass)] p-3 text-sm" />
                ))}
                <Button
                  variant="primary"
                  size="sm"
                  className="min-h-[44px]"
                  onClick={() =>
                    runAction('update_vault', { ...vaultSubtitles, offerMinPoints: minOfferPts, offerLockMode }, 'Updated Career Vault policy')
                  }
                >
                  Save Vault Policy
                </Button>
              </div>
            )}

            {tab === 'oversight' && (
              <div className="space-y-8">
                <form onSubmit={(e) => { e.preventDefault(); runAction('issue_warning', { memberName: warningMember, category: warningCategory, reason: warningReason }, `Issued warning to ${warningMember}`); setWarningReason(''); }} className="glass-panel rounded-2xl p-5 grid gap-3 sm:grid-cols-3">
                  <h2 className="sm:col-span-3 font-bold text-amber-300">Issue Conduct Warning</h2>
                  <select value={warningMember} onChange={(e) => setWarningMember(e.target.value)} className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm">{data.leaderboard.map((member) => <option key={member.id}>{member.name}</option>)}</select>
                  <input value={warningCategory} onChange={(e) => setWarningCategory(e.target.value)} aria-label="Warning category" placeholder="Category" className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm" />
                  <input required value={warningReason} onChange={(e) => setWarningReason(e.target.value)} aria-label="Warning reason" placeholder="Reason" className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3 text-sm" />
                  <Button type="submit" variant="danger" size="sm">Issue Warning</Button>
                </form>

                <div className="space-y-3"><h2 className="text-lg font-bold">Offer Letter Requests</h2>
                  {data.offerLetterRequests.map((request) => <div key={request.id} className="glass-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"><div><b>{request.memberName}</b> · {request.email} · <span className="capitalize">{request.status}</span></div>{request.status === 'pending' && <div className="flex gap-2"><Button size="sm" variant="primary" onClick={() => runAction('resolve_offer_letter', { id: request.id, status: 'approved' }, 'Request approved')}>Approve</Button><Button size="sm" variant="danger" onClick={() => runAction('resolve_offer_letter', { id: request.id, status: 'rejected' }, 'Request rejected')}>Reject</Button></div>}</div>)}
                </div>

                <div className="space-y-3"><h2 className="text-lg font-bold">Registered Users ({adminPortal.users.length})</h2><div className="overflow-x-auto"><table className="w-full text-sm text-left"><thead><tr><th className="p-2">Name</th><th className="p-2">Email</th><th className="p-2">Role</th><th className="p-2">Streak</th></tr></thead><tbody>{adminPortal.users.map((member) => <tr key={member.id} className="border-t border-[var(--border-glass)]"><td className="p-2">{member.name}</td><td className="p-2">{member.email}</td><td className="p-2">{member.role}</td><td className="p-2">{member.streak}</td></tr>)}</tbody></table></div></div>
                <div className="grid gap-6 md:grid-cols-2"><div className="space-y-2"><h2 className="text-lg font-bold">Quiz Submissions ({adminPortal.quizHistory.length})</h2>{adminPortal.quizHistory.map((quiz) => <div key={quiz.id} className="glass-panel rounded-xl p-3 text-sm">{quiz.quiz_type}: {quiz.score}/{quiz.total} · {quiz.created_at}</div>)}</div><div className="space-y-2"><h2 className="text-lg font-bold">Event Registrations ({adminPortal.eventRegistrations.length})</h2>{adminPortal.eventRegistrations.map((registration) => <div key={registration.id} className="glass-panel rounded-xl p-3 text-sm">{registration.event_title} · {registration.name || registration.email || registration.created_at}</div>)}</div></div>
              </div>
            )}
          </section>
        )
      )}
    </div>
  );
};

export default AdminPage;
