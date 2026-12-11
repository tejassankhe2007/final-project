import React, { useEffect, useState } from 'react';
import { Briefcase, ExternalLink, Heart, Mic, Users } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { api, TeamData } from '@/services/api';

const DEFAULT_IMPACT: TeamData['impactContent'] = {
  heroTag: 'Global Impact & Community Showcase',
  heroTitle: 'WHERE NERVOUS TALKERS BECOME NATIONAL LEADERS.',
  heroLead:
    'InteractUp was born with a singular mission: to eradicate stage anxiety, dismantle transactional networking, and build a peer-led sanctuary where students and professionals discover the power of their voice.',
  metrics: [
    { id: 'm1', num: '6,000+', label: 'Active Student Members', sub: 'Across 45+ premier institutions' },
    { id: 'm2', num: '120+', label: 'National Showcases', sub: 'Impromptu & parliamentary formats' },
    { id: 'm3', num: '45+', label: 'Campus Chapters', sub: 'Tier-1 B-schools to regional universities' },
    { id: 'm4', num: '15,000+', label: 'Peer Connections', sub: 'Zero business-card transactional bias' },
    { id: 'm5', num: '98%', label: 'Anxiety Reduction', sub: 'Reported within first 3 speaking cohorts' },
  ],
  pillars: [
    {
      id: 'p1',
      title: 'Fearless Impromptu Expression',
      desc: 'Members practice spontaneous 2-minute table topics with instant, supportive feedback so stage fear vanishes.',
      icon: 'mic',
    },
    {
      id: 'p2',
      title: 'Non-Transactional Fellowship',
      desc: 'First-year undergrads connect as genuine peers with MBA scholars, founders, and working leaders.',
      icon: 'handshake',
    },
    {
      id: 'p3',
      title: 'Placement & Corporate Edge',
      desc: 'Master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling.',
      icon: 'briefcase',
    },
    {
      id: 'p4',
      title: 'Mental Wellness & Sanctuary',
      desc: 'Connect Circles foster emotional safety, real friendships, and community belonging across India and abroad.',
      icon: 'heart',
    },
  ],
  ctaHeading: 'Ready to Experience the Movement?',
  ctaBody:
    'Join 6,000+ ambitious learners across Connect Circles, Speak Booth, Live Projects, and National Core Committees.',
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  mic: Mic,
  handshake: Users,
  briefcase: Briefcase,
  heart: Heart,
};

/**
 * Page 5.8c — InteractUp Impact & Brand Showcase (/impact).
 */
export const ImpactPage: React.FC = () => {
  const [impact, setImpact] = useState<TeamData['impactContent']>(DEFAULT_IMPACT);

  useEffect(() => {
    api
      .getPublicData()
      .then((res) => {
        if (res.data.impactContent?.metrics?.length) {
          setImpact(res.data.impactContent);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-12">
      <SectionHeader
        eyebrow={impact.heroTag}
        tone="emerald"
        title={impact.heroTitle}
        subtitle={impact.heroLead}
      />

      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 gap-4">
        {impact.metrics.map((m) => (
          <TiltCard3D key={m.id} className="text-center space-y-1.5">
            <div className="text-2xl sm:text-3xl font-black text-cyan-300">{m.num}</div>
            <div className="font-bold text-sm text-[var(--text-primary)]">{m.label}</div>
            <div className="text-[11px] text-[var(--text-muted)]">{m.sub}</div>
          </TiltCard3D>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {impact.pillars.map((p) => {
          const Icon = ICON_MAP[p.icon] || Mic;
          return (
            <TiltCard3D key={p.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge tone="emerald">Core Pillar</Badge>
                <Icon className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">{p.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.desc}</p>
            </TiltCard3D>
          );
        })}
      </div>

      <section className="glass-panel-strong rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
            {impact.ctaHeading}
          </h3>
          <p className="text-sm text-[var(--text-muted)] mt-1">{impact.ctaBody}</p>
        </div>
        <a href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" target="_blank" rel="noreferrer">
          <Button variant="cyan" size="lg" className="min-h-[46px]" rightIcon={<ExternalLink className="w-4 h-4" />}>
            Join Community
          </Button>
        </a>
      </section>
    </div>
  );
};

export default ImpactPage;
