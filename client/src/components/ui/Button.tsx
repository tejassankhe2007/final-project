import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant =
  | 'primary'
  | 'cyan'
  | 'violet'
  | 'glass'
  | 'outline'
  | 'ghost'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-glow-blue hover:brightness-110 border border-blue-400/30',
  cyan: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-glow-cyan hover:brightness-110 border border-cyan-300/40',
  violet:
    'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-glow-violet hover:brightness-110 border border-violet-400/30',
  glass:
    'glass-panel text-[var(--text-primary)] hover:bg-[var(--bg-glass-hover)] hover:border-cyan-400/40',
  outline:
    'bg-transparent border border-[var(--border-glass)] text-[var(--text-primary)] hover:border-blue-400/60 hover:bg-blue-500/10',
  ghost:
    'bg-transparent border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5',
  danger:
    'bg-rose-600/90 text-white border border-rose-400/40 hover:bg-rose-500 shadow-[0_0_24px_rgba(244,63,94,0.3)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
};

/** Futuristic InteractUp action button with glow variants and loading state. */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  className = '',
  children,
  ...rest
}) => {
  const isDisabled = disabled || loading;
  return (
    <button
      disabled={isDisabled}
      className={`inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : leftIcon}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  );
};
