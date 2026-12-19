import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';

const INTRO_CARDS = [
  { id: 'jobs', label: 'JOBS', icon: Briefcase, delayClass: 'splash-card-1' },
  { id: 'internships', label: 'INTERNSHIPS', icon: GraduationCap, delayClass: 'splash-card-2' },
  { id: 'companies', label: 'COMPANIES', icon: Building2, delayClass: 'splash-card-3' },
];

export default function WelcomeSplash({ onEnter }) {
  const [phase, setPhase] = useState('entering'); // entering | highlight | exiting

  useEffect(() => {
    const highlightTimer = setTimeout(() => {
      setPhase((prev) => (prev === 'exiting' ? prev : 'highlight'));
    }, 2800);

    const autoExitTimer = setTimeout(() => {
      setPhase('exiting');
    }, 4600);

    const doneTimer = setTimeout(() => {
      onEnter();
    }, 5150);

    return () => {
      clearTimeout(highlightTimer);
      clearTimeout(autoExitTimer);
      clearTimeout(doneTimer);
    };
  }, [onEnter]);

  const handleEnterNow = () => {
    if (phase === 'exiting') return;
    setPhase('exiting');
    setTimeout(() => {
      onEnter();
    }, 360);
  };

  const isHighlighted = phase === 'highlight';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to WINORA"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-main)] px-6 text-[var(--text-main)] transition-opacity duration-400 ${
        phase === 'exiting' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Frame 2: WINORA Logo Top Centre */}
        <div className="splash-logo mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <span className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="text-[var(--text-main)]">WIN</span>
            <span className="text-[var(--accent-text)]">ORA</span>
          </span>
        </div>

        {/* Frame 3: Headline */}
        <div className="space-y-1.5">
          <h1 className="splash-h1 font-display text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-5xl lg:text-[3.35rem]">
            FIND OPPORTUNITIES.
          </h1>
          <p className="splash-h2 font-display text-3xl font-extrabold tracking-tight text-[var(--accent-text)] sm:text-5xl lg:text-[3.35rem]">
            BUILD YOUR FUTURE.
          </p>
        </div>

        {/* Frame 4: Three Professional Cards Side by Side */}
        <div className="mt-10 grid w-full max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-7">
          {INTRO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={handleEnterNow}
                className={`${card.delayClass} group flex flex-col items-center justify-center rounded-2xl border bg-[var(--bg-card)] px-6 py-8 shadow-sm transition-all duration-500 ${
                  isHighlighted
                    ? '-translate-y-2 border-[var(--accent)] shadow-[var(--card-hover-shadow)]'
                    : 'border-[var(--border-color)] hover:-translate-y-1.5 hover:border-[var(--accent)] hover:shadow-[var(--card-hover-shadow)]'
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--accent-text)]">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="mt-4 font-display text-lg font-extrabold tracking-wide text-[var(--text-main)]">
                  {card.label}
                </span>
                <div className="mt-4 flex flex-col items-center gap-1.5">
                  <span className="h-1.5 w-28 rounded-full bg-[var(--border-color)]" />
                  <span
                    className={`h-1.5 w-16 rounded-full transition-colors duration-500 ${
                      isHighlighted
                        ? 'bg-[var(--accent)]'
                        : 'bg-[var(--bg-input)] group-hover:bg-[var(--accent)]'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Frame 5 & 6: Prominent Button with Gentle Hover Highlight */}
        <div className="splash-btn mt-10">
          <button
            type="button"
            onClick={handleEnterNow}
            className={`btn-accent group inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-extrabold tracking-wide transition-all duration-500 ${
              isHighlighted
                ? 'scale-[1.03] bg-[var(--accent-hover)] ring-4 ring-[var(--accent-soft-bg)]'
                : 'shadow-lg hover:scale-[1.02] hover:bg-[var(--accent-hover)]'
            }`}
          >
            <span>EXPLORE WINORA</span>
            <ArrowRight
              className={`h-4 w-4 transition-transform duration-500 ${
                isHighlighted ? 'translate-x-1' : 'group-hover:translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
