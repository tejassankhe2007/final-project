import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

/**
 * Phase 7 — Glassmorphic 3D Login Portal supporting Student/Member and Admin sessions.
 */
export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const u = await login(email, password);
      navigate(u.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-3.5 sm:px-6 py-12 sm:py-16">
      <div className="glass-panel-strong rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <Badge tone="cyan" pulse>
              InteractUp Portal Access
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
            Welcome Back
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Sign in to access your Student Dashboard, Career Vault, or Admin Console.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="text-xs font-bold text-[var(--text-secondary)]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@interactup.in"
                className="w-full min-h-[46px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] pl-10 pr-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-password" className="text-xs font-bold text-[var(--text-secondary)]">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full min-h-[46px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] pl-10 pr-11 text-sm text-[var(--text-primary)] focus:outline-none focus:border-cyan-400"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--text-muted)] hover:text-cyan-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl p-3 bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200">
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            className="w-full min-h-[48px]"
            leftIcon={<LogIn className="w-4 h-4" />}
          >
            Sign In to Campus
          </Button>
        </form>

        {import.meta.env.DEV && (
          <div className="rounded-2xl p-3.5 bg-blue-500/10 border border-blue-400/25 text-xs text-[var(--text-secondary)] space-y-1">
            <div className="font-bold text-cyan-300">Local Seeded Test Accounts</div>
            <div>Member: <code>megha@interactup.in</code> / <code>Member#2026</code></div>
            <div>Admin: <code>admin@interactup.in</code> / <code>InteractUpAdmin#2026</code></div>
          </div>
        )}

        <p className="text-center text-xs text-[var(--text-muted)]">
          New to InteractUp?{' '}
          <Link to="/signup" className="font-bold text-cyan-300 hover:underline">
            Create a Member Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
