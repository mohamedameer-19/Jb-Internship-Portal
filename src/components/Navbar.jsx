import React, { useState } from 'react';
import {
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';

const PUBLIC_NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'jobs', label: 'Jobs' },
  { id: 'internships', label: 'Internships' },
  { id: 'companies', label: 'Companies' },
  { id: 'career-tools', label: 'Career Tools' },
  { id: 'about', label: 'About Us' },
];

export default function Navbar({
  currentPage,
  onNavigate,
  session,
  onLogout,
  onQuickSearch,
  theme,
  onToggleTheme,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    onQuickSearch(quickQuery.trim());
    setSearchOpen(false);
  };

  const goDashboard = () => {
    if (!session) {
      onNavigate('login');
      return;
    }
    onNavigate(`${session.role}-portal`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* WINORA Logo */}
          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className="btn-press flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                <span className="text-[var(--text-main)]">WIN</span>
                <span className="text-[var(--accent-text)]">ORA</span>
              </span>
            </div>
          </button>

          {/* Desktop Public Navigation Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Public navigation">
            {PUBLIC_NAV_LINKS.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors xl:text-sm ${
                    isActive
                      ? 'bg-[var(--bg-card)] text-[var(--accent-text)] ring-1 ring-[var(--border-color)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)]/60 hover:text-[var(--text-main)]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Search Icon, Theme, Login / Sign Up or Dashboard */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Quick search opportunities"
              title="Search Jobs & Internships"
              className={`btn-press flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                searchOpen
                  ? 'border-[var(--accent)] bg-[var(--accent-soft-bg)] text-[var(--accent-text)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
              }`}
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              title={isDark ? 'Switch to Light Beige Theme' : 'Switch to Graphite Dark Theme'}
              className="btn-press hidden h-9 items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] sm:inline-flex"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              )}
            </button>

            {session ? (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={goDashboard}
                  className="btn-accent btn-press inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span className="capitalize">{session.role} Portal</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Logout"
                  className="btn-press inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-secondary)] hover:border-red-400 hover:text-red-400"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className={`btn-press rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    currentPage === 'login'
                      ? 'border-[var(--accent)] text-[var(--accent-text)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="btn-accent btn-press rounded-xl px-4 py-2 text-xs font-bold"
                >
                  Sign Up
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Expandable Quick Search Bar */}
        {searchOpen && (
          <form
            onSubmit={handleQuickSubmit}
            className="flex items-center gap-2 border-t border-[var(--border-color)] py-3"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                autoFocus
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search roles, skills, companies, or cities..."
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-main)] placeholder-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="btn-accent btn-press inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold"
            >
              Search <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="space-y-3 border-t border-[var(--border-color)] py-4 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {PUBLIC_NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-xl px-3 py-2 text-left text-xs font-semibold ${
                    currentPage === link.id
                      ? 'bg-[var(--accent)] font-bold text-[var(--accent-ink)]'
                      : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-color)] pt-3">
              {session ? (
                <>
                  <button
                    type="button"
                    onClick={goDashboard}
                    className="btn-accent flex-1 rounded-xl py-2 text-xs font-bold capitalize"
                  >
                    {session.role} Portal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-main)]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('login');
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] py-2 text-xs font-semibold text-[var(--text-main)]"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('signup');
                      setMobileMenuOpen(false);
                    }}
                    className="btn-accent flex-1 rounded-xl py-2 text-xs font-bold"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
