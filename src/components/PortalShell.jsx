import React, { useState } from 'react';
import { Globe, LogOut, Menu, X } from 'lucide-react';

export default function PortalShell({
  portalTitle,
  portalBadge,
  userName,
  userSubtitle,
  navItems,
  activeItem,
  onSelectItem,
  onGoPublicHome,
  onLogout,
  children,
}) {
  const [mobileDrawer, setMobileDrawer] = useState(false);

  const handleNavClick = (id) => {
    if (id === 'logout') {
      onLogout();
      return;
    }
    onSelectItem(id);
    setMobileDrawer(false);
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 lg:flex">
        <div className="space-y-5 overflow-y-auto">
          <div className="flex items-center justify-between px-2 pt-1">
            <button
              type="button"
              onClick={onGoPublicHome}
              className="btn-press flex items-center gap-2.5 text-left"
            >
              <svg viewBox="0 0 36 36" className="h-8 w-8 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="thiranx-portal-mark" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="52%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
                <path
                  d="M5 7 L13 7 L18 14.5 L23 7 L31 7 L21.5 18 L31 29 L23 29 L18 21.5 L13 29 L5 29 L14.5 18 Z"
                  fill="url(#thiranx-portal-mark)"
                />
              </svg>
              <div>
                <span className="font-display text-lg font-bold tracking-[0.03em]">
                  Thiran <span className="text-gradient-brand">X</span>
                </span>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                  {portalBadge}
                </p>
              </div>
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3">
            <p className="truncate font-display text-sm font-bold text-[var(--text-main)]">
              {userName}
            </p>
            <p className="truncate text-[11px] text-[var(--text-secondary)]">{userSubtitle}</p>
          </div>

          <nav className="space-y-1" aria-label={`${portalTitle} navigation`}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    item.id === 'logout'
                      ? 'mt-2 text-red-400 hover:bg-red-500/10'
                      : isActive
                        ? 'bg-[var(--accent)] font-bold text-[var(--accent-ink)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge !== null && (
                    <span
                      className={`font-mono-num rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                        isActive
                          ? 'bg-[var(--accent-ink)] text-[var(--accent)]'
                          : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-[var(--border-color)] pt-3">
          <button
            type="button"
            onClick={onGoPublicHome}
            className="flex w-full items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent)]"
          >
            <Globe className="h-3.5 w-3.5 text-[var(--accent-text)]" /> Public Website
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileDrawer(true)}
            className="flex items-center gap-2 text-sm font-bold text-[var(--text-main)]"
          >
            <Menu className="h-5 w-5" />
            <span>{portalTitle}</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onGoPublicHome}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-semibold"
            >
              Public Site
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] p-1.5 text-red-400"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Mobile Slide-Over Drawer */}
        {mobileDrawer && (
          <div
            onClick={() => setMobileDrawer(false)}
            className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-xs lg:hidden"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-72 flex-col justify-between border-r border-[var(--border-color)] bg-[var(--bg-secondary)] p-4"
            >
              <div className="space-y-4 overflow-y-auto">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold">
                    Thiran <span className="text-gradient-brand">X</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawer(false)}
                    className="rounded-lg p-1 text-[var(--text-secondary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeItem === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold ${
                          isActive
                            ? 'bg-[var(--accent)] font-bold text-[var(--accent-ink)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
