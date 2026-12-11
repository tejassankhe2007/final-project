import React, { useState } from 'react';
import { ChevronDown, ExternalLink, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { HOME_FAQS, PORTAL_FORMS } from '@/data/homepageData';

/**
 * Preserves the Public Speaking Guide FAQ and the Centralized Application
 * Portal linking directly to InteractUp's official community forms.
 */
export const FaqAndPortalSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 space-y-24">
      {/* Public Speaking FAQ */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Public Speaking Guide & FAQ"
            tone="blue"
            title="Learn & Practice Public Speaking Globally"
            subtitle="Everything you need to start conquering stage fear, building fluency, and speaking confidently on any global stage."
          />
          <Link to="/booth">
            <Button variant="cyan" size="sm" leftIcon={<Mic className="w-4 h-4" />}>
              Try 30s Speak Booth
            </Button>
          </Link>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question} className="glass-panel rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[var(--text-primary)]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-glass)] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Centralized Application Portal */}
      <section id="portal" className="space-y-8">
        <SectionHeader
          eyebrow="Centralized Application Portal"
          tone="emerald"
          title="Direct Access to Official InteractUp Cohorts"
          subtitle="Apply directly to Connect Circles, Certified Fluency Coaching, Mind Nutrients, Blueprint Syndicate, Theatre Collective, and Professionals Chapters."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTAL_FORMS.map((form) => (
            <a
              key={form.name}
              href={form.url}
              target="_blank"
              rel="noreferrer"
              className="block group"
            >
              <TiltCard3D className="h-full flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Badge tone="cyan">{form.tag}</Badge>
                    <ExternalLink className="w-4 h-4 text-[var(--text-muted)] group-hover:text-cyan-300 transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-cyan-300 transition-colors">
                    {form.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {form.desc}
                  </p>
                </div>
                <div className="pt-4 text-xs font-bold text-blue-400">Open Official Portal →</div>
              </TiltCard3D>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
