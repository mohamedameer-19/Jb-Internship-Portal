import React from 'react';
import { ArrowUpRight, Github, Globe, Linkedin, Twitter } from 'lucide-react';

export default function Footer({ onNavigate, companiesCount, activeRolesCount }) {
  return (
    <footer className="mt-12 border-t border-[var(--border-color)] bg-[#090b1b]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="btn-press flex items-center gap-2.5 text-left"
            >
              <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="thiranx-footer-mark" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="52%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
                <path
                  d="M5 7 L13 7 L18 14.5 L23 7 L31 7 L21.5 18 L31 29 L23 29 L18 21.5 L13 29 L5 29 L14.5 18 Z"
                  fill="url(#thiranx-footer-mark)"
                />
              </svg>
              <div>
                <span className="font-display text-lg font-bold tracking-[0.03em] text-[var(--text-main)]">
                  Thiran <span className="text-gradient-brand">X</span>
                </span>
                <p className="text-[11px] font-semibold text-[var(--accent-text)]">
                  Your Success Starts Here.
                </p>
              </div>
            </button>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
              Verified job and internship portal connecting students, freshers, and companies with transparent stipends, smart eligibility matching, and real-time hiring tracking.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[var(--text-secondary)]">
              <span className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1">
                {companiesCount} Verified Employers
              </span>
              <span className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1">
                {activeRolesCount} Active Roles
              </span>
            </div>
          </div>

          {/* Explore Links */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-main)]">
              Explore
            </h3>
            <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
              {[
                { id: 'home', label: 'Home' },
                { id: 'jobs', label: 'Explore Jobs' },
                { id: 'internships', label: 'Explore Internships' },
                { id: 'companies', label: 'Verified Companies' },
                { id: 'career-tools', label: 'Career Tools' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    {item.label} <ArrowUpRight className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-main)]">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
              {[
                { id: 'about', label: 'About Us' },
                { id: 'contact', label: 'Contact Us' },
                { id: 'privacy', label: 'Privacy Policy' },
                { id: 'terms', label: 'Terms and Conditions' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="transition-colors hover:text-[var(--accent-text)]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals & Social Media */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-main)]">
              Portals &amp; Connect
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="inline-flex h-9 items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                Portal Login
              </button>
              <button
                type="button"
                onClick={() => onNavigate('signup')}
                className="btn-accent inline-flex h-9 items-center rounded-xl px-4 text-xs font-bold"
              >
                Create Account
              </button>
            </div>
            <div className="flex items-center gap-2 pt-2">
              {[
                { label: 'GitHub', href: 'https://github.com/mohamedameer-19/Jb-Internship-Portal', Icon: Github },
                { label: 'LinkedIn', href: 'https://www.linkedin.com', Icon: Linkedin },
                { label: 'X / Twitter', href: 'https://x.com', Icon: Twitter },
                { label: 'Website', href: 'https://thiranx-portal.vercel.app', Icon: Globe },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-color)] pt-6 text-[11px] text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>© 2026 Thiran X — Your Success Starts Here.</p>
          <p>Built with React.js, Tailwind CSS, and Role-Based Portal Architecture.</p>
        </div>
      </div>
    </footer>
  );
}
