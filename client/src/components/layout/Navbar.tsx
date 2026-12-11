import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Compass,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { CAMPUS_ROUTES } from '@/data/campusNav';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/Button';

/**
 * Floating glassmorphism navigation bar preserving all 11 InteractUp
 * campus destinations, theme switcher, and Login / Sign Up / Dashboard actions.
 */
export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const primaryRoutes = CAMPUS_ROUTES.filter((r) => r.primaryNav);
  const secondaryRoutes = CAMPUS_ROUTES.filter((r) => !r.primaryNav);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <nav
        aria-label="Primary Campus Navigation"
        className="mx-auto max-w-7xl rounded-2xl glass-nav px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4"
      >
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 group min-h-[44px]"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 p-[1px] shadow-glow-blue">
            <div className="w-full h-full rounded-[11px] bg-slate-950/90 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-cyan-300 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div className="leading-none">
            <span className="font-heading font-extrabold text-sm sm:text-lg tracking-tight text-[var(--text-primary)]">
              Interact<span className="text-gradient-campus">Up</span>
            </span>
            <span className="hidden xs:block sm:block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              3D Digital Campus
            </span>
          </div>
        </Link>

        {/* Desktop Primary Links */}
        <div className="hidden lg:flex items-center gap-1">
          {primaryRoutes.map((route) => {
            const active = location.pathname === route.path;
            return (
              <NavLink
                key={route.id}
                to={route.path}
                className={`relative px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-cyan-500/20 border border-cyan-400/35"
                  />
                )}
                <span className="relative z-10">{route.label}</span>
              </NavLink>
            );
          })}

          {/* More Campus Zones Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              onBlur={() => setTimeout(() => setMoreOpen(false), 180)}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>Campus Zones</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-72 rounded-2xl glass-panel-strong p-2 space-y-1 z-50"
                >
                  {secondaryRoutes.map((route) => (
                    <Link
                      key={route.id}
                      to={route.path}
                      onClick={() => setMoreOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-blue-500/15 transition-colors"
                    >
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        {route.label}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {route.description}
                      </div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light theme"
            className="p-2.5 rounded-xl border border-[var(--border-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-cyan-400/40 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="cyan" size="sm">
                  Dashboard
                </Button>
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin">
                  <Button variant="violet" size="sm">
                    Admin
                  </Button>
                </Link>
              )}
              <Button variant="glass" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="glass" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[var(--border-glass)] text-[var(--text-secondary)]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Open navigation menu"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[var(--border-glass)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mx-auto max-w-7xl mt-2 rounded-2xl glass-panel-strong p-3 sm:p-4 space-y-3 max-h-[78vh] overflow-y-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {CAMPUS_ROUTES.map((route) => {
                const active = location.pathname === route.path;
                return (
                  <Link
                    key={route.id}
                    to={route.path}
                    onClick={() => setMobileOpen(false)}
                    className={`min-h-[44px] flex items-center px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-blue-500/20 border border-cyan-400/40 text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-white/5'
                    }`}
                  >
                    {route.label}
                  </Link>
                );
              })}
            </div>
            <div className="pt-2 border-t border-[var(--border-glass)] grid grid-cols-2 gap-2">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                    <Button variant="cyan" size="md" className="w-full min-h-[44px]">
                      Dashboard
                    </Button>
                  </Link>
                  <Button
                    variant="glass"
                    size="md"
                    className="w-full min-h-[44px]"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)}>
                    <Button variant="glass" size="md" className="w-full min-h-[44px]">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => setMobileOpen(false)}>
                    <Button variant="primary" size="md" className="w-full min-h-[44px]">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
