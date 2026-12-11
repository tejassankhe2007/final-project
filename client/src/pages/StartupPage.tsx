import React, { useState } from 'react';
import { ExternalLink, Layers, Rocket, Users, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { api } from '@/services/api';

const LAUNCHPAD_PILLARS = [
  {
    title: 'MVP Testing',
    badge: 'Validation Sprint',
    desc: 'Launch a functional, simple mockup of your business to the community and gather candid Gen-Z user telemetry before scaling.',
  },
  {
    title: 'Co-Founder Matchmaking',
    badge: 'Cross-Disciplinary',
    desc: 'Interconnect with peers across engineering, medicine, law, design, and business who complement your operating qualities.',
  },
  {
    title: 'Venture Pitching',
    badge: 'Funding & Feedback',
    desc: 'Share outlines and pitch decks inside safe weekend showcases, Blueprint Syndicate sessions, and national startup expos.',
  },
];

/**
 * Page 5.8a — Startup Launchpad & Blueprint Syndicate (/startup).
 */
export const StartupPage: React.FC = () => {
  const [pitchOpen, setPitchOpen] = useState(false);
  const [startupName, setStartupName] = useState('');
  const [lookingFor, setLookingFor] = useState('Tech Co-Founder / Product Builder');
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startupName.trim()) return;
    setSaving(true);
    setSubmitError('');
    try {
      await api.submitStartupPitch({ name: startupName.trim(), lookingFor: lookingFor.trim() });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to save your outline.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-12">
      <SectionHeader
        eyebrow="Builders Launchpad • Projects Arena"
        tone="blue"
        title="Startup Launchpad & Blueprint Syndicate"
        subtitle="Turn theories into real execution. Co-create early-stage products, match with complementary co-founders, and track operational checklists."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {LAUNCHPAD_PILLARS.map((p) => (
          <TiltCard3D key={p.title} className="space-y-3 h-full">
            <Badge tone="cyan">{p.badge}</Badge>
            <h3 className="text-xl font-bold text-[var(--text-primary)]">{p.title}</h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
          </TiltCard3D>
        ))}
      </div>

      <section className="glass-panel-strong rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <Badge tone="violet" pulse>
            Zero Transactional Networking
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            Startup Check-In &amp; Co-Founder Matching Portal
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Weekly peer check-in sessions focus on resolving launch roadblocks, shipping MVPs, and
            pairing complementary operators across campuses.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              className="min-h-[46px]"
              onClick={() => {
                setSubmitted(false);
                setPitchOpen(true);
              }}
              leftIcon={<Rocket className="w-4 h-4" />}
            >
              Submit Pitch Outline
            </Button>
            <a href="https://forms.gle/HYiU5XBBmQqhFTzx6" target="_blank" rel="noreferrer">
              <Button
                variant="cyan"
                size="lg"
                className="min-h-[46px]"
                leftIcon={<Layers className="w-4 h-4" />}
                rightIcon={<ExternalLink className="w-4 h-4" />}
              >
                Join Blueprint Syndicate
              </Button>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Users className="w-4 h-4" /> Builder Check-In Checklist
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li>• Define 1 sharp problem &amp; early customer persona</li>
            <li>• Validate willingness-to-use in 48 hours</li>
            <li>• Present 3-slide MVP deck at Sunday Launchpad table</li>
            <li>• Pair with Blueprint Syndicate co-lead for execution</li>
          </ul>
        </div>
      </section>

      <Modal
        open={pitchOpen}
        onClose={() => setPitchOpen(false)}
        title="Co-Founder & Pitch Deck Check-In"
        subtitle="Share your venture outline to connect with compatible InteractUp builders."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="startup-name" className="text-xs font-bold text-[var(--text-secondary)]">
              Startup / Project Name &amp; 1-Line Pitch
            </label>
            <input
              id="startup-name"
              type="text"
              required
              value={startupName}
              onChange={(e) => setStartupName(e.target.value)}
              placeholder="e.g., CampusFlow — AI internship & skill matcher"
              className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="startup-role" className="text-xs font-bold text-[var(--text-secondary)]">
              Operational Skills Needed
            </label>
            <input
              id="startup-role"
              type="text"
              value={lookingFor}
              onChange={(e) => setLookingFor(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] px-3.5 text-sm text-[var(--text-primary)]"
            />
          </div>
          {submitted && (
            <div className="rounded-xl p-3 bg-emerald-500/15 border border-emerald-400/35 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Outline saved! Join the Blueprint Syndicate form to lock your Sunday pitch slot.</span>
            </div>
          )}
          {submitError && <p role="alert" className="text-sm text-rose-300">{submitError}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="submit" variant="primary" size="sm" loading={saving} className="min-h-[44px]">
              Save Outline
            </Button>
            <a href="https://forms.gle/HYiU5XBBmQqhFTzx6" target="_blank" rel="noreferrer">
              <Button type="button" variant="cyan" size="sm" className="min-h-[44px]" rightIcon={<ExternalLink className="w-4 h-4" />}>
                Official Syndicate Form
              </Button>
            </a>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StartupPage;
