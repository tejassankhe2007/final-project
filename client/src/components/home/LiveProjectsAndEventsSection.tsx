import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import {
  CAMPUS_BENEFIT_SLIDES,
  DEFAULT_EVENTS,
  LIVE_PROJECT_TRACKS,
} from '@/data/homepageData';
import { api, CompetitionEntry } from '@/services/api';

/**
 * Houses Live Events Carousel, Pan-India Live Projects Arena,
 * and Official College Chapter Collaboration Slider.
 */
export const LiveProjectsAndEventsSection: React.FC = () => {
  const [selectedTrackKey, setSelectedTrackKey] = useState(LIVE_PROJECT_TRACKS[0].key);
  const [eventsModalOpen, setEventsModalOpen] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [benefitIdx, setBenefitIdx] = useState(0);
  const [liveEvents, setLiveEvents] = useState(DEFAULT_EVENTS);

  useEffect(() => {
    let active = true;
    api.getPublicData().then(({ data }) => {
      if (!active) return;
      setLiveEvents(data.competitions.map((event: CompetitionEntry) => ({
        ...event,
        category: event.template,
        deadline: 'Open Registration',
      })));
    }).catch(() => { /* retain bundled events if the API is unavailable */ });
    return () => { active = false; };
  }, []);

  const activeTrack =
    LIVE_PROJECT_TRACKS.find((t) => t.key === selectedTrackKey) ?? LIVE_PROJECT_TRACKS[0];
  const activeBenefit = CAMPUS_BENEFIT_SLIDES[benefitIdx];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 space-y-24">
      {/* 1. Live Events & Competitions */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Don't Just Watch — Jump In"
            tone="cyan"
            title="Active Competitions & Live Workshops"
            subtitle="Join weekly impromptu speaking battles, Connect Circle mixers, and collaborative casing sprints."
          />
          <Button
            variant="glass"
            size="sm"
            onClick={() => setEventsModalOpen(true)}
            leftIcon={<Calendar className="w-4 h-4 text-cyan-400" />}
          >
            View All Events
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {liveEvents.slice(0, 3).map((ev) => (
            <TiltCard3D key={ev.id} className="flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="emerald" pulse>
                    {ev.badge}
                  </Badge>
                  <span className="text-xs text-[var(--text-muted)]">{ev.deadline}</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{ev.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{ev.desc}</p>
              </div>
              <div className="pt-5 mt-4 border-t border-[var(--border-glass)] flex items-center justify-between">
                <span className="text-xs font-semibold text-cyan-400">{ev.category}</span>
                <a href={ev.link} target="_blank" rel="noreferrer">
                  <Button variant="primary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                    Register
                  </Button>
                </a>
              </div>
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* 2. Hands-On Live Projects Arena */}
      <section className="space-y-8">
        <SectionHeader
          eyebrow="Projects Arena"
          tone="gold"
          title="Hands-On Live Projects Beyond Textbooks"
          subtitle="Select any track below to inspect InteractUp's Pan-India field execution, corporate audits, and youth research programs."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {LIVE_PROJECT_TRACKS.map((track) => {
              const active = track.key === selectedTrackKey;
              return (
                <button
                  key={track.key}
                  type="button"
                  onClick={() => setSelectedTrackKey(track.key)}
                  className={`text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-gradient-to-r from-blue-600/25 via-indigo-600/25 to-cyan-500/20 border-cyan-400/60 text-[var(--text-primary)] shadow-glow-blue'
                      : 'glass-panel text-[var(--text-secondary)] hover:border-blue-400/40'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold">{track.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{track.cohort}</div>
                  </div>
                  <Briefcase className="w-4 h-4 text-cyan-400 shrink-0" />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 glass-panel-strong rounded-3xl p-7 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="gold">{activeTrack.status}</Badge>
                <Badge tone="cyan">{activeTrack.cohort}</Badge>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                {activeTrack.title}
              </h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {activeTrack.desc}
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--border-glass)] flex flex-wrap gap-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setPartnerModalOpen(true)}
                leftIcon={<Building2 className="w-4 h-4" />}
              >
                Brand &amp; Audit Partnerships
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. College & University Partnerships */}
      <section className="glass-panel rounded-3xl p-7 sm:p-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Badge tone="emerald">College &amp; University Partnerships</Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
              Launch an Official InteractUp College Chapter
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Partner with our National Committees to bring verified campus visibility,
              student-support R&amp;D, live industry projects, curated internships, and
              international delegation pathways directly to your campus.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                variant="cyan"
                size="md"
                onClick={() => setPartnerModalOpen(true)}
                leftIcon={<GraduationCap className="w-4 h-4" />}
              >
                Open a College Collab
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 glass-panel-strong rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <Badge tone="blue">{activeBenefit.badge}</Badge>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {benefitIdx + 1} / {CAMPUS_BENEFIT_SLIDES.length}
              </span>
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">{activeBenefit.title}</h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {activeBenefit.desc}
            </p>
            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-1.5">
                {CAMPUS_BENEFIT_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Benefit ${i + 1}`}
                    onClick={() => setBenefitIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === benefitIdx ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-600'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="glass"
                  size="sm"
                  aria-label="Previous benefit"
                  onClick={() =>
                    setBenefitIdx(
                      (prev) => (prev - 1 + CAMPUS_BENEFIT_SLIDES.length) % CAMPUS_BENEFIT_SLIDES.length
                    )
                  }
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="glass"
                  size="sm"
                  aria-label="Next benefit"
                  onClick={() => setBenefitIdx((prev) => (prev + 1) % CAMPUS_BENEFIT_SLIDES.length)}
                >
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <Modal
        open={eventsModalOpen}
        onClose={() => setEventsModalOpen(false)}
        title="All InteractUp Live Events & Challenges"
        subtitle="Open community cohorts and weekly speaking battles."
      >
        <div className="space-y-3">
          {liveEvents.map((ev) => (
            <div
              key={ev.id}
              className="p-4 rounded-xl glass-panel flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="font-bold text-[var(--text-primary)]">{ev.title}</div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">
                  {ev.badge} • {ev.deadline}
                </div>
              </div>
              <a href={ev.link} target="_blank" rel="noreferrer">
                <Button variant="primary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                  Join
                </Button>
              </a>
            </div>
          ))}
        </div>
      </Modal>

      <Modal
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        title="Campus & Corporate Partnership Inquiry"
        subtitle="Connect directly with the InteractUp Partnerships Desk."
      >
        <div className="space-y-4 text-sm text-[var(--text-secondary)]">
          <p>
            Launch an official InteractUp College Chapter or commission a Pan-India Mystery/Stock
            Audit, Youth Research Sprint, or Managed Case Competition.
          </p>
          <div className="flex flex-wrap gap-3 justify-end">
            <a href="https://wa.me/918383848516" target="_blank" rel="noreferrer">
              <Button variant="cyan" size="sm" rightIcon={<ExternalLink className="w-4 h-4" />}>
                Connect via Official WhatsApp
              </Button>
            </a>
            <Button variant="glass" size="sm" onClick={() => setPartnerModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
