import React, { useState } from 'react';
import { ArrowRight, Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ErrorState, LoadingState } from '@/components/ui/StateFeedback';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { DIGITAL_CAMPUS_ZONES } from '@/data/campusNav';

const PALETTE_SWATCHES = [
  { name: 'Void Navy', hex: '#040713', role: 'Primary Deep Canvas' },
  { name: 'Obsidian Slate', hex: '#080d22', role: 'Elevated Ambient Base' },
  { name: 'Electric Blue', hex: '#3b82f6', role: 'Primary Action & Network' },
  { name: 'Quantum Violet', hex: '#7c3aed', role: 'Leadership & Innovation' },
  { name: 'Neon Cyan', hex: '#06b6d4', role: 'Interactive Telemetry' },
  { name: 'Achievement Gold', hex: '#f59e0b', role: 'Streaks & Core Committee' },
];

/**
 * Phase 3 Design System showcase verifying tokens, typography, glassmorphism,
 * 3D tilt cards, buttons, modals, navigation, and WebGL particle backdrop.
 */
export const DesignSystemShowcase: React.FC<{ phaseNote?: string }> = ({ phaseNote }) => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 space-y-16">
      {/* Header Preview */}
      <section className="glass-panel rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        <div className="max-w-3xl space-y-5">
          <Badge tone="cyan" pulse>
            {phaseNote || 'Phase 3 — InteractUp 3D Design System'}
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-black leading-tight text-[var(--text-primary)]">
            Connect. Collaborate.{' '}
            <span className="text-gradient-campus">Create Your Future.</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Global visual foundation for the InteractUp 3D Digital Campus: adaptive dark/light
            glassmorphism, Montserrat &amp; Inter typography, interactive 3D tilt cards, and a
            mouse-responsive WebGL constellation backdrop.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Primary CTA
            </Button>
            <Button variant="cyan" size="lg" leftIcon={<Zap className="w-4 h-4" />}>
              Neon Cyan Action
            </Button>
            <Button variant="glass" size="lg" onClick={() => setModalOpen(true)}>
              Inspect Glass Modal
            </Button>
            <Button variant="outline" size="lg">
              Secondary Outline
            </Button>
          </div>
        </div>
      </section>

      {/* Color Palette */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="Color Tokens"
          tone="violet"
          title="Futuristic Campus Palette"
          subtitle="Deep navy and obsidian surfaces paired with electric blue, violet, cyan, and achievement gold highlights."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {PALETTE_SWATCHES.map((swatch) => (
            <TiltCard3D key={swatch.name} className="p-4">
              <div
                className="h-16 rounded-xl border border-white/15 mb-3 shadow-inner"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="font-heading font-bold text-sm text-[var(--text-primary)]">
                {swatch.name}
              </div>
              <div className="text-xs font-mono text-cyan-400">{swatch.hex}</div>
              <div className="text-[11px] text-[var(--text-muted)] mt-1">{swatch.role}</div>
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* Interactive 3D Tilt Cards (Campus Zones Preview) */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow="3D Interactive Cards"
          tone="blue"
          title="7 Digital Campus Zones Preview"
          subtitle="Move your cursor over any card to preview perspective depth tilt and dynamic specular lighting."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DIGITAL_CAMPUS_ZONES.slice(0, 6).map((zone) => (
            <TiltCard3D key={zone.id} glowColor={`${zone.color}38`}>
              <div className="flex items-center justify-between mb-4">
                <span
                  className="inline-flex w-10 h-10 rounded-xl items-center justify-center border border-white/15"
                  style={{ backgroundColor: `${zone.color}22`, color: zone.color }}
                >
                  <Layers className="w-5 h-5" />
                </span>
                <Badge tone="neutral">{zone.route}</Badge>
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">{zone.name}</h3>
              <p className="text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                {zone.subtitle}
              </p>
            </TiltCard3D>
          ))}
        </div>
      </section>

      {/* Typography & Feedback States */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" /> Typography Scale
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text-primary)]">
            Montserrat Display Heading
          </h2>
          <h3 className="text-xl font-bold text-[var(--text-secondary)]">
            Structured Subheading for Modules &amp; Initiatives
          </h3>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            Inter body typography optimized for high readability across student dashboards,
            speaker transcripts, peer reviews, and admin telemetry tables.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Badge tone="blue">Community</Badge>
            <Badge tone="cyan" pulse>
              Live Booth
            </Badge>
            <Badge tone="violet">Leadership</Badge>
            <Badge tone="gold">Streak Level 5</Badge>
            <Badge tone="emerald">Verified Member</Badge>
          </div>
        </div>

        <div className="space-y-4">
          <LoadingState label="3D Campus Asset & Telemetry Loader" />
          <ErrorState
            title="Graceful Error Recovery Component"
            message="Consistent error presentation for network, auth, or WebGL fallback states."
            onRetry={() => {}}
          />
        </div>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="InteractUp Glassmorphic Modal"
        subtitle="Accessible overlay used for Member Portal previews, Lightbox, and Event Registrations."
      >
        <div className="space-y-4 text-sm text-[var(--text-secondary)]">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-500/10 border border-blue-400/25">
            <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
            <span>
              Supports keyboard Escape closing, backdrop blur, and smooth Framer Motion entrance
              transitions.
            </span>
          </div>
          <div className="flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
              Close Preview
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
