import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Globe2, MessageCircle, Sparkles } from 'lucide-react';
import { CAMPUS_ROUTES } from '@/data/campusNav';

/** Futuristic campus footer preserving official InteractUp channels and links. */
export const Footer: React.FC = () => (
  <footer className="mt-20 border-t border-[var(--border-glass)] bg-slate-950/40 backdrop-blur-xl">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span className="font-heading font-extrabold text-lg text-[var(--text-primary)]">
            Interact<span className="text-gradient-campus">Up</span>
          </span>
        </div>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          Free global public speaking, debate, and leadership digital campus empowering 6,000+
          learners and young professionals worldwide.
        </p>
        <div className="flex items-center gap-3 pt-1">
          <a
            href="https://www.linkedin.com/company/interactup/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg glass-panel hover:border-cyan-400/50"
          >
            LinkedIn <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://www.instagram.com/interactup/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg glass-panel hover:border-cyan-400/50"
          >
            Instagram <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg glass-panel hover:border-emerald-400/50"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp
          </a>
        </div>
      </div>

      <div>
        <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)] mb-3">
          Campus Destinations
        </h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {CAMPUS_ROUTES.slice(0, 8).map((r) => (
            <Link
              key={r.id}
              to={r.path}
              className="text-[var(--text-muted)] hover:text-cyan-300 transition-colors"
            >
              {r.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[var(--text-primary)]">
          Portals & Access
        </h4>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/dashboard" className="text-[var(--text-muted)] hover:text-cyan-300">
            Member Dashboard & Vault
          </Link>
          <Link to="/committee-benefits" className="text-[var(--text-muted)] hover:text-cyan-300">
            Core Committee Benefits
          </Link>
          <Link to="/admin" className="text-[var(--text-muted)] hover:text-cyan-300">
            Master Admin Console
          </Link>
        </div>
        <div className="pt-2 flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Globe2 className="w-4 h-4 text-blue-400" />
          <span>interactup.in — Global Youth & Professional Network</span>
        </div>
      </div>
    </div>
  </footer>
);
