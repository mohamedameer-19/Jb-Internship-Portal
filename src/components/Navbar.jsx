import React from 'react';
import {
  Briefcase,
  Building2,
  Compass,
  FileCheck2,
  GraduationCap,
  Home,
  MapPin,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  Users,
} from 'lucide-react';

const ROLES = [
  { id: 'student', label: 'Student', icon: GraduationCap },
  { id: 'recruiter', label: 'Recruiter', icon: Briefcase },
  { id: 'admin', label: 'Admin', icon: ShieldAlert },
];

const ROLE_TABS = {
  student: [
    { id: 'home', label: 'Overview', icon: Home },
    { id: 'explore', label: 'Explore Jobs', icon: Compass },
    { id: 'internships', label: 'Internships', icon: GraduationCap },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'local', label: 'Local Finder', icon: MapPin },
    { id: 'tracker', label: 'Tracker', icon: FileCheck2 },
    { id: 'profile', label: 'Skill Gap Lab', icon: Sparkles },
  ],
  recruiter: [
    { id: 'pipeline', label: 'Applicant Pipeline', icon: Users },
    { id: 'post', label: 'Post Opportunity', icon: Briefcase },
  ],
  admin: [
    { id: 'verifications', label: 'Company Verifications', icon: UserCheck },
    { id: 'moderation', label: 'Expiry & Moderation', icon: ShieldAlert },
  ],
};

export default function Navbar({
  activeRole,
  onRoleChange,
  activeTab,
  onTabChange,
  pendingAdminCount,
  studentAppCount,
  theme,
  onToggleTheme,
}) {
  const tabs = ROLE_TABS[activeRole] || [];
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--bg-header)] backdrop-blur-md">
      {/* Row 1: Brand Wordmark + Theme Toggle & Role Switcher */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Left: WINORA Logo */}
          <button
            type="button"
            onClick={() => {
              onRoleChange('student');
              onTabChange('home');
            }}
            className="btn-press flex items-center gap-2.5 text-left"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <span className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
              <span className="text-[var(--text-main)]">WIN</span>
              <span className="text-[var(--accent-text)]">ORA</span>
            </span>
            <span className="hidden rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase sm:inline-block">
              Career Marketplace
            </span>
          </button>

          {/* Right: Theme Switch + Role Switcher */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDark ? 'Beige Light' : 'Graphite Dark'} theme`}
              title={isDark ? 'Switch to Beige Light Theme' : 'Switch to Graphite Dark Theme'}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)]"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              )}
              <span className="hidden sm:inline">{isDark ? 'Beige' : 'Graphite'}</span>
            </button>

            <div
              className="flex items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-main)] p-1"
              role="tablist"
              aria-label="Switch Portal Role"
            >
              {ROLES.map((role) => {
                const Icon = role.icon;
                const isActive = activeRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => onRoleChange(role.id)}
                    className={`btn-press flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] font-bold text-[var(--accent-ink)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{role.label}</span>
                    {role.id === 'admin' && pendingAdminCount > 0 && (
                      <span
                        className={`font-mono-num flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${
                          isActive
                            ? 'bg-[var(--accent-ink)] text-[var(--accent)]'
                            : 'status-amber'
                        }`}
                      >
                        {pendingAdminCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Dedicated Spacious Workspace Navigation Tabs */}
      <div className="border-t border-[var(--border-color)]/70 bg-[var(--bg-main)]/65">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <nav
            className="flex items-center gap-2 overflow-x-auto py-2"
            aria-label="Workspace navigation tabs"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isCurrent = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`btn-press group relative flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                    isCurrent
                      ? 'border-[var(--accent)] bg-[var(--bg-card)] font-bold text-[var(--text-main)] shadow-[var(--card-hover-shadow)]'
                      : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-color)] hover:bg-[var(--bg-card)]/75 hover:text-[var(--text-main)]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-md transition-colors ${
                      isCurrent
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] group-hover:text-[var(--accent-text)]'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  <span>{tab.label}</span>
                  {tab.id === 'tracker' && studentAppCount > 0 && (
                    <span
                      className={`font-mono-num rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                        isCurrent
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-main)]'
                      }`}
                    >
                      {studentAppCount}
                    </span>
                  )}
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 -bottom-[9px] left-3 h-0.5 rounded-full bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
