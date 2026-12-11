import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, LogIn, Sparkles, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LoadingState } from '@/components/ui/StateFeedback';
import { CAMPUS_ROUTES, CampusZone, DIGITAL_CAMPUS_ZONES } from '@/data/campusNav';
import { HOLOGRAM_SLIDES } from '@/data/homepageData';

const CampusHero3D = lazy(() => import('@/components/three/CampusHero3D'));

/**
 * Full-screen immersive 3D Hero featuring the interactive Digital Campus globe,
 * floating telemetry cards, hologram prompt switcher, and primary auth/explore CTAs.
 */
export const HeroCampusSection: React.FC = () => {
  const [activeZone, setActiveZone] = useState<CampusZone>(DIGITAL_CAMPUS_ZONES[0]);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HOLOGRAM_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HOLOGRAM_SLIDES[slideIdx];
  const activeRouteMeta = CAMPUS_ROUTES.find((r) => r.path === activeZone.route);

  return (
    <section className="relative mx-auto max-w-7xl px-3.5 sm:px-6 pt-6 sm:pt-12 pb-12 sm:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left: Brand Mission, Headline, CTAs & Floating Telemetry */}
        <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="cyan" pulse>
              InteractUp • 3D Digital Campus
            </Badge>
            <Badge tone="gold">6,000+ Global Speakers</Badge>
          </div>

          <h1 className="text-[1.85rem] sm:text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight text-[var(--text-primary)]">
            Connect. Collaborate.{' '}
            <span className="text-gradient-campus">Create Your Future.</span>
          </h1>

          <p className="text-sm sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            Explore opportunities, develop leadership skills, build meaningful connections, and grow
            with a community of ambitious learners—100% free global public speaking, debate, and
            live-project ecosystem.
          </p>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto min-h-[46px]"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Get Started
              </Button>
            </Link>
            <a href="#digital-campus-zones" className="w-full sm:w-auto">
              <Button
                variant="cyan"
                size="lg"
                className="w-full sm:w-auto min-h-[46px]"
                leftIcon={<Compass className="w-4 h-4" />}
              >
                Explore Community
              </Button>
            </a>
            <div className="grid grid-cols-2 sm:flex gap-2.5 w-full sm:w-auto">
              <Link to="/login" className="w-full sm:w-auto">
                <Button
                  variant="glass"
                  size="md"
                  className="w-full min-h-[44px]"
                  leftIcon={<LogIn className="w-4 h-4" />}
                >
                  Login
                </Button>
              </Link>
              <Link to="/signup" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="md"
                  className="w-full min-h-[44px]"
                  leftIcon={<UserPlus className="w-4 h-4" />}
                >
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>

          {/* Floating Hologram Prompt Card */}
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-l-cyan-400 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400">
                <Sparkles className="w-3.5 h-3.5" /> Live Hologram Pulse • {currentSlide.tag}
              </span>
              <div className="flex gap-1.5">
                {HOLOGRAM_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === slideIdx ? 'w-6 bg-cyan-400' : 'w-2 bg-slate-600 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="text-lg font-bold text-[var(--text-primary)]">{currentSlide.question}</div>
            <p className="text-sm text-[var(--text-muted)]">{currentSlide.sub}</p>
            <div className="pt-1">
              <Link
                to={currentSlide.targetRoute}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-cyan-200"
              >
                Enter {currentSlide.tag} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D Campus Globe + Active Zone Floating Card */}
        <div className="lg:col-span-6 min-w-0 space-y-4">
          <Suspense fallback={<LoadingState label="Initializing 3D Digital Campus..." />}>
            <CampusHero3D activeZoneId={activeZone.id} onSelectZone={setActiveZone} />
          </Suspense>

          <div className="glass-panel-strong rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: activeZone.color }}
                />
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Selected Campus Sector
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                {activeZone.name}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                {activeZone.subtitle}
              </p>
            </div>
            <Link to={activeZone.route} className="shrink-0">
              <Button variant="glass" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Open {activeRouteMeta?.label || 'Zone'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
