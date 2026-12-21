import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  X,
} from 'lucide-react';

const PRIMARY_NAV_LINKS = [
  { id: 'jobs', label: 'Jobs' },
  { id: 'internships', label: 'Internships' },
  { id: 'companies', label: 'Companies' },
];

const RESOURCES_LINKS = [
  { id: 'career-tools', label: 'Career Tools (7 Modules)' },
  { id: 'about', label: 'About THIRANX' },
  { id: 'contact', label: 'Contact Support' },
];

export default function Navbar({
  currentPage,
  onNavigate,
  session,
  onLogout,
  onQuickSearch,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)]/60 bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <div className="flex items-center gap-8 lg:gap-10">
            {/* Thiran X Logo */}
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="btn-press flex items-center gap-2.5 text-left"
            >
              <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="thiranx-mark" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1677FF" />
                    <stop offset="52%" stopColor="#812BFF" />
                    <stop offset="100%" stopColor="#E02BFF" />
                  </linearGradient>
                </defs>
                <path
                  d="M5 7 L13 7 L18 14.5 L23 7 L31 7 L21.5 18 L31 29 L23 29 L18 21.5 L13 29 L5 29 L14.5 18 Z"
                  fill="url(#thiranx-mark)"
                />
              </svg>
              <span className="font-display text-lg font-extrabold tracking-[0.14em] text-white sm:text-xl">
                THIRANX
              </span>
            </button>

            {/* Desktop Public Navigation Links */}
            <nav className="hidden items-center gap-2 lg:flex" aria-label="Public navigation">
              {PRIMARY_NAV_LINKS.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      onNavigate(link.id);
                      setResourcesOpen(false);
                    }}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors xl:text-[13px] ${
                      isActive
                        ? 'bg-[#812BFF]/20 font-semibold text-white ring-1 ring-inset ring-[#812BFF]/50'
                        : 'text-[#B9B8D5] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}

              {/* Resources Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setResourcesOpen((prev) => !prev)}
                  onBlur={() => setTimeout(() => setResourcesOpen(false), 160)}
                  className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors xl:text-[13px] ${
                    RESOURCES_LINKS.some((r) => r.id === currentPage)
                      ? 'bg-[#812BFF]/20 font-semibold text-white ring-1 ring-inset ring-[#812BFF]/50'
                      : 'text-[#B9B8D5] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  Resources <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {resourcesOpen && (
                  <div className="glass-panel absolute top-full left-0 z-50 mt-2 w-56 rounded-2xl p-2 shadow-2xl">
                    {RESOURCES_LINKS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onMouseDown={() => {
                          onNavigate(item.id);
                          setResourcesOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-[#B9B8D5] transition-colors hover:bg-[#812BFF]/20 hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-3 w-3 opacity-70" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right Actions: Search, For Employers, Sign in, Create Profile */}
          <div className="flex items-center gap-3">
            {currentPage !== 'home' && (
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Quick search opportunities"
                title="Search Jobs & Internships"
                className={`btn-press flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  searchOpen
                    ? 'border-[var(--accent)] bg-[var(--accent-soft-bg)] text-[var(--accent-text)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
                }`}
              >
                {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
              </button>
            )}

            {session ? (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={goDashboard}
                  className="btn-accent btn-press inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span className="capitalize">{session.role} Portal</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Logout"
                  className="btn-press inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-secondary)] hover:border-red-400 hover:text-red-400"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-4 sm:flex">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-xs font-medium text-[#B9B8D5] transition-colors hover:text-white xl:text-[13px]"
                >
                  For Employers
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-xs font-medium text-[#B9B8D5] transition-colors hover:text-white xl:text-[13px]"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('signup')}
                  className="btn-accent btn-press inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E02BFF]/55 px-5 text-xs font-semibold text-white shadow-[0_0_20px_-4px_rgba(129,43,255,0.65)] xl:text-[13px]"
                >
                  Create Profile <ArrowRight className="h-3.5 w-3.5" />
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
              {[...PRIMARY_NAV_LINKS, ...RESOURCES_LINKS].map((link) => (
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
