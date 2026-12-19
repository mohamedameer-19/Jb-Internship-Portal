import React, { useEffect, useRef, useState } from 'react';
import { Check, Palette, Play } from 'lucide-react';
import { PORTAL_THEMES } from '../data/themes';

/**
 * Shared one-click multi-theme selector for the public Navbar and role PortalShell sidebar.
 */
export default function ThemePicker({
  theme,
  onSelectTheme,
  onReplayIntro,
  variant = 'navbar',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const activeTheme = PORTAL_THEMES.find((t) => t.id === theme) || PORTAL_THEMES[0];

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  return (
    <div ref={containerRef} className={variant === 'sidebar' ? 'relative w-full' : 'relative'}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Choose website theme"
        aria-expanded={open}
        title="Change Theme"
        className={
          variant === 'sidebar'
            ? 'flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)]'
            : `btn-press inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors ${
                open
                  ? 'border-[var(--accent)] bg-[var(--accent-soft-bg)] text-[var(--accent-text)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent)]'
              }`
        }
      >
        <span className="flex items-center gap-2">
          <span
            className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/20"
            style={{ backgroundColor: activeTheme.accent }}
          />
          <Palette className="h-3.5 w-3.5 text-[var(--accent-text)]" />
          <span className={variant === 'sidebar' ? 'truncate' : 'hidden xl:inline'}>
            {activeTheme.name}
          </span>
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className={`z-50 w-60 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-2 shadow-2xl ${
            variant === 'sidebar' ? 'absolute bottom-full left-0 mb-2' : 'absolute right-0 mt-2'
          }`}
        >
          <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            Select Colour Theme
          </p>
          <div className="space-y-1">
            {PORTAL_THEMES.map((item) => {
              const selected = item.id === activeTheme.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    onSelectTheme(item.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                    selected
                      ? 'bg-[var(--accent-soft-bg)] font-bold text-[var(--text-main)] ring-1 ring-[var(--accent-soft-border)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-md border border-white/15"
                      style={{ backgroundColor: item.bg }}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.accent }}
                      />
                    </span>
                    <span>{item.name}</span>
                  </span>
                  {selected && <Check className="h-3.5 w-3.5 text-[var(--accent-text)]" />}
                </button>
              );
            })}
          </div>

          {onReplayIntro && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onReplayIntro();
              }}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
            >
              <Play className="h-3 w-3 text-[var(--accent-text)]" /> Replay Animated Intro
            </button>
          )}
        </div>
      )}
    </div>
  );
}
