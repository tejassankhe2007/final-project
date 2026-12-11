import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

/**
 * Phase 7 — Glassmorphic 3D Sign Up Panel creating persistent student/member accounts.
 */
export const SignupPage: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await signup(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-3.5 sm:px-6 py-12 sm:py-16">
      <div className="glass-panel-strong rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <Badge tone="emerald" pulse>
              Join 6,000+ Global Builders
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
            Create Your Account
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Unlock your Student Dashboard, Speak Booth history, Leaderboard standing, and Events.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="signup-name" className="text-xs font-bold text-[var(--text-secondary)]">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full min-h-[46px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] pl-10 pr-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-email" className="text-xs font-bold text-[var(--text-secondary)]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full min-h-[46px] rounded-xl bg-slate-950/75 border border-[var(--border-glass)] pl-10 pr-4 text-sm text-[var(--text-primary)] focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-password" className="text-xs font-bold text-[var(--text-secondary)]">
              Password (min 6 characters)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a secure password"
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
            variant="cyan"
            size="lg"
            loading={loading}
            className="w-full min-h-[48px]"
            leftIcon={<UserPlus className="w-4 h-4" />}
          >
            Join InteractUp Campus
          </Button>
        </form>

        <p className="text-center text-xs text-[var(--text-muted)]">
          Already a member?{' '}
          <Link to="/login" className="font-bold text-cyan-300 hover:underline">
            Sign In Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
