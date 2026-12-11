import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Layers } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { INITIATIVES_LIST, InitiativeItem } from '@/data/homepageData';

const FILTERS = [
  { id: 'all', label: 'All Initiatives (13)' },
  { id: 'speaking', label: 'Speaking & Stage' },
  { id: 'career', label: 'Career & Live Projects' },
  { id: 'leadership', label: 'Leadership & Startups' },
  { id: 'wellness', label: 'Wellness & Social' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

/**
 * Redesigned 13 InteractUp Initiatives grid with category filters, 3D tilt
 * cards, realistic lighting, and interactive detail modals.
 */
export const InitiativesSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterId>('all');
  const [selected, setSelected] = useState<InitiativeItem | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return INITIATIVES_LIST;
    return INITIATIVES_LIST.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="initiatives" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 space-y-8">
      <SectionHeader
        eyebrow="Everything Under One Roof"
        tone="violet"
        title="13 Real InteractUp Initiatives & Programs"
        subtitle="Hover over any initiative card to experience 3D depth, then open Learn More for eligibility, structure, and direct registration links."
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                active
                  ? 'bg-gradient-to-r from-blue-600/80 to-violet-600/80 text-white border-cyan-300/50 shadow-glow-blue'
                  : 'glass-panel text-[var(--text-secondary)] hover:border-cyan-400/40'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* 3D Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item) => (
          <TiltCard3D
            key={item.id}
            glowColor={`${item.accent}35`}
            className="flex flex-col justify-between h-full"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-white/10"
                  style={{ backgroundColor: `${item.accent}20`, color: item.accent }}
                >
                  <Layers className="w-3.5 h-3.5" /> {item.tag}
                </span>
                <Badge tone="neutral">{item.cost}</Badge>
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">{item.name}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
            </div>

            <div className="pt-5 mt-5 border-t border-[var(--border-glass)] flex items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-muted)]">{item.duration}</span>
              <Button
                variant="glass"
                size="sm"
                onClick={() => setSelected(item)}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Learn More
              </Button>
            </div>
          </TiltCard3D>
        ))}
      </div>

      {/* Initiative Detail Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name}
        subtitle={selected ? `${selected.tag} • ${selected.cost} • ${selected.duration}` : undefined}
      >
        {selected && (
          <div className="space-y-5">
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {selected.details}
            </p>
            <div className="rounded-xl p-4 bg-blue-500/10 border border-blue-400/25">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
                Key Benefits
              </div>
              <p className="text-sm text-[var(--text-primary)]">{selected.benefits}</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-end">
              {selected.internalRoute && (
                <Link to={selected.internalRoute} onClick={() => setSelected(null)}>
                  <Button variant="cyan" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Open Interactive Module
                  </Button>
                </Link>
              )}
              {selected.applyUrl && (
                <a href={selected.applyUrl} target="_blank" rel="noreferrer">
                  <Button variant="primary" size="sm" rightIcon={<ExternalLink className="w-4 h-4" />}>
                    Apply / Join Official Link
                  </Button>
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
