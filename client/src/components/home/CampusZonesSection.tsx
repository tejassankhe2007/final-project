import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { Badge } from '@/components/ui/Badge';
import { DIGITAL_CAMPUS_ZONES } from '@/data/campusNav';

/**
 * Interactive 7-Zone Digital Campus Directory allowing users to explore
 * each ecosystem wing visually without navigation confusion.
 */
export const CampusZonesSection: React.FC = () => (
  <section id="digital-campus-zones" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 space-y-10">
    <SectionHeader
      eyebrow="3D Digital Campus"
      tone="blue"
      title="Explore All 7 Wings of the InteractUp Ecosystem"
      subtitle="Every campus zone pairs real peer interactions with structured growth modules—navigate effortlessly between speaking booths, live audits, leadership governance, and startup syndicates."
    />

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {DIGITAL_CAMPUS_ZONES.map((zone, index) => (
        <Link key={zone.id} to={zone.route} className="block group">
          <TiltCard3D glowColor={`${zone.color}38`} className="h-full flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 font-heading font-black text-sm"
                  style={{ backgroundColor: `${zone.color}24`, color: zone.color }}
                >
                  0{index + 1}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-cyan-300 transition-colors">
                {zone.name}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{zone.subtitle}</p>
            </div>

            <div className="pt-5 mt-4 border-t border-[var(--border-glass)] flex items-center justify-between">
              <Badge tone="neutral">{zone.route}</Badge>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400">
                <Compass className="w-3.5 h-3.5" /> Enter
              </span>
            </div>
          </TiltCard3D>
        </Link>
      ))}
    </div>
  </section>
);
