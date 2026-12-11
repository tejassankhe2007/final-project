import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

/** Futuristic shimmer skeleton for async campus modules and dashboards. */
export const LoadingState: React.FC<{ label?: string }> = ({
  label = 'Synchronizing 3D campus telemetry...',
}) => (
  <div className="glass-panel rounded-2xl p-8 flex flex-col items-center justify-center gap-4 text-center">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 rounded-full border-2 border-cyan-400/20" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 animate-spin" />
      <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-violet-400 animate-spin" />
    </div>
    <p className="text-sm font-medium text-[var(--text-secondary)]">{label}</p>
  </div>
);

/** Clean error recovery state for failed API or WebGL sections. */
export const ErrorState: React.FC<{
  title?: string;
  message: string;
  onRetry?: () => void;
}> = ({ title = 'Connection Interrupted', message, onRetry }) => (
  <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
    <div className="flex items-start gap-3">
      <div className="p-2.5 rounded-xl bg-rose-500/15 text-rose-400">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <div>
        <h4 className="font-bold text-[var(--text-primary)]">{title}</h4>
        <p className="text-sm text-[var(--text-muted)] mt-0.5">{message}</p>
      </div>
    </div>
    {onRetry && (
      <Button variant="outline" size="sm" onClick={onRetry} leftIcon={<RefreshCw className="w-4 h-4" />}>
        Retry
      </Button>
    )}
  </div>
);
