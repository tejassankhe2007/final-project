import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, X } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { api, CommitteeMember } from '@/services/api';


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
 * Page 5.7 — National Core Committee Directory with featured member and grid views.
 */
export const CommitteePage: React.FC = () => {
  const [members, setMembers] = useState<CommitteeMember[]>(FALLBACK_COMMITTEE);
  const [tenures, setTenures] = useState<string[]>(['Tenure 2026 - 2027']);
  const [selectedTenure, setSelectedTenure] = useState('Tenure 2026 - 2027');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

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
  const selectedMember = displayedMembers.find((member) => member.id === selectedMemberId);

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
                setSelectedMemberId(null);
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

        <span className="rounded-xl border border-[var(--border-glass)] px-4 py-2 text-xs font-bold text-[var(--text-secondary)]">{displayedMembers.length} committee members</span>
      </div>

      <div className={`grid grid-cols-1 gap-6 ${selectedMemberId ? 'lg:grid-cols-12' : ''}`}>
        <section className={selectedMemberId ? 'lg:col-span-8' : ''} aria-label="Committee roster">
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${selectedMemberId ? 'xl:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {displayedMembers.map((member) => (
              <TiltCard3D key={member.id} onClick={() => setSelectedMemberId(member.id)} className={`space-y-3 ${selectedMemberId === member.id ? 'border-amber-400/70' : ''}`}>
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
        </section>

        {selectedMember && (
            <aside className="lg:col-span-4" aria-live="polite">
              <div className="committee-feature-panel sticky top-24 overflow-hidden rounded-3xl border p-5 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <Badge tone="gold">{selectedMember.desc}</Badge>
                  <button type="button" onClick={() => setSelectedMemberId(null)} aria-label="Close member details" className="rounded-lg border border-[var(--border-glass)] p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-glass-hover)]"><X className="h-4 w-4" /></button>
                </div>
                <div className="mt-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-400/50 bg-gradient-to-br from-amber-300 via-orange-400 to-blue-600 font-heading text-2xl font-black text-slate-950">
                  {selectedMember.name.slice(0, 2).toUpperCase()}
                </div>
                <h2 className="mt-5 text-2xl font-extrabold text-[var(--text-primary)]">{selectedMember.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{selectedMember.trait}</p>
                <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-glass)] pt-4 text-xs text-[var(--text-muted)]">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />{selectedMember.tenure}
                </div>
              </div>
            </aside>
        )}
      </div>
    </div>
  );
};

export default CommitteePage;
