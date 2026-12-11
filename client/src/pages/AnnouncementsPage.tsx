import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Search,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { api } from '@/services/api';
import {
  ANNOUNCEMENTS_FEED,
  EventTemplateCategory,
  LIVE_COMPETITIONS,
  LiveEventItem,
} from '@/data/eventsAnnouncementsData';

const CATEGORY_TABS: { id: EventTemplateCategory; label: string }[] = [
  { id: 'all', label: 'All Opportunities (7)' },
  { id: 'speaking', label: 'Speaking, Hackathons & Startups' },
  { id: 'casing', label: 'Finance & Casing' },
  { id: 'wellness', label: 'Wellness & Community' },
];

/**
 * Page 5.6 — Announcements, Newsletters, Events & Opportunities.
 */
export const AnnouncementsPage: React.FC = () => {
  const [category, setCategory] = useState<EventTemplateCategory>('all');
  const [liveCompetitions, setLiveCompetitions] = useState(LIVE_COMPETITIONS);
  const [query, setQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<LiveEventItem | null>(null);
  const [registeredIds, setRegisteredIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('interactup_registered_events');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regNotice, setRegNotice] = useState('');

  useEffect(() => {
    let active = true;
    api.getPublicData().then(({ data }) => {
      if (!active) return;
      const fallbackById = new Map(LIVE_COMPETITIONS.map((event) => [event.id, event]));
      setLiveCompetitions(data.competitions.map((event) => ({
        ...fallbackById.get(event.id),
        ...event,
        template: event.template,
        deadline: fallbackById.get(event.id)?.deadline || 'Open Registration',
        prizeOrPerks: fallbackById.get(event.id)?.prizeOrPerks || 'See the application page for details.',
      })));
    }).catch(() => { /* retain the bundled events while offline */ });
    return () => { active = false; };
  }, []);

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return liveCompetitions.filter((ev) => {
      const catOk = category === 'all' || ev.template === category;
      const qOk =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.desc.toLowerCase().includes(q) ||
        ev.badge.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query, liveCompetitions]);

  const handleQuickRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent || !regName.trim() || !regEmail.trim()) return;
    const next = Array.from(new Set([...registeredIds, selectedEvent.id]));
    setRegisteredIds(next);
    try {
      window.localStorage.setItem('interactup_registered_events', JSON.stringify(next));
    } catch {
      // ignore
    }
    try {
      await api.registerEvent({
        eventId: selectedEvent.id,
        eventTitle: selectedEvent.title,
        name: regName.trim(),
        email: regEmail.trim(),
      });
    } catch {
      // gracefully preserve local registration if backend offline
    }
    setRegNotice(`Registration saved for ${selectedEvent.title}! You can also complete official portal registration below.`);
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-16">
      {/* Events & Opportunities */}
      <section className="space-y-8">
        <SectionHeader
          eyebrow="Events Center & Opportunities"
          tone="cyan"
          title="Live Competitions, Hackathons & Workshops"
          subtitle="Explore active national challenges, financial modeling mentorships, impromptu speaking rounds, and wellness mixers."
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  category === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-cyan-300/50'
                    : 'glass-panel text-[var(--text-secondary)] hover:border-cyan-400/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events or deadlines..."
              aria-label="Search events"
              className="w-full min-h-[44px] rounded-xl glass-panel pl-10 pr-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((ev) => {
            const isRegistered = registeredIds.includes(ev.id);
            return (
              <TiltCard3D key={ev.id} className="flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone="cyan" pulse>
                      {ev.badge}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                      <Calendar className="w-3.5 h-3.5" /> {ev.deadline}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {ev.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-4">
                    {ev.desc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[var(--border-glass)] space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                    <Trophy className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{ev.prizeOrPerks}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={isRegistered ? 'glass' : 'primary'}
                      size="sm"
                      className="flex-1 min-h-[42px]"
                      onClick={() => {
                        setRegNotice('');
                        setSelectedEvent(ev);
                      }}
                    >
                      {isRegistered ? 'Registered ✓' : 'Details & Register'}
                    </Button>
                    <a href={ev.link} target="_blank" rel="noreferrer">
                      <Button
                        variant="outline"
                        size="sm"
                        className="min-h-[42px]"
                        aria-label="Open external application link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </section>

      {/* Announcements & Newsletters */}
      <section className="space-y-8">
        <SectionHeader
          eyebrow="Live Hub Console"
          tone="violet"
          title="Announcements & Newsletters"
          subtitle="Stay updated with open coaching slots, city chapter meetups, and ecosystem milestones."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ANNOUNCEMENTS_FEED.map((item) => (
            <TiltCard3D key={item.id} className="flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={item.tone}>{item.tag}</Badge>
                  <span className="text-xs text-[var(--text-muted)]">{item.date}</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
              </div>
              {item.ctaUrl && item.ctaLabel && (
                <div className="pt-5 mt-4 border-t border-[var(--border-glass)]">
                  <a href={item.ctaUrl} target="_blank" rel="noreferrer">
                    <Button
                      variant="glass"
                      size="sm"
                      className="w-full min-h-[44px]"
                      leftIcon={<Bell className="w-4 h-4 text-cyan-400" />}
                      rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
                    >
                      {item.ctaLabel}
                    </Button>
                  </a>
                </div>
              )}
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* Event Details & Registration Modal */}
      <Modal
        open={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title}
        subtitle={
          selectedEvent ? `${selectedEvent.badge} • ${selectedEvent.deadline}` : undefined
        }
      >
        {selectedEvent && (
          <div className="space-y-5">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {selectedEvent.desc}
            </p>
            <div className="rounded-xl p-3.5 bg-amber-500/10 border border-amber-400/25 text-xs font-semibold text-amber-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{selectedEvent.prizeOrPerks}</span>
            </div>

            <form onSubmit={handleQuickRegister} className="space-y-3 pt-2 border-t border-[var(--border-glass)]">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Quick Campus Registration
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
                />
              </div>

              {regNotice && (
                <div className="rounded-xl p-3 bg-emerald-500/15 border border-emerald-400/35 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{regNotice}</span>
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-2 pt-1">
                <Button type="submit" variant="primary" size="sm" className="min-h-[44px]">
                  Save Campus Registration
                </Button>
                <a href={selectedEvent.link} target="_blank" rel="noreferrer">
                  <Button
                    type="button"
                    variant="cyan"
                    size="sm"
                    className="min-h-[44px]"
                    rightIcon={<ExternalLink className="w-4 h-4" />}
                  >
                    Official Application Link
                  </Button>
                </a>
              </div>
            </form>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AnnouncementsPage;
