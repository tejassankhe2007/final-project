import React, { Suspense, lazy, useMemo, useState } from 'react';
import {
  Building2,
  Calculator,
  CalendarDays,
  ChevronDown,
  ExternalLink,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LoadingState } from '@/components/ui/StateFeedback';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import {
  FEATURED_MONUMENTS,
  INSTITUTIONAL_PILLARS,
  ITINERARY_DAYS,
  MIND_GAMES,
  MORE_DELHI_PLACES,
} from '@/data/immersionData';

const ImmersionStage3D = lazy(() => import('@/components/three/ImmersionStage3D'));

const STARTING_RATE = 3000;

/**
 * Page 5.2 — University Immersion Program | New Delhi.
 * Preserves institutional pedagogy, 10 Mind Games explorer, Delhi landmarks,
 * flexible 2–7+ day itinerary, and interactive Cohort Budget Estimator.
 */
export const ImmersionPage: React.FC = () => {
  const [gameCat, setGameCat] = useState<'all' | 'strategy' | 'leadership' | 'technical'>('all');
  const [selectedGameTitle, setSelectedGameTitle] = useState(MIND_GAMES[0].title);
  const [showMoreDelhi, setShowMoreDelhi] = useState(false);
  const [dayKey, setDayKey] = useState(ITINERARY_DAYS[0].key);
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(2);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [institutionName, setInstitutionName] = useState('');
  const [department, setDepartment] = useState('Management / Engineering');

  const filteredGames = useMemo(
    () => (gameCat === 'all' ? MIND_GAMES : MIND_GAMES.filter((g) => g.cat === gameCat)),
    [gameCat]
  );

  const activeGame =
    filteredGames.find((g) => g.title === selectedGameTitle) ?? filteredGames[0];
  const activeDay = ITINERARY_DAYS.find((d) => d.key === dayKey) ?? ITINERARY_DAYS[0];

  const perStudentEstimate = STARTING_RATE * days;
  const totalCohortEstimate = perStudentEstimate * students;

  const whatsappProposalUrl = useMemo(() => {
    const msg = `Hello InteractUp Team, we would like a University Immersion Program (New Delhi) proposal for ${
      institutionName || 'our institution'
    } (${department}), approx. ${students} students for ${days} days (Est. ₹${totalCohortEstimate.toLocaleString(
      'en-IN'
    )}).`;
    return `https://wa.me/918383848516?text=${encodeURIComponent(msg)}`;
  }, [institutionName, department, students, days, totalCohortEstimate]);

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-16">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 min-w-0 space-y-5">
          <div className="flex flex-wrap gap-2">
            <Badge tone="gold" pulse>
              University Immersion Program • New Delhi
            </Badge>
            <Badge tone="blue">Deans, IQAC &amp; Placement Cells</Badge>
          </div>
          <h1 className="text-[1.85rem] sm:text-5xl font-black leading-tight text-[var(--text-primary)]">
            Where academic theory meets{' '}
            <span className="text-gradient-campus">real-world execution.</span>
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Multi-day institutional immersion cohorts blending high-accountability stages, The
            Real Delhi Market Challenge, curated Mind Games, corporate/NCR exposure, and guided
            heritage reflection.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto min-h-[46px]"
              onClick={() => setProposalOpen(true)}
              leftIcon={<Building2 className="w-4 h-4" />}
            >
              Request University Proposal
            </Button>
            <a href="#budget-estimator" className="w-full sm:w-auto">
              <Button
                variant="glass"
                size="lg"
                className="w-full sm:w-auto min-h-[46px]"
                leftIcon={<Calculator className="w-4 h-4 text-amber-300" />}
              >
                Cohort Budget Estimator
              </Button>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <Suspense fallback={<LoadingState label="Loading New Delhi Immersion Core..." />}>
            <ImmersionStage3D />
          </Suspense>
        </div>
      </section>

      {/* Institutional Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {INSTITUTIONAL_PILLARS.map((pillar) => (
          <TiltCard3D key={pillar.title} className="h-full space-y-2.5">
            <Badge tone="gold">{pillar.badge}</Badge>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">{pillar.title}</h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{pillar.desc}</p>
          </TiltCard3D>
        ))}
      </section>

      {/* Curated Mind Games & Applied Arenas */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="Applied Arenas"
          tone="violet"
          title="Curated Mind Games & Simulations"
          subtitle="Filter by discipline focus and click any simulation to inspect competency goals."
        />

        <div className="flex flex-wrap gap-2">
          {(['all', 'strategy', 'leadership', 'technical'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setGameCat(cat)}
              className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold capitalize border transition-all ${
                gameCat === cat
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-cyan-300/50'
                  : 'glass-panel text-[var(--text-secondary)] hover:border-cyan-400/40'
              }`}
            >
              {cat === 'all' ? 'All Arenas (10)' : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 space-y-2">
            {filteredGames.map((game, idx) => {
              const selected = game.title === activeGame.title;
              return (
                <button
                  key={game.title}
                  type="button"
                  onClick={() => setSelectedGameTitle(game.title)}
                  className={`w-full min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-3 transition-all ${
                    selected
                      ? 'bg-blue-600/25 border-cyan-400/60 text-[var(--text-primary)]'
                      : 'glass-panel text-[var(--text-secondary)] hover:border-blue-400/40'
                  }`}
                >
                  <span className="font-bold truncate">
                    {String(idx + 1).padStart(2, '0')}. {game.title}
                  </span>
                  <span className="text-[11px] text-amber-300 shrink-0 hidden xs:inline">
                    {game.focus}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 glass-panel-strong rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="cyan">{activeGame.focus}</Badge>
                <Badge tone="neutral">Fit: {activeGame.fit}</Badge>
              </div>
              <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                {activeGame.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeGame.desc}
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border-glass)] text-xs text-[var(--text-muted)]">
              Calibrated to your department&apos;s academic goals before the cohort arrives in New Delhi.
            </div>
          </div>
        </div>
      </section>

      {/* Delhi Sightseeing & Iconic Landmarks */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="City Exposure"
          tone="cyan"
          title="Delhi Sightseeing & Iconic Landmarks"
          subtitle="Cultural, civic, and commercial circuits integrated into the experiential itinerary."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED_MONUMENTS.map((m) => (
            <TiltCard3D key={m.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge tone="gold">{m.tag}</Badge>
                <MapPin className="w-4 h-4 text-amber-300" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{m.name}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{m.desc}</p>
            </TiltCard3D>
          ))}
        </div>

        <div className="pt-1">
          <Button
            variant="glass"
            size="sm"
            className="min-h-[44px]"
            onClick={() => setShowMoreDelhi((v) => !v)}
            rightIcon={
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showMoreDelhi ? 'rotate-180' : ''}`}
              />
            }
          >
            {showMoreDelhi ? 'Show Fewer Destinations' : 'See More Destinations (+7)'}
          </Button>
        </div>

        {showMoreDelhi && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MORE_DELHI_PLACES.map((p) => (
              <div key={p.name} className="glass-panel rounded-2xl p-4 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  {p.tag}
                </span>
                <h4 className="font-bold text-sm text-[var(--text-primary)]">{p.name}</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Flexible & Extendable Programme Structure */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="Itinerary Architecture"
          tone="blue"
          title="Flexible & Extendable Programme Structure"
          subtitle="Start with our signature 2-day core or extend up to 7 days with industry visits and technical sprints."
        />

        <div className="flex flex-wrap gap-2">
          {ITINERARY_DAYS.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => setDayKey(d.key)}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                dayKey === d.key
                  ? 'bg-blue-600 text-white border-cyan-300/60 shadow-glow-blue'
                  : 'glass-panel text-[var(--text-secondary)] hover:border-cyan-400/40'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="glass-panel-strong rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <CalendarDays className="w-4 h-4" /> Cohort Schedule
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            {activeDay.title}
          </h3>
          <ul className="space-y-2.5">
            {activeDay.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
              >
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Cohort Budget Estimator */}
      <section
        id="budget-estimator"
        className="glass-panel-strong rounded-3xl p-6 sm:p-10 space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <Badge tone="gold">All-Inclusive Starting From ₹3,000 / Student / Day</Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-3">
              Cohort Budget Estimator
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Estimate your university cohort budget across cohort sizes (15–200) and duration (2–7 days).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-semibold">
                <label htmlFor="immersion-students">Cohort Size</label>
                <span className="text-cyan-300">{students} students</span>
              </div>
              <input
                id="immersion-students"
                type="range"
                min={15}
                max={200}
                step={5}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-semibold">
                <label htmlFor="immersion-days">Programme Duration</label>
                <span className="text-amber-300">{days} days</span>
              </div>
              <input
                id="immersion-days"
                type="range"
                min={2}
                max={7}
                step={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-muted)]">Estimated Per Student</span>
              <span className="font-bold text-lg text-[var(--text-primary)]">
                ₹{perStudentEstimate.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-glass)] pt-3">
              <span className="text-sm text-[var(--text-muted)]">Estimated Cohort Total</span>
              <span className="font-heading font-black text-2xl text-cyan-300">
                ₹{totalCohortEstimate.toLocaleString('en-IN')}
              </span>
            </div>
            <Button
              variant="primary"
              size="md"
              className="w-full min-h-[44px]"
              onClick={() => setProposalOpen(true)}
            >
              Request Institutional Proposal
            </Button>
          </div>
        </div>
      </section>

      <Modal
        open={proposalOpen}
        onClose={() => setProposalOpen(false)}
        title="Request University Immersion Proposal"
        subtitle="Generate a pre-filled WhatsApp inquiry with your cohort estimate."
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="prop-inst" className="text-xs font-bold text-[var(--text-secondary)]">
              University / Institution Name
            </label>
            <input
              id="prop-inst"
              type="text"
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              placeholder="e.g., Delhi University / Amity / Symbiosis"
              className="w-full min-h-[44px] rounded-xl bg-slate-950/70 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="prop-dept" className="text-xs font-bold text-[var(--text-secondary)]">
              Academic Stream / Department
            </label>
            <input
              id="prop-dept"
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-slate-950/70 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div className="rounded-xl p-3.5 bg-blue-500/10 border border-blue-400/25 text-xs text-[var(--text-secondary)]">
            Cohort: <strong>{students} students</strong> • <strong>{days} days</strong> • Est.{' '}
            <strong>₹{totalCohortEstimate.toLocaleString('en-IN')}</strong>
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="glass" size="sm" onClick={() => setProposalOpen(false)}>
              Cancel
            </Button>
            <a href={whatsappProposalUrl} target="_blank" rel="noreferrer">
              <Button variant="cyan" size="sm" rightIcon={<ExternalLink className="w-4 h-4" />}>
                Send via Official WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ImmersionPage;
