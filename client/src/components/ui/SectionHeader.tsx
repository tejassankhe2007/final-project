import React from 'react';
import { Badge, BadgeTone } from './Badge';

export interface SectionHeaderProps {
  eyebrow?: string;
  tone?: BadgeTone;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

/** Consistent futuristic section header across campus views. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  tone = 'cyan',
  title,
  subtitle,
  align = 'left',
}) => {
  const centered = align === 'center';
  return (
    <div className={`space-y-3 ${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      {eyebrow && (
        <div className={centered ? 'flex justify-center' : ''}>
          <Badge tone={tone} pulse>
            {eyebrow}
          </Badge>
        </div>
      )}
      <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
