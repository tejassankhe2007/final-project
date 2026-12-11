import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ChevronLeft, ChevronRight, Grid, Orbit, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LoadingState } from '@/components/ui/StateFeedback';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { api, CommitteeMember } from '@/services/api';

const CommitteeOrbit3D = lazy(() => import('@/components/three/CommitteeOrbit3D'));

const FALLBACK_COMMITTEE: CommitteeMember[] = [
  { id: 'comm-megha', name: 'Megha', tenure: 'Tenure 2026 - 2027', trait: 'Energetic | People-oriented | Cultivated mind', desc: 'President' },
  { id: 'comm-nayna', name: 'Nayna', tenure: 'Tenure 2026 - 2027', trait: 'Stoic | Levelheaded optimistic voice | Resolute leader', desc: 'General Secretary' },
  { id: 'comm-kritika', name: 'Kritika', tenure: 'Tenure 2026 - 2027', trait: 'Smart and Responsible', desc: "Founder's Office" },
  { id: 'comm-farahan', name: 'Farahan', tenure: 'Tenure 2026 - 2027', trait: 'Curious Initiator | Vocal Visionary', desc: 'Core Member' },
  { id: 'comm-nishita', name: 'Nishita', tenure: 'Tenure 2026 - 2027', trait: 'Driven Dreamer | Articulate Organizer', desc: 'Core Member' },
  { id: 'comm-indhuja', name: 'Indhuja', tenure: 'Tenure 2026 - 2027', trait: 'Dynamic Explorer | Tech Catalyst', desc: 'Core Member' },
  { id: 'comm-deven', name: 'Deven', tenure: 'Tenure 2026 - 2027', trait: 'Resourceful Strategist | Inspiring Collaborator', desc: 'Core Member' },
  { id: 'comm-sai', name: 'Sai', tenure: 'Tenure 2026 - 2027', trait: 'Meticulous Planner | Operational Anchor', desc: 'Core Member' },
];

/**
 * Page 5.7 — National Core Committee Directory with 3D Orbital Stage + Grid view.
 */
export const CommitteePage: React.FC = () => {
  const [members, setMembers] = useState<CommitteeMember[]>(FALLBACK_COMMITTEE);
  const [tenures, setTenures] = useState<string[]>(['Tenure 2026 - 2027']);
  const [selectedTenure, setSelectedTenure] = useState('Tenure 2026 - 2027');
  const [viewMode, setViewMode] = useState<'orbital' | 'grid'>('orbital');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    api
      .getPublicData()
      .then((res) => {
        if (res.data.committeeMembers.length > 0) {
          setMembers(res.data.committeeMembers);
        }
        if (res.data.tenures.length > 0) {
          setTenures(res.data.tenures);
          setSelectedTenure(res.data.tenures[0]);
        }
      })
      .catch(() => {
        // fallback cleanly if API offline
      });
  }, []);

  const tenureMembers = useMemo(
    () => members.filter((m) => m.tenure === selectedTenure),
    [members, selectedTenure]
  );

  const displayedMembers = tenureMembers.length > 0 ? tenureMembers : members;
  const activeMember = displayedMembers[activeIdx % displayedMembers.length] ?? displayedMembers[0];

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Leadership Zone • Governance"
          tone="gold"
          title="National Core Committee Members"
          subtitle="Meet the student executives leading InteractUp's campus chapters, debates, audits, and global operations."
        />
        <Link to="/committee-benefits">
          <Button variant="cyan" size="md" className="min-h-[44px]" leftIcon={<Award className="w-4 h-4" />}>
            View Executive Benefits
          </Button>
        </Link>
      </div>

      {/* Tenure Tabs & View Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tenures.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setSelectedTenure(t);
                setActiveIdx(0);
              }}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                selectedTenure === t
                  ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                  : 'glass-panel text-[var(--text-secondary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <Button
            variant={viewMode === 'orbital' ? 'primary' : 'glass'}
            size="sm"
            className="min-h-[42px]"
            onClick={() => setViewMode('orbital')}
            leftIcon={<Orbit className="w-4 h-4" />}
          >
            3D Orbital
          </Button>
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'glass'}
            size="sm"
            className="min-h-[42px]"
            onClick={() => setViewMode('grid')}
            leftIcon={<Grid className="w-4 h-4" />}
          >
            Full Roster ({displayedMembers.length})
          </Button>
        </div>
      </div>

      {/* 3D Orbital Stage */}
      {viewMode === 'orbital' && activeMember && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 min-w-0">
            <Suspense fallback={<LoadingState label="Loading 3D Orbital Stage..." />}>
              <CommitteeOrbit3D
                members={displayedMembers}
                activeIndex={activeIdx}
                onSelect={(i) => setActiveIdx(i)}
              />
            </Suspense>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <TiltCard3D glowColor="rgba(245, 158, 11, 0.3)" className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge tone="gold" pulse>
                  {activeMember.desc}
                </Badge>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {(activeIdx % displayedMembers.length) + 1} / {displayedMembers.length}
                </span>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center font-heading font-black text-xl text-slate-950">
                {activeMember.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                  {activeMember.name}
                </h2>
                <p className="text-sm text-amber-300 mt-1">{activeMember.trait}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{activeMember.tenure}</span>
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  variant="glass"
                  size="sm"
                  className="flex-1 min-h-[44px]"
                  onClick={() =>
                    setActiveIdx((i) => (i - 1 + displayedMembers.length) % displayedMembers.length)
                  }
                  leftIcon={<ChevronLeft className="w-4 h-4" />}
                >
                  Prev
                </Button>
                <Button
                  variant="glass"
                  size="sm"
                  className="flex-1 min-h-[44px]"
                  onClick={() => setActiveIdx((i) => (i + 1) % displayedMembers.length)}
                  rightIcon={<ChevronRight className="w-4 h-4" />}
                >
                  Next
                </Button>
              </div>
            </TiltCard3D>
          </div>
        </div>
      )}

      {/* Full Roster Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {displayedMembers.map((member, idx) => (
          <TiltCard3D
            key={member.id}
            onClick={() => {
              setActiveIdx(idx);
              setViewMode('orbital');
            }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400/90 to-blue-500/80 flex items-center justify-center font-heading font-black text-sm text-slate-950">
                {member.name.slice(0, 2).toUpperCase()}
              </div>
              <Badge tone="gold">{member.desc}</Badge>
            </div>
            <h3 className="text-base font-bold text-[var(--text-primary)]">{member.name}</h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{member.trait}</p>
          </TiltCard3D>
        ))}
      </div>
    </div>
  );
};

export default CommitteePage;
