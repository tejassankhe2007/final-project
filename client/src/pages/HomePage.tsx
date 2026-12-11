import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { IMPACT_STATS } from '@/data/homepageData';
import { HeroCampusSection } from '@/components/home/HeroCampusSection';
import { CampusZonesSection } from '@/components/home/CampusZonesSection';
import { InitiativesSection } from '@/components/home/InitiativesSection';
import { LiveProjectsAndEventsSection } from '@/components/home/LiveProjectsAndEventsSection';
import { FaqAndPortalSection } from '@/components/home/FaqAndPortalSection';

/**
 * Complete Phase 4 3D Digital Campus Homepage preserving all InteractUp
 * initiatives, stats, live project tracks, events, FAQ, and portal links.
 */
export const HomePage: React.FC = () => (
  <div className="pb-10">
    <HeroCampusSection />

    {/* Impact Statistics Ribbon */}
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="glass-panel rounded-2xl p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4"
      >
        {IMPACT_STATS.map((stat) => (
          <div key={stat.label} className="text-center space-y-1.5">
            <Badge tone={stat.tone}>{stat.value}</Badge>
            <div className="text-[11px] font-medium text-[var(--text-muted)]">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </section>

    <CampusZonesSection />
    <InitiativesSection />
    <LiveProjectsAndEventsSection />
    <FaqAndPortalSection />
  </div>
);

export default HomePage;
