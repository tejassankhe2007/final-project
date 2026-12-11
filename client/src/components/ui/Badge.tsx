import React from 'react';

export type BadgeTone = 'blue' | 'cyan' | 'violet' | 'gold' | 'emerald' | 'rose' | 'neutral';

export interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  pulse?: boolean;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, string> = {
  blue: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
  cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  violet: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  gold: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  rose: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
  neutral: 'bg-slate-500/15 text-[var(--text-secondary)] border-[var(--border-glass)]',
};

const DOT_MAP: Record<BadgeTone, string> = {
  blue: 'bg-blue-400',
  cyan: 'bg-cyan-400',
  violet: 'bg-violet-400',
  gold: 'bg-amber-400',
  emerald: 'bg-emerald-400',
  rose: 'bg-rose-400',
  neutral: 'bg-slate-400',
};

/** Pill badge for campus zones, live statuses, tenures, and initiative tags. */
export const Badge: React.FC<BadgeProps> = ({
  children,
  tone = 'blue',
  pulse = false,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md ${TONE_MAP[tone]} ${className}`}
  >
    {pulse && (
      <span className="relative flex h-2 w-2">
        <span
          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${DOT_MAP[tone]}`}
        />
        <span className={`relative inline-flex rounded-full h-2 w-2 ${DOT_MAP[tone]}`} />
      </span>
    )}
    {children}
  </span>
);
