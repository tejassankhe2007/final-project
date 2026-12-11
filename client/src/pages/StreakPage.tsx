import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Flame,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';

interface LadderLevel {
  name: string;
  badge: string;
  color: string;
  tier: 'bronze' | 'silver' | 'gold';
}

const LADDER_LEVELS: LadderLevel[] = [
  { name: 'Bronze 2', badge: 'Bronze Medal Level 2', color: '#cd7f32', tier: 'bronze' },
  { name: 'Bronze 1', badge: 'Bronze Medal Level 1', color: '#cd7f32', tier: 'bronze' },
  { name: 'Silver 2', badge: 'Silver Medal Level 2', color: '#cbd5e1', tier: 'silver' },
  { name: 'Silver 1', badge: 'Silver Medal Level 1', color: '#cbd5e1', tier: 'silver' },
  { name: 'Gold 2', badge: 'Gold Medal Level 2', color: '#eab308', tier: 'gold' },
  { name: 'Gold 1', badge: 'Gold Medal Level 1 (Max)', color: '#eab308', tier: 'gold' },
];

type MilestoneKey = 'fluency' | 'streak' | 'casing' | 'wellness' | 'startup';

const MILESTONE_OPTIONS: { key: MilestoneKey; label: string }[] = [
  { key: 'fluency', label: 'Impromptu Fluency & Speaking' },
  { key: 'streak', label: 'Certificate Streak Ladder Rank' },
  { key: 'casing', label: 'Collaborative Casing Challenge' },
  { key: 'wellness', label: 'Connect Circle Wellness Milestone' },
  { key: 'startup', label: 'Startup Launchpad Pitch' },
];

const POST_TEMPLATES: Record<MilestoneKey, (win: string) => string> = {
  fluency: (win) =>
    `🚀 UNLOCKED: Impromptu Speaking Milestone at InteractUp!\n\nI used to feel stage anxiety when handed a microphone. Today, I made a breakthrough:\n\n👉 "${win}"\n\nWeekly small-group fluency coaching batches with Mrs. Shweta Shukla are transforming my speaking confidence—only 4 peers per batch for personal attention, 100% free across every academic stream.\n\nConsistent upskilling starts here. Upwards! 📈\n\n#InteractUp #PublicSpeaking #StageFear #Confidence #GenZBuilders`,
  streak: (win) =>
    `🎖️ SECURED: Streak Rewards Ladder Milestone verified!\n\nConsistency beats talent. I just locked in a verified certificate rank on the InteractUp Streak Rewards ladder:\n\n👉 "${win}"\n\nProgress saves via reclaim protection on match losses, removing fear of reset and encouraging steady practice.\n\nIf you want an ego-free, supportive circle to practice soft skills and problem-solving, let's connect! 🤝\n\n#SoftSkills #CareerGrowth #Discipline #Networking #InteractUp`,
  casing: (win) =>
    `📊 CASE STUDY CHALLENGE: Solved!\n\nToday, I collaborated with student builders to solve a real casing challenge inside InteractUp:\n\n👉 "${win}"\n\nNo transactional networking—just mutual upskilling, operations casework, and interdisciplinary problem-solving across engineering, medical, law, management, and creative streams. 💡\n\n#Casing #Leadership #Collaboration #GenZ #InteractUp`,
  wellness: (win) =>
    `🤍 STRANGERS BECOME FAMILY: Unlocking Mental Wellness Circles\n\nWe talk constantly about CVs and career growth, but emotional support is the ultimate soft skill. Today inside Connect Circle:\n\n👉 "${win}"\n\nCurated groups of 10–12 peers sharing university bottlenecks, career anxieties, and milestones in a safe, judgment-free circle. 🤍\n\n#MentalHealth #SupportCircles #Wellness #StudentLife #InteractUp`,
  startup: (win) =>
    `💡 PITCH INITIATED: Startup Chapter Check-Ins\n\nWe tested, iterated, and pitched our early-stage startup framework to fellow builders inside InteractUp Startup Launchpad:\n\n👉 "${win}"\n\nFrom strategy check sheets to co-founder matchmaking inside Blueprint Syndicate. 🚀\n\n#StartupIndia #Founders #BlueprintSyndicate #InteractUp`,
};

interface FeedLog {
  id: number;
  type: 'win' | 'loss' | 'reset';
  text: string;
}

/**
 * Page 5.4 — Certificate Streak Arena Simulator & LinkedIn Post Formatter.
 */
