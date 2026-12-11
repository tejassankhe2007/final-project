import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, ExternalLink, FileCheck2, Globe2, Landmark, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';

const BENEFITS = [
  {
    tag: 'Onboarding Credential',
    title: 'Official Executive Offer Letter',
    desc: 'Authenticated appointment letter on formal InteractUp corporate stationery certifying your tenure, executive role, and community credentials.',
    foot: 'Issued on formal corporate stationery',
    icon: FileCheck2,
  },
  {
    tag: 'End of Tenure',
    title: 'Certificate of Tenure Completion',
    desc: 'Formal institutional accreditation awarded upon successful conclusion of your official executive tenure with a verifiable credential code.',
    foot: 'Includes verifiable credential code',
    icon: Award,
  },
  {
    tag: "Founder's Office",
    title: 'Letter of Recommendation (LOR)',
    desc: 'Bespoke executive reference letter signed by Founders & Board of Directors for university admissions, venture grants, and leadership roles.',
    foot: 'Signed by Founders & Board',
    icon: Sparkles,
  },
  {
    tag: 'Lifetime Access',
    title: 'InteractUp Executive Alum Guild',
    desc: 'Lifetime VIP access to our closed executive alumni directory, senior corporate mentors, venture syndicates, and private alumni mixers worldwide.',
    foot: 'Post-tenure executive network',
    icon: Globe2,
  },
  {
    tag: '20-Year Sovereign Board Fund',
    title: 'Board Share & 20-Year Endowment',
    desc: 'Receive annual distributions for 20 years post-tenure from the Special Board Fund, calibrated to appreciation points and zero-infraction standing.',
    foot: 'Performance-weighted endowment',
    icon: Landmark,
  },
];

/**
 * Page 5.7b — Executive & Volunteer Privilege Charter (/committee-benefits).
 */
export const CommitteeBenefitsPage: React.FC = () => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/committee">
          <Button variant="glass" size="sm" className="min-h-[44px]" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to National Core Committee
          </Button>
        </Link>
        <Badge tone="gold" pulse>
          Executive &amp; Volunteer Privilege Charter
        </Badge>
      </div>

      <SectionHeader
        eyebrow="Career Vault & Endowment"
        tone="gold"
        title="Benefits of National Core Committee Member"
        subtitle="Official institutional credentials, executive alumni access, and long-term impact endowments awarded to active committee leaders."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BENEFITS.map((b) => {
          const Icon = b.icon;
          return (
            <TiltCard3D key={b.title} className="flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge tone="gold">{b.tag}</Badge>
                  <Icon className="w-5 h-5 text-amber-300" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">{b.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{b.desc}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-[var(--border-glass)] text-xs font-semibold text-cyan-300">
                {b.foot}
              </div>
            </TiltCard3D>
          );
        })}
      </div>

      <div className="glass-panel-strong rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Interested in Volunteering for the Next Tenure?
          </h3>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Connect with our National Core Committee selection desk via official WhatsApp.
          </p>
        </div>
        <Button
          variant="primary"
          size="lg"
          className="min-h-[46px]"
          onClick={() => setConfirmOpen(true)}
        >
          Apply to Volunteer
        </Button>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Core Committee Volunteer Confirmation"
        subtitle="Proceed to the official InteractUp WhatsApp selection desk."
      >
        <div className="space-y-4 text-sm text-[var(--text-secondary)]">
          <p>
            National Core Committee roles carry real operational ownership across competitions,
            chapters, live projects, and community growth.
          </p>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="glass" size="sm" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <a
              href="https://wa.me/918383848516?text=Hello%20InteractUp%20Team!%20I%20would%20like%20to%20apply%20to%20volunteer%20for%20the%20National%20Core%20Committee."
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="cyan" size="sm" rightIcon={<ExternalLink className="w-4 h-4" />}>
                Open Official WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CommitteeBenefitsPage;