export const StreakPage: React.FC = () => {
  const { user } = useAuth();
  const [levelIdx, setLevelIdx] = useState(-1);
  const [streak, setStreak] = useState(0);
  const [needsReclaim, setNeedsReclaim] = useState(false);
  const [feed, setFeed] = useState<FeedLog[]>([
    {
      id: 1,
      type: 'reset',
      text: 'Arena initialized at Newcomer. Simulate wins to climb from Bronze 2 to Gold 1!',
    },
  ]);

  const [milestone, setMilestone] = useState<MilestoneKey>('fluency');
  const [winInput, setWinInput] = useState(
    'Delivered a 30-second impromptu speech with zero fillers and 135 WPM!'
  );
  const [copied, setCopied] = useState(false);
  const skipNextStreakSave = useRef(false);

  useEffect(() => {
    if (!user) return;
    skipNextStreakSave.current = true;
    setStreak(user.streak);
    setLevelIdx(user.streak > 0 ? Math.min(user.streak - 1, LADDER_LEVELS.length - 1) : -1);
  }, [user?.id]);

  useEffect(() => {
    if (!user) return;
    if (skipNextStreakSave.current) {
      skipNextStreakSave.current = false;
      return;
    }
    api.memberAction({ action: 'update_streak', streak }).catch(() => {});
  }, [streak, user?.id]);

  const pushLog = (type: FeedLog['type'], text: string) => {
    setFeed((prev) => [{ id: Date.now() + Math.random(), type, text }, ...prev].slice(0, 12));
  };

  const handleWin = () => {
    if (needsReclaim && levelIdx >= 0) {
      setNeedsReclaim(false);
      setStreak(1);
      pushLog(
        'win',
        `Rank reclaimed! Defended ${LADDER_LEVELS[levelIdx].name}. Streak restored to 1.`
      );
      return;
    }
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    if (levelIdx < LADDER_LEVELS.length - 1) {
      const nextIdx = levelIdx + 1;
      setLevelIdx(nextIdx);
      pushLog(
        'win',
        `Win streak continues (${nextStreak})! Promoted to ${LADDER_LEVELS[nextIdx].name}.`
      );
    } else {
      pushLog(
        'win',
        `Peak tier defended at Gold 1 (Max)! Total streak: ${nextStreak}.`
      );
    }
  };

  const handleLoss = () => {
    setStreak(0);
    if (levelIdx < 0) {
      pushLog('loss', 'Match lost at Newcomer. Keep practicing to unlock Bronze 2!');
      return;
    }
    if (!needsReclaim) {
      setNeedsReclaim(true);
      pushLog(
        'loss',
        `Rank Shield activated at ${LADDER_LEVELS[levelIdx].name}! Win your next round to reclaim your tier.`
      );
    } else {
      const dropped = Math.max(-1, levelIdx - 1);
      setLevelIdx(dropped);
      setNeedsReclaim(false);
      pushLog(
        'loss',
        dropped >= 0
          ? `Second consecutive loss — stepped down to ${LADDER_LEVELS[dropped].name}.`
          : 'Second consecutive loss — returned to Newcomer.'
      );
    }
  };

  const handleReset = () => {
    setLevelIdx(-1);
    setStreak(0);
    setNeedsReclaim(false);
    setFeed([{ id: Date.now(), type: 'reset', text: 'Simulator reset to Newcomer.' }]);
  };

  const currentRankName = levelIdx >= 0 ? LADDER_LEVELS[levelIdx].name : 'Newcomer';
  const generatedPost = useMemo(() => {
    const cleanWin = winInput.trim() || 'Completed my weekly InteractUp challenge!';
    return POST_TEMPLATES[milestone](cleanWin);
  }, [milestone, winInput]);

  const copyPost = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-14">
      <SectionHeader
        eyebrow="Competition Arena • Certificate Streaks"
        tone="gold"
        title="Certificate Streak System & LinkedIn Formatter"
        subtitle="Test InteractUp's forgiving rank-shield progression ladder from Bronze 2 to Gold 1, then turn your verified milestone into a LinkedIn announcement."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Streak Ladder Simulator */}
        <section className="lg:col-span-6 min-w-0 glass-panel-strong rounded-3xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Current Tier
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
                {currentRankName}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Badge tone="gold" pulse>
                <Flame className="w-3.5 h-3.5" /> Streak: {streak}
              </Badge>
              {needsReclaim && (
                <Badge tone="rose" pulse>
                  <ShieldAlert className="w-3.5 h-3.5" /> Reclaim Shield
                </Badge>
              )}
            </div>
          </div>

          {/* 6-Level Visual Ladder */}
          <div className="space-y-2">
            {[...LADDER_LEVELS].reverse().map((lvl) => {
              const actualIdx = LADDER_LEVELS.findIndex((x) => x.name === lvl.name);
              const isCurrent = actualIdx === levelIdx;
              const isUnlocked = actualIdx <= levelIdx;
              return (
                <div
                  key={lvl.name}
                  className={`rounded-2xl px-4 py-3 border flex items-center justify-between gap-3 transition-all ${
                    isCurrent
                      ? 'bg-amber-500/20 border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                      : isUnlocked
                      ? 'bg-emerald-500/10 border-emerald-400/35'
                      : 'glass-panel opacity-75'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0"
                      style={{ backgroundColor: lvl.color }}
                    />
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[var(--text-primary)] truncate">
                        {lvl.name}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">
                        {lvl.badge}
                      </div>
                    </div>
                  </div>
                  {isCurrent ? (
                    <Badge tone="gold">Active</Badge>
                  ) : isUnlocked ? (
                    <Badge tone="emerald">Unlocked</Badge>
                  ) : (
                    <Badge tone="neutral">Locked</Badge>
                  )}
                </div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5">
            <Button
              variant="primary"
              size="md"
              className="min-h-[44px]"
              onClick={handleWin}
              leftIcon={<TrendingUp className="w-4 h-4" />}
            >
              Simulate Win
            </Button>
            <Button
              variant="danger"
              size="md"
              className="min-h-[44px]"
              onClick={handleLoss}
              leftIcon={<ShieldAlert className="w-4 h-4" />}
            >
              Simulate Loss
            </Button>
            <Button
              variant="glass"
              size="md"
              className="min-h-[44px]"
              onClick={handleReset}
              leftIcon={<RotateCcw className="w-4 h-4" />}
            >
              Reset
            </Button>
          </div>

          {/* Activity Log */}
          <div className="rounded-2xl p-4 bg-slate-950/60 border border-[var(--border-glass)] space-y-2 max-h-48 overflow-y-auto">
            <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
              Arena Telemetry Log
            </div>
            {feed.map((entry) => (
              <div key={entry.id} className="text-xs text-[var(--text-secondary)] leading-relaxed">
                <span
                  className={`font-bold mr-1.5 ${
                    entry.type === 'win'
                      ? 'text-emerald-400'
                      : entry.type === 'loss'
                      ? 'text-rose-400'
                      : 'text-cyan-400'
                  }`}
                >
                  [{entry.type.toUpperCase()}]
                </span>
                {entry.text}
              </div>
            ))}
          </div>
        </section>

        {/* Right: LinkedIn Post Formatter */}
        <section className="lg:col-span-6 min-w-0 space-y-5">
          <TiltCard3D className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
              <Award className="w-4 h-4" /> Gamified LinkedIn Post Formatter
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="streak-milestone"
                className="block text-xs font-bold text-[var(--text-secondary)]"
              >
                Select Milestone Category
              </label>
              <select
                id="streak-milestone"
                value={milestone}
                onChange={(e) => setMilestone(e.target.value as MilestoneKey)}
                className="w-full min-h-[44px] rounded-xl bg-slate-950/80 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
              >
                {MILESTONE_OPTIONS.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="streak-win-input"
                className="block text-xs font-bold text-[var(--text-secondary)]"
              >
                Describe Your Recent Win
              </label>
              <textarea
                id="streak-win-input"
                rows={3}
                value={winInput}
                onChange={(e) => setWinInput(e.target.value)}
                className="w-full rounded-xl bg-slate-950/80 border border-[var(--border-glass)] p-3.5 text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="rounded-2xl p-4 sm:p-5 bg-slate-950/70 border border-cyan-400/25 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
                  <Sparkles className="w-3.5 h-3.5" /> Live LinkedIn Preview
                </span>
                <Button
                  variant={copied ? 'cyan' : 'primary'}
                  size="sm"
                  className="min-h-[40px]"
                  onClick={copyPost}
                  leftIcon={copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                >
                  {copied ? 'Copied!' : 'Copy Post'}
                </Button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {generatedPost}
              </pre>
            </div>
          </TiltCard3D>
        </section>
      </div>
    </div>
  );
};

export default StreakPage;
