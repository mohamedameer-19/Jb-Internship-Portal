import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  Flag,
  Globe,
  GraduationCap,
  Heart,
  IndianRupee,
  Layers,
  Mail,
  MapPin,
  Radar,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import {
  ApplicationStatusPill,
  CompanyVerificationBadge,
  EligibilityBadge,
  LocationChip,
  MatchRing,
  WorkModeBadge,
} from './Badges';
import { evaluateJobMatch, getDaysUntilExpiry, isJobExpired } from '../utils/matching';

function CompanyLogo({ company, size = 'md' }) {
  const cls = size === 'lg' ? 'h-14 w-14 text-base rounded-2xl' : 'h-11 w-11 text-xs rounded-xl';
  return (
    <div
      className={`flex shrink-0 items-center justify-center border border-[var(--border-color)] font-display font-extrabold shadow-xs ${cls} ${
        company?.logo_color || 'bg-[var(--bg-secondary)] text-[var(--accent-text)]'
      }`}
    >
      {company?.logo_initials || company?.name?.slice(0, 2).toUpperCase() || 'WN'}
    </div>
  );
}

function useEnriched(jobs, companies, applications, student) {
  const companyMap = useMemo(
    () => Object.fromEntries(companies.map((c) => [c.company_id, c])),
    [companies]
  );
  const appMap = useMemo(() => {
    const map = {};
    if (!student) return map;
    applications
      .filter((a) => a.student_id === student.student_id)
      .forEach((a) => {
        map[a.job_id] = a;
      });
    return map;
  }, [applications, student]);

  return useMemo(() => {
    return jobs
      .filter((j) => !j.is_archived)
      .map((job) => ({
        ...job,
        company: companyMap[job.company_id],
        evaluation: student ? evaluateJobMatch(student, job) : null,
        expired: isJobExpired(job.expiry_date),
        daysLeft: getDaysUntilExpiry(job.expiry_date),
        application: appMap[job.job_id],
      }));
  }, [jobs, companyMap, student, appMap]);
}

/* ============================================================================
 * 1. HOME PAGE
 * ========================================================================== */
export function HomePage({
  student,
  companies,
  categories,
  jobs,
  applications,
  savedIds,
  onToggleSave,
  onNavigate,
  onOpenOpportunity,
  onOpenCompany,
  onLaunchSearch,
  onApply,
}) {
  const [query, setQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [opportunityType, setOpportunityType] = useState('all');

  const enriched = useEnriched(jobs, companies, applications, student);
  const activeRoles = useMemo(() => enriched.filter((j) => !j.expired), [enriched]);
  const featured = useMemo(() => activeRoles.filter((j) => j.featured).slice(0, 3), [activeRoles]);
  const latestJobs = useMemo(
    () => activeRoles.filter((j) => !j.is_internship).slice(0, 3),
    [activeRoles]
  );
  const latestInternships = useMemo(
    () => activeRoles.filter((j) => j.is_internship).slice(0, 3),
    [activeRoles]
  );
  const recommended = useMemo(() => {
    return [...activeRoles]
      .sort(
        (a, b) => (b.evaluation?.matchPercentage || 0) - (a.evaluation?.matchPercentage || 0)
      )
      .slice(0, 3);
  }, [activeRoles]);
  const trustedCompanies = useMemo(
    () => companies.filter((c) => c.verified_status === 'verified'),
    [companies]
  );

  const handleHeroSearch = (e) => {
    e.preventDefault();
    onLaunchSearch({
      query,
      location: locationFilter,
      category: 'all',
      type: opportunityType,
    });
  };

  const heroCardTop = featured[0] || latestJobs[0] || activeRoles[0];
  const heroCardMid =
    latestInternships.find((i) => i.company_id !== heroCardTop?.company_id) ||
    activeRoles.find((r) => r.job_id !== heroCardTop?.job_id) ||
    latestInternships[0] ||
    heroCardTop;
  const heroCardRight =
    activeRoles.find(
      (r) =>
        r.job_id !== heroCardTop?.job_id &&
        r.job_id !== heroCardMid?.job_id &&
        r.company_id !== heroCardTop?.company_id &&
        r.company_id !== heroCardMid?.company_id
    ) ||
    latestJobs[1] ||
    activeRoles[2] ||
    heroCardTop;

  return (
    <div className="space-y-14 pb-12">
      {/* FULL-HERO LANDING COMPOSITION */}
      <section className="panel-enter relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-0 right-0 h-[440px] rounded-full bg-gradient-to-r from-[#1677FF]/14 via-[#812BFF]/16 to-[#E02BFF]/10 blur-3xl"
        />
        <div className="relative grid grid-cols-1 gap-2 lg:grid-cols-[0.92fr_1.18fr] lg:items-stretch lg:gap-0">
          {/* Left Typography + 4 Glowing Trust Rings */}
          <div className="relative z-20 flex flex-col items-start justify-start space-y-5 pt-3 pb-4 lg:pt-5 lg:pb-14">
            <span className="inline-flex self-start items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-violet-200">
              <Users className="h-3.5 w-3.5 text-sky-400" /> Opportunities for Everyone
            </span>

            <div className="space-y-4">
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
                Find the work <br />
                that{' '}
                <span className="relative inline-block">
                  <span className="text-gradient-brand">moves you</span>
                  {/* Subtle decorative splash accents */}
                  <svg
                    viewBox="0 0 38 42"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-4 -right-7 hidden h-8 w-7 opacity-85 sm:block"
                  >
                    <path d="M8 22 L18 6" stroke="#F472B6" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M18 28 L31 18" stroke="#A855F7" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M18 36 L33 34" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <svg
                    viewBox="0 0 240 16"
                    fill="none"
                    aria-hidden="true"
                    className="mt-0.5 h-3 w-full"
                  >
                    <defs>
                      <linearGradient id="thiranx-underline" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#1677FF" />
                        <stop offset="52%" stopColor="#812BFF" />
                        <stop offset="100%" stopColor="#E02BFF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 11 C75 2, 165 2, 236 10"
                      stroke="url(#thiranx-underline)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="max-w-[46ch] text-sm leading-relaxed text-[#B9B8D5] sm:text-[15px]">
                Discover trusted jobs and internships from real companies — matched to your skills, goals and location.
              </p>
            </div>

            {/* 4 Glowing Circular Trust Rings */}
            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4 sm:gap-3.5">
              {[
                {
                  icon: Star,
                  label: 'Verified companies',
                  ring: 'border border-violet-400/70 bg-violet-500/20 text-violet-200 shadow-[0_0_18px_rgba(139,92,246,0.45)]',
                },
                {
                  icon: ShieldCheck,
                  label: 'Safe & transparent',
                  ring: 'border border-indigo-400/70 bg-indigo-500/15 text-indigo-300 shadow-[0_0_18px_rgba(99,102,241,0.4)]',
                },
                {
                  icon: Users,
                  label: 'Opportunities for everyone',
                  ring: 'border border-fuchsia-400/70 bg-fuchsia-500/15 text-fuchsia-300 shadow-[0_0_18px_rgba(232,121,249,0.4)]',
                },
                {
                  icon: Zap,
                  label: 'Faster applications',
                  ring: 'border border-sky-400/70 bg-sky-500/15 text-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.45)]',
                },
              ].map(({ icon: Icon, label, ring }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${ring}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-[11px] font-semibold leading-tight text-slate-200">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right HD Portrait Showcase + Crisp Vector Opportunity Overlays */}
          <div className="relative flex min-h-[370px] w-full items-stretch justify-end lg:-ml-8 sm:min-h-[445px]">
            {/* Paper airplane + dashed trail top-right */}
            <svg
              viewBox="0 0 110 85"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-4 z-20 hidden h-20 w-24 sm:block"
            >
              <path
                d="M12 64 C28 60, 42 52, 46 38 C50 24, 34 26, 36 38 C38 50, 62 38, 76 24"
                stroke="rgba(226,232,240,0.72)"
                strokeWidth="1.8"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <path d="M72 16 L98 8 L86 30 L80 22 Z" fill="#E02BFF" />
            </svg>

            <div
              className="relative h-[370px] w-full overflow-hidden sm:h-[445px]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 8%, #000 18%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 6%, #000 96%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 8%, #000 18%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 6%, #000 96%, transparent 100%)',
                maskComposite: 'intersect',
              }}
            >
              <img
                src="/images/hero-thiranx-portrait.jpg"
                alt="THIRANX candidate seated at laptop looking toward verified opportunities"
                className="h-full w-full object-cover object-[56%_bottom]"
              />
            </div>

            {/* Handwritten Callout Script */}
            <div className="font-script pointer-events-none absolute bottom-14 left-4 z-20 -rotate-6 text-2xl font-bold leading-none text-violet-200 drop-shadow sm:bottom-16 sm:left-8 sm:text-3xl">
              Your Next Step
              <br />
              Starts Here ↗
            </div>

            {/* Floating Card 1: Top Pick (Left dark zone 0%..33%) */}
            {heroCardTop && (
              <button
                type="button"
                onClick={() => onOpenOpportunity(heroCardTop)}
                className="glass-panel hero-float-a card-interactive absolute top-2 left-0 z-20 w-[215px] -rotate-3 rounded-2xl p-3 text-left transition-transform hover:rotate-0 sm:top-4 sm:w-[235px]"
              >
                <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#812BFF] to-[#E02BFF] px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                  <Star className="h-2.5 w-2.5" /> Top Pick
                </span>
                <div className="flex items-center gap-2">
                  <CompanyLogo company={heroCardTop.company} size="md" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-bold text-white">
                      {heroCardTop.title}
                    </p>
                    <p className="flex items-center gap-1 truncate text-[11px] text-[#B9B8D5]">
                      {heroCardTop.company?.name}
                      <CheckCircle2 className="h-3 w-3 text-[#1677FF]" />
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-[#B9B8D5]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {heroCardTop.work_mode}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3 w-3" /> {heroCardTop.duration}
                  </span>
                </div>
              </button>
            )}

            {/* Floating Card 2: Internship New (Left dark zone 2%..34%) */}
            {heroCardMid && (
              <button
                type="button"
                onClick={() => onOpenOpportunity(heroCardMid)}
                className="glass-panel hero-float-b card-interactive absolute top-32 left-2 z-20 hidden w-[215px] rounded-2xl p-3 text-left sm:block"
              >
                <span className="absolute -top-2.5 right-3 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold text-slate-950 shadow">
                  New
                </span>
                <div className="flex items-center gap-2">
                  <CompanyLogo company={heroCardMid.company} size="md" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-bold text-white">
                      {heroCardMid.title}
                    </p>
                    <p className="flex items-center gap-1 truncate text-[11px] text-[#B9B8D5]">
                      {heroCardMid.company?.name}
                      <CheckCircle2 className="h-3 w-3 text-[#1677FF]" />
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-[#B9B8D5]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {heroCardMid.work_mode}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3 w-3" /> Internship
                  </span>
                </div>
              </button>
            )}

            {/* Floating Card 3: Trending (Clean right dark zone 74%..100%) */}
            {heroCardRight && (
              <button
                type="button"
                onClick={() => onOpenOpportunity(heroCardRight)}
                className="glass-panel hero-float-a card-interactive absolute top-20 right-0 z-20 hidden w-[185px] rotate-2 rounded-2xl p-3 text-left transition-transform hover:rotate-0 xl:block xl:w-[198px]"
              >
                <span className="absolute -top-2.5 right-3 rounded-full bg-[#1677FF] px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                  Trending
                </span>
                <div className="flex items-center gap-2">
                  <CompanyLogo company={heroCardRight.company} size="md" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-bold text-white">
                      {heroCardRight.title}
                    </p>
                    <p className="flex items-center gap-1 truncate text-[11px] text-[#B9B8D5]">
                      {heroCardRight.company?.name}
                      <CheckCircle2 className="h-3 w-3 text-[#1677FF]" />
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2.5 text-[11px] text-[#B9B8D5]">
                  <span className="truncate">{heroCardRight.city}</span>
                  <span>·</span>
                  <span>{heroCardRight.work_mode}</span>
                </div>
              </button>
            )}

            {/* Grow your career CTA */}
            <button
              type="button"
              onClick={() => onNavigate('career-tools')}
              className="btn-accent btn-press absolute right-2 bottom-12 z-20 flex -rotate-2 items-center gap-2.5 rounded-2xl px-4 py-2.5 text-left text-xs font-bold text-white transition-transform hover:rotate-0"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block">Grow your</span>
                <span className="block">career</span>
              </div>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* FULL-WIDTH GLOWING SEARCH DOCK (Overlapping Portrait & Laptop Base Cleanly) */}
        <form
          onSubmit={handleHeroSearch}
          className="glow-search-dock relative z-30 -mt-7 rounded-3xl p-4 sm:-mt-10 sm:p-5"
        >
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.45fr_1.05fr_0.9fr_auto] lg:items-center">
            <label className="flex items-center gap-3 rounded-2xl border border-violet-500/25 bg-[var(--bg-input)] px-4 py-3 focus-within:border-sky-400">
              <Search className="h-5 w-5 shrink-0 text-white" />
              <div className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-white">
                  Job title, skill or keyword
                </span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. React, AI, Analyst"
                  className="w-full bg-transparent text-xs text-slate-200 placeholder-slate-400 focus:outline-none"
                />
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-violet-500/25 bg-[var(--bg-input)] px-4 py-3 focus-within:border-sky-400">
              <MapPin className="h-5 w-5 shrink-0 text-white" />
              <div className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-white">Location</span>
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="e.g. Bengaluru, Remote"
                  className="w-full bg-transparent text-xs text-slate-200 placeholder-slate-400 focus:outline-none"
                />
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-violet-500/25 bg-[var(--bg-input)] px-4 py-3 focus-within:border-sky-400">
              <Briefcase className="h-5 w-5 shrink-0 text-white" />
              <div className="min-w-0 flex-1">
                <span className="block text-xs font-bold text-white">Job type</span>
                <select
                  value={opportunityType}
                  onChange={(e) => setOpportunityType(e.target.value)}
                  className="w-full bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
                >
                  <option value="all" className="bg-[#101027] text-white">Any</option>
                  <option value="job" className="bg-[#101027] text-white">Full-Time Jobs</option>
                  <option value="internship" className="bg-[#101027] text-white">Internships</option>
                </select>
              </div>
            </label>

            <button
              type="submit"
              className="btn-accent btn-press inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-extrabold text-white"
            >
              Search opportunities <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span className="mr-1 font-medium text-slate-300">Popular searches:</span>
            {['Remote', 'AI & ML', 'Full-Stack', 'Cybersecurity', 'Data', 'UI/UX'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onLaunchSearch({ query: tag, location: '', category: 'all' })}
                className="rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1 text-[11px] font-semibold text-violet-100 transition-colors hover:border-sky-400 hover:bg-violet-500/25"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>

        {/* ARCHED BOTTOM VALUE BAR */}
        <div className="mt-7 rounded-t-[36px] border border-b-0 border-[#812BFF]/40 bg-[#101027]/95 px-6 py-6 shadow-[0_-12px_32px_-16px_rgba(129,43,255,0.4)] sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-violet-500/20">
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="flex items-center gap-3.5 text-left transition-colors hover:text-white"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sky-400/75 bg-sky-500/15 text-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.4)]">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-semibold text-white">Real opportunities</h2>
                  <p className="text-xs text-slate-300">
                    Jobs and internships updated daily ({activeRoles.length} live).
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('career-tools')}
                className="flex items-center gap-3.5 text-left transition-colors hover:text-white md:pl-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-400/75 bg-emerald-500/15 text-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.4)]">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-semibold text-white">Personalized for you</h2>
                  <p className="text-xs text-slate-300">
                    Get matched based on your skills and goals.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('companies')}
                className="flex items-center gap-3.5 text-left transition-colors hover:text-white md:pl-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-pink-400/75 bg-pink-500/15 text-pink-400 shadow-[0_0_16px_rgba(244,114,182,0.4)]">
                  <Heart className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-semibold text-white">Make an impact</h2>
                  <p className="text-xs text-slate-300">
                    Work with amazing verified teams and build a better future.
                  </p>
                </div>
              </button>
            </div>

            <div className="font-script hidden shrink-0 -rotate-6 text-right text-2xl font-bold leading-none text-violet-200 lg:block">
              A brighter
              <br />
              tomorrow together
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM METRICS STRIP (NEON GLASS) */}
      <section className="space-y-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: 'Active Verified Roles',
              value: activeRoles.length,
              sub: 'Deadline-checked openings',
              icon: Briefcase,
              ring: 'border-[#1677FF]/60 bg-[#1677FF]/15 text-[#60A5FA] shadow-[0_0_16px_rgba(22,119,255,0.35)]',
            },
            {
              label: 'Verified Companies',
              value: trustedCompanies.length,
              sub: 'Domain trust audited',
              icon: ShieldCheck,
              ring: 'border-emerald-400/60 bg-emerald-500/15 text-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.35)]',
            },
            {
              label: 'Transparent Internships',
              value: activeRoles.filter((r) => r.is_internship).length,
              sub: 'Clear stipend & mentor terms',
              icon: GraduationCap,
              ring: 'border-[#812BFF]/60 bg-[#812BFF]/15 text-[#C7B8FF] shadow-[0_0_16px_rgba(129,43,255,0.35)]',
            },
            {
              label: 'Smart Eligibility Fit',
              value: student ? `${recommended[0]?.evaluation?.matchPercentage || 92}%` : '7 Tools',
              sub: student ? 'Top role skill match' : 'Integrated career intelligence',
              icon: Sparkles,
              ring: 'border-[#E02BFF]/60 bg-[#E02BFF]/15 text-[#F0ABFC] shadow-[0_0_16px_rgba(224,43,255,0.35)]',
            },
          ].map(({ label, value, sub, icon: Icon, ring }) => (
            <div
              key={label}
              className="glass-panel card-interactive rounded-2xl p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {label}
                </span>
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${ring}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="font-mono-num mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                {value}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{sub}</p>
            </div>
          ))}
        </div>

        {/* Interactive Career Track Selector */}
        {categories.length > 0 && (
          <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                Browse By Discipline
              </span>
              <h2 className="font-display text-base font-bold text-white">
                Popular Career Tracks
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const count = activeRoles.filter((r) => r.category === cat.name).length;
                return (
                  <button
                    key={cat.category_id}
                    type="button"
                    onClick={() => onLaunchSearch({ query: '', location: '', category: cat.name })}
                    className="btn-press inline-flex items-center gap-2 rounded-full border border-[#812BFF]/35 bg-[#101027]/90 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#E02BFF] hover:bg-[#812BFF]/25"
                  >
                    <span>{cat.name}</span>
                    <span className="font-mono-num rounded-full bg-[#1677FF]/25 px-2 py-0.5 text-[10px] font-bold text-[#93C5FD]">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ASYMMETRIC FEATURED SPOTLIGHT SHOWCASE */}
      {featured[0] && (
        <section
          onClick={() => onOpenOpportunity(featured[0])}
          className="glass-panel card-interactive relative grid cursor-pointer grid-cols-1 gap-6 overflow-hidden rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.5fr_1fr] lg:items-center hover:border-[#E02BFF]/60"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-gradient-to-br from-[#1677FF]/25 via-[#812BFF]/20 to-[#E02BFF]/20 blur-3xl"
          />
          <div className="relative space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1677FF] via-[#812BFF] to-[#E02BFF] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
                <Sparkles className="h-3 w-3" /> Verified Spotlight Opportunity
              </span>
              <WorkModeBadge mode={featured[0].work_mode} />
              <CompanyVerificationBadge status={featured[0].company?.verified_status} compact />
            </div>
            <div className="flex items-start gap-3.5">
              <CompanyLogo company={featured[0].company} size="lg" />
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {featured[0].title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[var(--accent-text)]">
                  {featured[0].company?.name} · {featured[0].city}, {featured[0].district} · {featured[0].duration}
                </p>
              </div>
            </div>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {featured[0].description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {featured[0].skills_required.slice(0, 5).map((sk) => (
                <span
                  key={sk}
                  className="rounded-lg border border-[#812BFF]/30 bg-[#101027] px-2.5 py-1 text-xs font-medium text-white"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>

          <div className="relative space-y-4 rounded-2xl border border-[#812BFF]/35 bg-[#101027]/90 p-5">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-[10px] uppercase text-[var(--text-secondary)]">Compensation</p>
                <p className="mt-0.5 font-display text-base font-bold text-white">
                  {featured[0].stipend}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-[var(--text-secondary)]">Min Eligibility</p>
                <p className="mt-0.5 font-semibold text-white">
                  {featured[0].eligibility_criteria?.min_cgpa}+ CGPA · Batch{' '}
                  {(featured[0].eligibility_criteria?.eligible_batches || [2026]).join('/')}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3 text-xs">
              <span className="text-[var(--text-secondary)]">Application Deadline</span>
              <span className="font-mono-num font-bold text-emerald-400">
                Due {featured[0].expiry_date} ({featured[0].daysLeft}d left)
              </span>
            </div>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenOpportunity(featured[0]);
                }}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-xs font-semibold text-white hover:border-[var(--accent)]"
              >
                View Details
              </button>
              <button
                type="button"
                disabled={featured[0].expired}
                onClick={(e) => {
                  e.stopPropagation();
                  onApply(featured[0]);
                }}
                className="btn-accent btn-press inline-flex h-10 flex-1 items-center justify-center rounded-xl text-xs font-bold disabled:opacity-50"
              >
                Apply Now
              </button>
            </div>
          </div>
        </section>
      )}

      {/* FEATURED JOB OPPORTUNITIES */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
              Full-Time &amp; Graduate Roles
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Featured Job Opportunities
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            Explore All Jobs <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latestJobs.map((job) => (
            <OpportunityCard
              key={job.job_id}
              job={job}
              isSaved={savedIds.includes(job.job_id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenOpportunity}
              onApply={onApply}
            />
          ))}
        </div>
      </section>

      {/* FEATURED INTERNSHIP OPPORTUNITIES */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
              Verified Mentorship &amp; Stipend Transparency
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Featured Internship Opportunities
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('internships')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            Explore All Internships <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latestInternships.map((intern) => (
            <OpportunityCard
              key={intern.job_id}
              job={intern}
              isSaved={savedIds.includes(intern.job_id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenOpportunity}
              onApply={onApply}
            />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS + WHY CHOOSE THIRAN X */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
              4-Step Placement Workflow
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              How THIRANX Works
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {[
              {
                step: '01',
                title: 'Build Verified Profile',
                desc: 'Add CGPA, graduation batch, city, district, and core skills once.',
              },
              {
                step: '02',
                title: 'Instant Eligibility Match',
                desc: 'See exact 0–100% match scores and eligible status before applying.',
              },
              {
                step: '03',
                title: 'Close Skill Gaps',
                desc: 'Inspect missing skills and tailored resume action steps for target roles.',
              },
              {
                step: '04',
                title: 'Track Live Stages',
                desc: 'Follow every application across Applied, Shortlisted, Interview, and Offer.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4"
              >
                <span className="font-mono-num text-[11px] font-bold text-[var(--accent-text)]">
                  STEP {item.step}
                </span>
                <h3 className="mt-1 font-display text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Built For Freshers &amp; Students
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Why Choose THIRANX
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('career-tools')}
              className="text-xs font-bold text-[var(--accent-text)] hover:underline"
            >
              View 7 Smart Tools →
            </button>
          </div>
          <div className="space-y-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Domain-Verified Employers Only',
                desc: 'Every recruiter company passes corporate domain & audit verification.',
              },
              {
                icon: CalendarClock,
                title: 'Automatic Expired Job Detection',
                desc: 'Past-deadline openings are isolated clearly so students never waste effort.',
              },
              {
                icon: GraduationCap,
                title: 'Full Internship Transparency',
                desc: 'Exact stipend amounts, unpaid labels, mentorship structure, and duration upfront.',
              },
              {
                icon: MapPin,
                title: 'District-Level Local Discovery',
                desc: 'Search across cities, local districts, Remote, Hybrid, and On-site modes.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft-bg)] text-[var(--accent-text)]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{title}</h3>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEVEN ADVANCED FEATURES */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
              Integrated Intelligence Suite
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Seven Advanced Features
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('career-tools')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            Open Career Tools <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: '01',
              title: 'Verified Opportunities & Company Trust',
              desc: 'Corporate domain auditing and trust metrics on every hiring partner.',
              icon: ShieldCheck,
              target: 'companies',
            },
            {
              num: '02',
              title: 'Expired Job Detection',
              desc: 'Automatic deadline sweeps isolate closed roles and block stale applies.',
              icon: CalendarClock,
              target: 'jobs',
            },
            {
              num: '03',
              title: 'Eligibility Checker & Smart Match',
              desc: 'Live 0–100% CGPA, batch, and skill fit score before you apply.',
              icon: Target,
              target: 'jobs',
            },
            {
              num: '04',
              title: 'Real-Time Application Tracker',
              desc: 'Track progress across Applied, Shortlisted, Interview, Offer, and Rejected.',
              icon: Sparkles,
              target: 'career-tools',
            },
            {
              num: '05',
              title: 'Internship Transparency',
              desc: 'Upfront stipend, unpaid labels, duration, work mode, and mentor cadence.',
              icon: GraduationCap,
              target: 'internships',
            },
            {
              num: '06',
              title: 'Skill Gap Analyzer & Resume Lab',
              desc: 'Identify missing role skills, micro-learning paths, and ATS keywords.',
              icon: BookOpen,
              target: 'career-tools',
            },
            {
              num: '07',
              title: 'Local Opportunity Finder',
              desc: 'Pinpoint opportunities by city, district, Remote, Hybrid, or On-site.',
              icon: Radar,
              target: 'career-tools',
            },
          ].map(({ num, title, desc, icon: Icon, target }) => (
            <button
              key={num}
              type="button"
              onClick={() => onNavigate(target)}
              className="card-interactive flex h-full flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-left hover:border-[var(--accent)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft-bg)] text-[var(--accent-text)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono-num text-[11px] font-bold text-[var(--text-secondary)]">
                    #{num}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold text-white">{title}</h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-text)]">
                Explore module <ArrowRight className="h-3 w-3" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* TRUSTED COMPANIES */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Domain-Audited Partners
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Trusted Hiring Companies
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            All Company Trust Profiles <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustedCompanies.slice(0, 4).map((comp) => (
            <div
              key={comp.company_id}
              onClick={() => onOpenCompany(comp.company_id)}
              className="card-interactive flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <CompanyLogo company={comp} size="md" />
                <CompanyVerificationBadge status={comp.verified_status} compact />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-base font-bold text-white">{comp.name}</h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {comp.industry} · {comp.headquarters}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3 text-[11px] text-[var(--text-secondary)]">
                <span>Response: <strong className="text-white">{comp.trust_metrics?.response_rate}</strong></span>
                <span className="font-semibold text-[var(--accent-text)]">View Profile →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="glass-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
            Start Smarter Today
          </span>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Ready to land your next role or internship?
          </h2>
          <p className="max-w-xl text-sm text-[var(--text-secondary)]">
            Create a Student or Recruiter workspace to check eligibility scores, analyze resume skill gaps, and manage live applications.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('signup')}
            className="btn-accent btn-press inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-bold text-white"
          >
            Create Account <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="inline-flex h-11 items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 text-xs font-semibold text-white hover:border-[var(--accent)]"
          >
            Browse Open Roles
          </button>
        </div>
      </section>
    </div>
  );
}

/* Reusable Rich Card */
function OpportunityCard({ job, isSaved, onToggleSave, onOpen, onApply }) {
  const extraSkillCount = Math.max(0, (job.skills_required?.length || 0) - 3);
  return (
    <article
      onClick={() => onOpen(job)}
      className="card-interactive flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:p-6 hover:border-[var(--accent)]"
    >
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <CompanyLogo company={job.company} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="status-accent rounded px-2 py-0.5 text-[10px] font-bold uppercase">
                  {job.is_internship ? 'Internship' : 'Full-Time'}
                </span>
                <WorkModeBadge mode={job.work_mode} />
                {job.is_unpaid && (
                  <span className="status-amber rounded px-2 py-0.5 text-[10px] font-bold uppercase">
                    Unpaid
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 line-clamp-1 font-display text-base font-bold text-[var(--text-main)]">
                {job.title}
              </h3>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                <span className="truncate font-medium text-[var(--text-main)]">
                  {job.company?.name}
                </span>
                <CompanyVerificationBadge status={job.company?.verified_status} compact />
              </div>
            </div>
          </div>
          {job.evaluation && <MatchRing percentage={job.evaluation.matchPercentage} size={42} />}
        </div>

        <p className="line-clamp-2 min-h-[2.45rem] text-xs leading-relaxed text-[var(--text-secondary)]">
          {job.description}
        </p>

        {/* Structured Transparency / Criteria Strip */}
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-2.5 text-[11px]">
          <div className="min-w-0">
            <span className="block text-[10px] uppercase text-[var(--text-secondary)]">
              {job.is_internship ? 'Stipend' : 'Package'}
            </span>
            <span className="block truncate font-bold text-[var(--text-main)]">{job.stipend}</span>
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] uppercase text-[var(--text-secondary)]">
              {job.is_internship ? 'Duration' : 'Experience'}
            </span>
            <span className="block truncate font-semibold text-[var(--text-main)]">
              {job.is_internship ? job.duration : job.experience_level || '0–2 yrs'}
            </span>
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] uppercase text-[var(--text-secondary)]">
              {job.is_internship ? 'Mentorship' : 'Min CGPA'}
            </span>
            <span className="block truncate font-semibold text-[var(--text-main)]">
              {job.is_internship
                ? job.mentorship?.available
                  ? job.mentorship.mentor_role
                  : 'Onboarding'
                : `${job.eligibility_criteria?.min_cgpa ?? 6.0}+ · ${(job.eligibility_criteria?.eligible_batches || [2026])[0]}`}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {job.skills_required.slice(0, 3).map((sk) => (
            <span
              key={sk}
              className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-main)]"
            >
              {sk}
            </span>
          ))}
          {extraSkillCount > 0 && (
            <span className="px-1 text-[11px] font-semibold text-[var(--text-secondary)]">
              +{extraSkillCount} more
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-3 border-t border-[var(--border-color)] pt-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <LocationChip city={job.city} district={job.district} />
          <span
            className={`font-mono-num rounded px-2 py-0.5 text-[10px] font-bold ${
              job.expired ? 'status-red' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
            }`}
          >
            {job.expired ? `Expired ${job.expiry_date}` : `Due ${job.expiry_date}`}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(job.job_id);
            }}
            aria-label="Save opportunity"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              isSaved
                ? 'border-[var(--accent)] bg-[var(--accent-soft-bg)] text-[var(--accent-text)]'
                : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-main)]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(job);
            }}
            className="btn-secondary inline-flex h-9 flex-1 items-center justify-center rounded-xl text-xs font-semibold"
          >
            View Details
          </button>
          {job.application ? (
            <ApplicationStatusPill status={job.application.status} />
          ) : (
            <button
              type="button"
              disabled={job.expired}
              onClick={(e) => {
                e.stopPropagation();
                onApply(job);
              }}
              className="btn-accent btn-press inline-flex h-9 flex-1 items-center justify-center rounded-xl text-xs font-bold disabled:opacity-50"
            >
              {job.expired ? 'Expired' : 'Apply Now'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function CompactRowCard({ job, onOpen, onApply }) {
  return (
    <div
      onClick={() => onOpen(job)}
      className="card-interactive flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 hover:border-[var(--accent)]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <CompanyLogo company={job.company} />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-display text-sm font-bold text-[var(--text-main)]">
              {job.title}
            </h3>
            {job.is_unpaid && (
              <span className="status-amber rounded px-1.5 py-0.5 text-[10px] font-bold">Unpaid</span>
            )}
          </div>
          <p className="truncate text-xs text-[var(--text-secondary)]">
            {job.company?.name} · {job.stipend} · {job.city}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <WorkModeBadge mode={job.work_mode} />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onApply(job);
          }}
          className="btn-accent rounded-lg px-3 py-1.5 text-xs font-bold"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. EXPLORE JOBS PAGE
 * ========================================================================== */
export function ExploreJobsPage({
  student,
  companies,
  categories,
  jobs,
  applications,
  savedIds,
  initialFilters,
  onToggleSave,
  onOpenOpportunity,
  onApply,
}) {
  const [query, setQuery] = useState(initialFilters?.query || '');
  const [locationFilter, setLocationFilter] = useState(initialFilters?.location || '');
  const [categoryFilter, setCategoryFilter] = useState(initialFilters?.category || 'all');
  const [workModeFilter, setWorkModeFilter] = useState('all');
  const [skillFilter, setSkillFilter] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [eligibleOnly, setEligibleOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [hideExpired, setHideExpired] = useState(false);

  const [selectedPreviewId, setSelectedPreviewId] = useState(null);

  useEffect(() => {
    if (!initialFilters) return;
    setQuery(initialFilters.query || '');
    setLocationFilter(initialFilters.location || '');
    setCategoryFilter(initialFilters.category || 'all');
  }, [initialFilters]);

  const enriched = useEnriched(jobs, companies, applications, student);
  const allJobSkills = useMemo(() => {
    const set = new Set();
    enriched
      .filter((j) => !j.is_internship)
      .forEach((j) => (j.skills_required || []).forEach((s) => set.add(s)));
    return Array.from(set).sort();
  }, [enriched]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = locationFilter.trim().toLowerCase();
    const cat = (categoryFilter || 'all').toLowerCase();
    return enriched
      .filter((j) => !j.is_internship)
      .filter((j) => {
        if (hideExpired && j.expired) return false;
        if (verifiedOnly && j.company?.verified_status !== 'verified') return false;
        if (eligibleOnly && j.evaluation && !j.evaluation.isEligible) return false;
        if (cat !== 'all' && j.category !== categoryFilter) return false;
        if (workModeFilter !== 'all' && j.work_mode !== workModeFilter) return false;
        if (skillFilter !== 'all' && !(j.skills_required || []).includes(skillFilter)) return false;
        if (experienceFilter === 'fresher') {
          const exp = (j.experience_level || '').toLowerCase();
          if (exp && !exp.includes('0') && !exp.includes('fresher') && !exp.includes('entry')) {
            return false;
          }
        } else if (experienceFilter === 'experienced') {
          const exp = (j.experience_level || '').toLowerCase();
          if (!exp.includes('1') && !exp.includes('2') && !exp.includes('3')) return false;
        }
        if (loc && !`${j.city} ${j.district}`.toLowerCase().includes(loc)) return false;
        if (q) {
          const hay = [
            j.title,
            j.description,
            j.company?.name,
            j.category,
            j.work_mode,
            j.city,
            ...(j.skills_required || []),
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }, [
    enriched,
    query,
    locationFilter,
    categoryFilter,
    workModeFilter,
    skillFilter,
    experienceFilter,
    eligibleOnly,
    verifiedOnly,
    hideExpired,
  ]);

  const activeJobs = useMemo(() => filtered.filter((j) => !j.expired), [filtered]);
  const expiredJobs = useMemo(() => filtered.filter((j) => j.expired), [filtered]);

  const previewJob = useMemo(
    () => filtered.find((j) => j.job_id === selectedPreviewId) || filtered[0] || null,
    [filtered, selectedPreviewId]
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Split Editorial Jobs Header */}
      <section className="glass-panel flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:flex-row lg:items-center">
        <div className="space-y-2">
          <span className="status-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <Briefcase className="h-3.5 w-3.5" /> Opportunity-First Jobs Marketplace
          </span>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Explore <span className="text-gradient-brand">Graduate Jobs</span>
          </h1>
          <p className="max-w-xl text-sm text-[var(--text-secondary)]">
            Full-time engineering, AI, cloud, and product roles from verified companies with transparent compensation and deadline protection.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['all', 'Remote', 'Hybrid', 'On-site'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setWorkModeFilter(mode)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                workModeFilter === mode
                  ? 'btn-accent text-white'
                  : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-white'
              }`}
            >
              {mode === 'all' ? 'All Modes' : mode}
            </button>
          ))}
        </div>
      </section>

      {/* 3-Column Layout: Sticky Filters | Job Feed | Live Preview Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr] xl:grid-cols-[255px_1fr_340px] lg:items-start">
        <aside className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <Filter className="h-3.5 w-3.5 text-[var(--accent-text)]" /> Refine Search
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setLocationFilter('');
                setCategoryFilter('all');
                setWorkModeFilter('all');
                setSkillFilter('all');
                setExperienceFilter('all');
                setEligibleOnly(false);
                setVerifiedOnly(false);
                setHideExpired(false);
              }}
              className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
            >
              Reset
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-[var(--text-secondary)]">Keyword or Skill</label>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. TypeScript, React..."
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-[var(--text-secondary)]">City or District</label>
            <input
              type="text"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="e.g. Bengaluru, Remote..."
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-[var(--text-secondary)]">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.category_id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-[var(--text-secondary)]">Required Skill</label>
            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="all">Any Skill</option>
              {allJobSkills.map((sk) => (
                <option key={sk} value={sk}>
                  {sk}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-[var(--text-secondary)]">Experience Level</label>
            <select
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="all">All Experience Levels</option>
              <option value="fresher">Fresher / Entry Level</option>
              <option value="experienced">1+ Years Experience</option>
            </select>
          </div>

          <div className="space-y-2.5 border-t border-[var(--border-color)] pt-3">
            {student && (
              <label className="flex cursor-pointer items-center justify-between text-xs text-[var(--text-main)]">
                <span>Eligible Roles Only</span>
                <input
                  type="checkbox"
                  checked={eligibleOnly}
                  onChange={(e) => setEligibleOnly(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
              </label>
            )}
            <label className="flex cursor-pointer items-center justify-between text-xs text-[var(--text-main)]">
              <span>Verified Companies Only</span>
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="accent-[var(--accent)]"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between text-xs text-[var(--text-main)]">
              <span>Hide Expired Listings</span>
              <input
                type="checkbox"
                checked={hideExpired}
                onChange={(e) => setHideExpired(e.target.checked)}
                className="accent-[var(--accent)]"
              />
            </label>
          </div>
        </aside>

        {/* Center Job Stream */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-[var(--text-secondary)]">
              Showing <strong className="text-white">{activeJobs.length}</strong> active jobs
              {expiredJobs.length > 0 && ` · ${expiredJobs.length} expired`}
            </p>
            <span className="hidden text-[11px] text-[var(--text-secondary)] xl:inline">
              Select any card to inspect live →
            </span>
          </div>

          {activeJobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--bg-card)] p-10 text-center text-xs text-[var(--text-secondary)]">
              No active job opportunities match your current filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-1">
              {activeJobs.map((job) => {
                const isSelected = previewJob?.job_id === job.job_id;
                return (
                  <div
                    key={job.job_id}
                    onMouseEnter={() => setSelectedPreviewId(job.job_id)}
                    className={`rounded-2xl transition-all ${
                      isSelected ? 'xl:ring-2 xl:ring-[var(--accent)]' : ''
                    }`}
                  >
                    <OpportunityCard
                      job={job}
                      isSaved={savedIds.includes(job.job_id)}
                      onToggleSave={onToggleSave}
                      onOpen={onOpenOpportunity}
                      onApply={onApply}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {expiredJobs.length > 0 && (
            <div className="space-y-3 rounded-2xl border border-rose-500/30 bg-rose-950/10 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-rose-400" />
                  <h2 className="font-display text-base font-bold text-white">
                    Expired Listings — Applications Closed ({expiredJobs.length})
                  </h2>
                </div>
                <span className="status-red rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  Protected
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {expiredJobs.map((job) => (
                  <div
                    key={job.job_id}
                    onMouseEnter={() => setSelectedPreviewId(job.job_id)}
                    className="opacity-85"
                  >
                    <OpportunityCard
                      job={job}
                      isSaved={savedIds.includes(job.job_id)}
                      onToggleSave={onToggleSave}
                      onOpen={onOpenOpportunity}
                      onApply={onApply}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Selected Job Inspector */}
        {previewJob && (
          <aside className="glass-panel hidden space-y-5 rounded-3xl p-6 xl:sticky xl:top-24 xl:block">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-color)] pb-4">
              <div className="flex items-start gap-3">
                <CompanyLogo company={previewJob.company} size="md" />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                    Live Preview
                  </span>
                  <h2 className="font-display text-lg font-bold leading-snug text-white">
                    {previewJob.title}
                  </h2>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <span>{previewJob.company?.name}</span>
                    <CompanyVerificationBadge status={previewJob.company?.verified_status} compact />
                  </div>
                </div>
              </div>
              {previewJob.evaluation && (
                <MatchRing percentage={previewJob.evaluation.matchPercentage} size={46} />
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3">
                <p className="text-[10px] uppercase text-[var(--text-secondary)]">Compensation</p>
                <p className="mt-0.5 font-bold text-white">{previewJob.stipend}</p>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3">
                <p className="text-[10px] uppercase text-[var(--text-secondary)]">Deadline</p>
                <p className="mt-0.5 font-bold text-white">
                  {previewJob.expired ? 'Expired' : `${previewJob.daysLeft}d left`}
                </p>
              </div>
            </div>

            <p className="line-clamp-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              {previewJob.description}
            </p>

            <div className="space-y-1.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3.5 text-xs">
              <p className="text-[10px] font-bold uppercase text-[var(--accent-text)]">
                Eligibility Check
              </p>
              <p className="text-[var(--text-secondary)]">
                Min CGPA: <strong className="text-white">{previewJob.eligibility_criteria?.min_cgpa}</strong> · Batches{' '}
                <strong className="text-white">{previewJob.eligibility_criteria?.eligible_batches?.join(', ')}</strong>
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {previewJob.skills_required.slice(0, 5).map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[var(--border-color)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-medium text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => onOpenOpportunity(previewJob)}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs font-semibold text-white hover:border-[var(--accent)]"
              >
                Full Details →
              </button>
              {previewJob.application ? (
                <ApplicationStatusPill status={previewJob.application.status} />
              ) : (
                <button
                  type="button"
                  disabled={previewJob.expired}
                  onClick={() => onApply(previewJob)}
                  className="btn-accent btn-press inline-flex h-10 flex-1 items-center justify-center rounded-xl text-xs font-bold disabled:opacity-50"
                >
                  {previewJob.expired ? 'Expired' : 'Apply Now'}
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. EXPLORE INTERNSHIPS PAGE
 * ========================================================================== */
export function ExploreInternshipsPage({
  student,
  companies,
  jobs,
  applications,
  savedIds,
  initialFilters,
  onToggleSave,
  onOpenOpportunity,
  onApply,
}) {
  const [query, setQuery] = useState(initialFilters?.query || '');
  const [stipendType, setStipendType] = useState('all'); // all | paid | unpaid
  const [workMode, setWorkMode] = useState('all');
  const [hideExpired, setHideExpired] = useState(false);

  useEffect(() => {
    if (!initialFilters) return;
    setQuery(initialFilters.query || '');
  }, [initialFilters]);

  const enriched = useEnriched(jobs, companies, applications, student);
  const internships = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enriched
      .filter((j) => j.is_internship)
      .filter((j) => {
        if (hideExpired && j.expired) return false;
        if (stipendType === 'paid' && j.is_unpaid) return false;
        if (stipendType === 'unpaid' && !j.is_unpaid) return false;
        if (workMode !== 'all' && j.work_mode !== workMode) return false;
        if (q) {
          const hay = [
            j.title,
            j.company?.name,
            j.city,
            j.work_mode,
            j.category,
            ...(j.skills_required || []),
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }, [enriched, query, stipendType, workMode, hideExpired]);

  const paidCount = useMemo(
    () => enriched.filter((j) => j.is_internship && !j.is_unpaid && !j.expired).length,
    [enriched]
  );
  const unpaidCount = useMemo(
    () => enriched.filter((j) => j.is_internship && j.is_unpaid && !j.expired).length,
    [enriched]
  );
  const activeInternships = useMemo(
    () => internships.filter((j) => !j.expired),
    [internships]
  );
  const expiredInternships = useMemo(
    () => internships.filter((j) => j.expired),
    [internships]
  );
  const spotlightInternship = activeInternships[0] || internships[0] || null;
  const remainingInternships = spotlightInternship
    ? activeInternships.filter((i) => i.job_id !== spotlightInternship.job_id && !i.expired)
    : [];

  return (
    <div className="space-y-8 pb-12">
      {/* Split Editorial Internship Transparency Banner */}
      <section className="glass-panel grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.45fr_1fr] lg:items-center">
        <div className="space-y-3">
          <span className="status-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <GraduationCap className="h-3.5 w-3.5" /> Internship Transparency Standard
          </span>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Explore <span className="text-gradient-brand">Verified Internships</span>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Every internship discloses exact stipend or unpaid fellowship terms, duration, work mode, mentor cadence, and verified eligibility before you apply.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 text-center">
            <p className="font-mono-num font-display text-2xl font-bold text-emerald-400">
              {paidCount}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">Paid Roles</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 text-center">
            <p className="font-mono-num font-display text-2xl font-bold text-amber-300">
              {unpaidCount}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">Unpaid Clear</p>
          </div>
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 text-center">
            <p className="font-mono-num font-display text-2xl font-bold text-white">
              {internships.length}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">Matching Now</p>
          </div>
        </div>
      </section>

      {/* Segmented Stipend Tabs + Filter Dock */}
      <div className="glow-search-dock flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] p-1">
          {[
            { id: 'all', label: 'All Internships' },
            { id: 'paid', label: 'Paid Stipend' },
            { id: 'unpaid', label: 'Unpaid Fellowships' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStipendType(tab.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                stipendType === tab.id
                  ? 'btn-accent text-white'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-2.5 lg:justify-end">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, skill, or city..."
            className="min-w-[200px] flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none lg:max-w-xs"
          />
          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="all">All Work Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-main)]">
            <input
              type="checkbox"
              checked={hideExpired}
              onChange={(e) => setHideExpired(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Hide Expired
          </label>
        </div>
      </div>

      {/* Spotlight Featured Internship */}
      {spotlightInternship && (
        <section
          onClick={() => onOpenOpportunity(spotlightInternship)}
          className="card-interactive grid cursor-pointer grid-cols-1 gap-6 rounded-3xl border border-violet-500/35 bg-[var(--bg-card)] p-6 sm:p-8 lg:grid-cols-[1.45fr_1fr] lg:items-center hover:border-[var(--accent)]"
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="status-accent rounded-full px-3 py-0.5 text-[11px] font-bold uppercase">
                Featured Internship Spotlight
              </span>
              {spotlightInternship.is_unpaid && (
                <span className="status-amber rounded-full px-3 py-0.5 text-[11px] font-bold uppercase">
                  Unpaid Fellowship
                </span>
              )}
              <WorkModeBadge mode={spotlightInternship.work_mode} />
              <CompanyVerificationBadge status={spotlightInternship.company?.verified_status} compact />
            </div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {spotlightInternship.title}
            </h2>
            <p className="text-xs font-semibold text-[var(--accent-text)]">
              {spotlightInternship.company?.name} · {spotlightInternship.city} · {spotlightInternship.duration}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {spotlightInternship.description}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {spotlightInternship.skills_required.map((sk) => (
                <span
                  key={sk}
                  className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-white"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-[10px] uppercase text-[var(--text-secondary)]">Stipend / Status</p>
                <p className="mt-0.5 font-display text-base font-bold text-white">
                  {spotlightInternship.stipend}
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase text-[var(--text-secondary)]">Mentorship</p>
                <p className="mt-0.5 font-semibold text-white">
                  {spotlightInternship.mentorship?.available
                    ? spotlightInternship.mentorship.mentor_role
                    : 'Team Onboarding'}
                </p>
              </div>
            </div>
            <p className="border-t border-[var(--border-color)] pt-3 text-xs text-[var(--text-secondary)]">
              {spotlightInternship.mentorship?.details}
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenOpportunity(spotlightInternship);
                }}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-xs font-semibold text-white hover:border-[var(--accent)]"
              >
                Inspect Details
              </button>
              <button
                type="button"
                disabled={spotlightInternship.expired}
                onClick={(e) => {
                  e.stopPropagation();
                  onApply(spotlightInternship);
                }}
                className="btn-accent btn-press inline-flex h-10 flex-1 items-center justify-center rounded-xl text-xs font-bold disabled:opacity-50"
              >
                {spotlightInternship.expired ? 'Expired' : 'Apply Now'}
              </button>
            </div>
          </div>
        </section>
      )}

      {remainingInternships.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {remainingInternships.map((intern) => (
            <OpportunityCard
              key={intern.job_id}
              job={intern}
              isSaved={savedIds.includes(intern.job_id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenOpportunity}
              onApply={onApply}
            />
          ))}
        </div>
      )}

      {expiredInternships.length > 0 && (
        <section className="space-y-4 rounded-2xl border border-rose-500/30 bg-rose-950/10 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-rose-400" />
              <h2 className="font-display text-base font-bold text-white">
                Expired Internships — Applications Closed ({expiredInternships.length})
              </h2>
            </div>
            <span className="status-red rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase">
              Applications Disabled
            </span>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {expiredInternships.map((intern) => (
              <div key={intern.job_id} className="opacity-85">
                <OpportunityCard
                  job={intern}
                  isSaved={savedIds.includes(intern.job_id)}
                  onToggleSave={onToggleSave}
                  onOpen={onOpenOpportunity}
                  onApply={onApply}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {internships.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--bg-card)] p-10 text-center text-xs text-[var(--text-secondary)]">
          No internships match your selected stipend or work mode filters.
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 4. COMPANIES DIRECTORY & 7. COMPANY PROFILE PAGE
 * ========================================================================== */
export function CompaniesDirectoryPage({ companies, jobs, onOpenCompany }) {
  const [search, setSearch] = useState('');
  const [trust, setTrust] = useState('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return companies.filter((c) => {
      if (trust !== 'all' && c.verified_status !== trust) return false;
      if (q && !`${c.name} ${c.industry} ${c.headquarters}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [companies, search, trust]);

  const verifiedCount = useMemo(
    () => companies.filter((c) => c.verified_status === 'verified').length,
    [companies]
  );
  const spotlightVerified = useMemo(
    () => companies.filter((c) => c.verified_status === 'verified').slice(0, 2),
    [companies]
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Split Employer Trust Banner */}
      <section className="glass-panel grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="space-y-3">
          <span className="status-emerald inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" /> Domain &amp; Admin Audited Partners
          </span>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Verified <span className="text-gradient-brand">Companies &amp; Trust Profiles</span>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Inspect corporate domain verification, average candidate review turnaround, response rates, and quarterly hires before submitting your profile.
          </p>
        </div>

        <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[var(--text-secondary)]">Verified Partners Active</span>
            <span className="font-mono-num font-bold text-emerald-400">
              {verifiedCount} / {companies.length}
            </span>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, industry, or HQ..."
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All' },
              { id: 'verified', label: 'Verified' },
              { id: 'pending', label: 'Pending Audit' },
              { id: 'flagged', label: 'Flagged' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setTrust(pill.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  trust === pill.id
                    ? 'btn-accent text-white'
                    : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-white'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Top Verified Spotlight Cards (Asymmetric Telemetry Highlights) */}
      {trust === 'all' && !search && spotlightVerified.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-white">
            Featured Verified Employers
          </h2>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {spotlightVerified.map((comp) => {
              const openRoles = jobs.filter(
                (j) =>
                  j.company_id === comp.company_id &&
                  !j.is_archived &&
                  !isJobExpired(j.expiry_date)
              ).length;
              return (
                <button
                  key={comp.company_id}
                  type="button"
                  onClick={() => onOpenCompany(comp.company_id)}
                  className="neon-card card-interactive flex h-full flex-col justify-between rounded-3xl p-6 text-left hover:border-[#00BFFF]/60"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <CompanyLogo company={comp} size="lg" />
                        <div>
                          <h3 className="font-display text-xl font-bold text-white">{comp.name}</h3>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {comp.industry} · {comp.headquarters}
                          </p>
                        </div>
                      </div>
                      <CompanyVerificationBadge status={comp.verified_status} />
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {comp.description}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[var(--border-color)] pt-4 text-xs">
                    <div className="rounded-xl bg-[var(--bg-secondary)] p-2.5">
                      <p className="text-[10px] text-[var(--text-secondary)]">Response</p>
                      <p className="font-mono-num font-bold text-emerald-400">
                        {comp.trust_metrics?.response_rate || '95%'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[var(--bg-secondary)] p-2.5">
                      <p className="text-[10px] text-[var(--text-secondary)]">Avg Review</p>
                      <p className="font-mono-num font-bold text-white">
                        {comp.trust_metrics?.avg_review_days || '2 days'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[var(--bg-secondary)] p-2.5">
                      <p className="text-[10px] text-[var(--text-secondary)]">Open Roles</p>
                      <p className="font-mono-num font-bold text-[var(--accent-text)]">
                        {openRoles} Active →
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Full Company Directory Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white">
            All Companies ({filtered.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => {
            const companyActiveJobs = jobs.filter(
              (j) =>
                j.company_id === c.company_id &&
                !j.is_archived &&
                !isJobExpired(j.expiry_date) &&
                !j.is_internship
            ).length;
            const companyActiveInterns = jobs.filter(
              (j) =>
                j.company_id === c.company_id &&
                !j.is_archived &&
                !isJobExpired(j.expiry_date) &&
                j.is_internship
            ).length;
            return (
              <div
                key={c.company_id}
                onClick={() => onOpenCompany(c.company_id)}
                className="neon-card card-interactive flex h-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <CompanyLogo company={c} />
                    <CompanyVerificationBadge status={c.verified_status} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{c.name}</h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {c.industry} · {c.headquarters}
                    </p>
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {c.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold">
                    <span className="status-sky rounded-md px-2.5 py-0.5 font-mono-num">
                      {companyActiveJobs} Job{companyActiveJobs === 1 ? '' : 's'}
                    </span>
                    <span className="status-accent rounded-md px-2.5 py-0.5 font-mono-num">
                      {companyActiveInterns} Internship{companyActiveInterns === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-color)] pt-3 text-xs">
                  <span className="font-mono-num truncate text-[11px] font-medium text-[var(--text-secondary)]">
                    {c.domain}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenCompany(c.company_id);
                    }}
                    className="btn-secondary shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-bold"
                  >
                    View Company →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function CompanyProfilePage({
  company,
  jobs,
  companies,
  applications,
  student,
  savedIds,
  onToggleSave,
  onBack,
  onOpenOpportunity,
  onApply,
}) {
  const enriched = useEnriched(jobs, companies, applications, student);
  if (!company) return null;
  const companyJobs = enriched.filter((j) => j.company_id === company.company_id && !j.expired);

  return (
    <div className="space-y-6 pb-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Companies
      </button>

      <div className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-color)] pb-6">
          <div className="flex items-start gap-4">
            <CompanyLogo company={company} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold text-[var(--text-main)] sm:text-3xl">
                  {company.name}
                </h1>
                <CompanyVerificationBadge status={company.verified_status} />
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {company.industry} · {company.headquarters} · {company.company_size || 'Growth Stage'}
              </p>
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline"
              >
                <Globe className="h-3.5 w-3.5" /> {company.domain}
              </a>
            </div>
          </div>
          <span className="status-accent rounded-xl px-4 py-2 text-xs font-bold">
            {companyJobs.length} Active Openings
          </span>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[var(--text-main)]">{company.description}</p>

        {company.trust_metrics && (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
              <p className="text-[11px] text-[var(--text-secondary)]">Response Rate</p>
              <p className="font-mono-num mt-1 font-display text-xl font-extrabold text-[var(--accent-text)]">
                {company.trust_metrics.response_rate}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
              <p className="text-[11px] text-[var(--text-secondary)]">Avg Review</p>
              <p className="font-mono-num mt-1 font-display text-xl font-extrabold text-[var(--text-main)]">
                {company.trust_metrics.avg_review_days}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
              <p className="text-[11px] text-[var(--text-secondary)]">Quarter Hires</p>
              <p className="font-mono-num mt-1 font-display text-xl font-extrabold text-[var(--text-main)]">
                {company.trust_metrics.hires_this_quarter}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
              <p className="text-[11px] text-[var(--text-secondary)]">DNS Audit</p>
              <p className="mt-1 font-display text-sm font-extrabold text-[var(--text-main)]">
                {company.trust_metrics.domain_dns_match ? '✓ Verified' : '⚠ Failed'}
              </p>
            </div>
          </div>
        )}
      </div>

      <h2 className="font-display text-xl font-extrabold text-[var(--text-main)]">
        Available Opportunities at {company.name}
      </h2>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {companyJobs.map((job) => (
          <OpportunityCard
            key={job.job_id}
            job={job}
            isSaved={savedIds.includes(job.job_id)}
            onToggleSave={onToggleSave}
            onOpen={onOpenOpportunity}
            onApply={onApply}
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 5 & 6. DEDICATED JOB DETAILS & INTERNSHIP DETAILS PAGE
 * ========================================================================== */
export function OpportunityDetailsPage({
  jobId,
  student,
  companies,
  jobs,
  applications,
  savedIds,
  onToggleSave,
  onApply,
  onReportJob,
  onOpenCompany,
  onBack,
  onNotify,
}) {
  const enriched = useEnriched(jobs, companies, applications, student);
  const job = enriched.find((j) => j.job_id === jobId);
  if (!job) return null;

  const isSaved = savedIds.includes(job.job_id);

  return (
    <div className="space-y-6 pb-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to {job.is_internship ? 'Internships' : 'Jobs'}
      </button>

      {job.expired && (
        <div className="status-red flex items-center gap-3 rounded-2xl px-5 py-3.5 text-xs font-semibold">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          This listing expired on {job.expiry_date}. Applications are automatically disabled by Expired Job Detection.
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        {/* Left: Complete Role Information */}
        <div className="glass-panel space-y-6 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-color)] pb-5">
            <div className="flex items-start gap-4">
              <CompanyLogo company={job.company} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="status-accent rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase">
                    {job.is_internship ? 'Internship Details' : 'Job Details'}
                  </span>
                  {job.is_unpaid && (
                    <span className="status-amber rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase">
                      Unpaid Fellowship
                    </span>
                  )}
                  <WorkModeBadge mode={job.work_mode} />
                  <CompanyVerificationBadge status={job.company?.verified_status} />
                </div>
                <h1 className="mt-2 font-display text-2xl font-extrabold text-[var(--text-main)] sm:text-3xl">
                  {job.title}
                </h1>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
                  <button
                    type="button"
                    onClick={() => onOpenCompany(job.company_id)}
                    className="font-bold text-[var(--accent-text)] hover:underline"
                  >
                    {job.company?.name}
                  </button>
                  <LocationChip city={job.city} district={job.district} />
                  <span>{job.experience_level}</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleSave(job.job_id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                isSaved
                  ? 'border-[var(--accent)] bg-[var(--accent-soft-bg)] text-[var(--accent-text)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-main)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" /> {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Overview
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-main)]">{job.description}</p>
          </div>

          {job.responsibilities?.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Key Responsibilities
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-main)]">
                {job.responsibilities.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {job.requirements?.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Requirements
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-main)]">
                {job.requirements.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Transparency & Conditions */}
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase text-[var(--text-secondary)]">
                {job.is_internship ? 'Stipend / Status' : 'Compensation'}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[var(--text-main)]">{job.stipend}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase text-[var(--text-secondary)]">Duration</p>
              <p className="mt-0.5 text-sm font-bold text-[var(--text-main)]">{job.duration}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase text-[var(--text-secondary)]">Mentorship</p>
              <p className="mt-0.5 text-sm font-bold text-[var(--text-main)]">
                {job.mentorship?.available ? job.mentorship.mentor_role : 'Standard Onboarding'}
              </p>
            </div>
          </div>
          {job.mentorship?.details && (
            <p className="text-xs text-[var(--text-secondary)]">
              <strong className="text-[var(--text-main)]">Conditions &amp; Mentorship:</strong>{' '}
              {job.mentorship.details}
            </p>
          )}
        </div>

        {/* Right: Eligibility, Skill Gap, Company Info & Apply */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <div className="glass-panel space-y-4 rounded-3xl p-6">
            {job.evaluation ? (
              <>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase text-[var(--accent-text)]">
                      Eligibility &amp; Smart Match
                    </p>
                    <div className="mt-1">
                      <EligibilityBadge isEligible={job.evaluation.isEligible} />
                    </div>
                  </div>
                  <MatchRing percentage={job.evaluation.matchPercentage} size={56} />
                </div>

                <div className="space-y-1 text-xs text-[var(--text-secondary)]">
                  <p>
                    Min CGPA: <strong className="text-[var(--text-main)]">{job.eligibility_criteria.min_cgpa}</strong> ({job.evaluation.cgpaPassed ? 'Met' : 'Below threshold'})
                  </p>
                  <p>
                    Eligible Batches: <strong className="text-[var(--text-main)]">{job.eligibility_criteria.eligible_batches.join(', ')}</strong>
                  </p>
                  <p>
                    Degree: <strong className="text-[var(--text-main)]">{job.eligibility_criteria.degree}</strong>
                  </p>
                  <p>
                    Deadline: <strong className="text-[var(--text-main)]">{job.expiry_date}</strong> ({job.expired ? 'Expired' : `${job.daysLeft}d left`})
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-color)] pt-3">
                  {job.evaluation.matchedSkills.map((s) => (
                    <span key={s} className="status-emerald rounded px-2 py-0.5 text-[11px] font-semibold">
                      ✓ {s}
                    </span>
                  ))}
                  {job.evaluation.missingSkills.map((s) => (
                    <span key={s} className="status-amber rounded px-2 py-0.5 text-[11px] font-semibold">
                      + {s}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-2 text-xs text-[var(--text-secondary)]">
                <p className="text-[11px] font-bold uppercase text-[var(--accent-text)]">
                  Eligibility Requirements
                </p>
                <p>
                  Min CGPA: <strong className="text-[var(--text-main)]">{job.eligibility_criteria.min_cgpa}</strong> · Batches:{' '}
                  <strong className="text-[var(--text-main)]">{job.eligibility_criteria.eligible_batches.join(', ')}</strong>
                </p>
                <p>
                  Deadline: <strong className="text-[var(--text-main)]">{job.expiry_date}</strong> ({job.expired ? 'Expired' : `${job.daysLeft}d left`})
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {job.skills_required.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-main)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {job.application ? (
              <div className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 text-xs font-semibold">
                <span>Application Status:</span>
                <ApplicationStatusPill status={job.application.status} />
              </div>
            ) : (
              <button
                type="button"
                disabled={job.expired}
                onClick={() => onApply(job)}
                className="btn-accent btn-press w-full rounded-xl py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-50"
              >
                {job.expired ? 'Application Closed (Expired)' : 'Apply Now'}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onReportJob(job.job_id);
                onNotify?.('Report submitted for admin trust moderation.');
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-color)] py-2 text-xs font-semibold text-[var(--text-secondary)] hover:border-red-400 hover:text-red-400"
            >
              <Flag className="h-3.5 w-3.5" /> Report Suspicious Listing ({job.reported_count})
            </button>
          </div>

          {job.company && (
            <div className="space-y-3 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-[var(--text-secondary)]">
                  Company Trust Profile
                </span>
                <CompanyVerificationBadge status={job.company.verified_status} compact />
              </div>
              <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                {job.company.name}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {job.company.description}
              </p>
              <button
                type="button"
                onClick={() => onOpenCompany(job.company_id)}
                className="text-xs font-bold text-[var(--accent-text)] hover:underline"
              >
                View Full Company Profile →
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. ABOUT US, CAREER TOOLS, 9. CONTACT US & LEGAL PAGES
 * ========================================================================== */
export function AboutUsPage({ onNavigate }) {
  return (
    <div className="space-y-10 pb-8">
      {/* Asymmetric Editorial Split Intro */}
      <section className="glass-panel grid grid-cols-1 gap-8 rounded-3xl p-7 sm:p-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="space-y-4">
          <span className="status-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" /> About Thiran X
          </span>
          <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Built to make hiring <span className="text-gradient-brand">transparent &amp; fair.</span>
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Thiran X was created to eliminate fake job listings, expired openings, vague unpaid internships, and black-box application statuses—uniting students, recruiters, and verification admins inside one trustworthy career marketplace.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('jobs')}
              className="btn-accent btn-press inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
            >
              Explore Open Roles <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-2.5 text-xs font-semibold text-white hover:border-[var(--accent)]"
            >
              Contact Support
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
            The Thiran X Guarantee
          </p>
          {[
            'Zero registration-fee or deposit-seeking scams',
            'Automatic deadline closure on expired roles',
            'Explicit stipend vs unpaid internship labeling',
            'Real-time 5-stage candidate status visibility',
          ].map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-xs text-slate-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6 sm:p-7">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#00BFFF]">
            Our Mission
          </span>
          <h2 className="mt-1.5 font-display text-xl font-bold text-white">
            Eliminate opaque hiring for students &amp; freshers
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Empower early-career talent with verified employers, automated expiry detection, transparent stipend terms, and honest skill-match clarity on every opening.
          </p>
        </div>
        <div className="glass-panel rounded-3xl p-6 sm:p-7">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#E02BFF]">
            Our Vision
          </span>
          <h2 className="mt-1.5 font-display text-xl font-bold text-white">
            A trusted career launchpad powered by skill truth
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Connect campuses, emerging engineering hubs, and high-growth companies on one accountable portal where skill readiness—not luck—drives interviews.
          </p>
        </div>
      </section>

      {/* 3 Audience Pillar Cards */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            icon: GraduationCap,
            title: 'For Students & Freshers',
            body: 'Check CGPA and batch eligibility upfront, close skill gaps with guided learning suggestions, track live hiring stages, and explore nearby city & district opportunities.',
            ring: 'border-sky-400/50 bg-sky-500/15 text-sky-400',
          },
          {
            icon: Briefcase,
            title: 'For Recruiters & Companies',
            body: 'Publish structured openings with clear compensation, review skill-matched candidate profiles, and manage 5-stage hiring pipelines in one ATS workspace.',
            ring: 'border-violet-400/50 bg-violet-500/15 text-violet-300',
          },
          {
            icon: ShieldCheck,
            title: 'Admin Trust & Compliance',
            body: 'Audit employer corporate domains, automatically archive expired listings, monitor community reports, and curate verified opportunity categories.',
            ring: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-400',
          },
        ].map(({ icon: Icon, title, body, ring }) => (
          <div
            key={title}
            className="card-interactive flex h-full flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
          >
            <div>
              <div className={`flex h-11 w-11 items-center justify-center rounded-full border ${ring}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">{title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 4-Step Editorial Flow */}
      <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
            How Thiran X Works
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            Four Steps from Profile to Offer
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: '01', title: 'Build Profile', desc: 'Add CGPA, graduation batch, city, and core technical skills.' },
            { step: '02', title: 'Verify Match', desc: 'See 0–100% skill compatibility & instant eligibility status.' },
            { step: '03', title: 'Apply Safely', desc: 'Apply only to verified, active, deadline-checked roles.' },
            { step: '04', title: 'Track Live', desc: 'Follow updates from Applied through Interview and Offer.' },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
            >
              <span className="font-mono-num text-xs font-bold text-[var(--accent-text)]">
                STEP {s.step}
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold text-white">{s.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function CareerToolsPage({ onNavigate, session }) {
  const bentoFeatures = [
    {
      icon: ShieldCheck,
      title: '1. Verified Opportunities + Company Trust',
      tag: 'Trust & Safety',
      desc: 'Admin-audited corporate domains, DNS checks, and employer response metrics protect candidates from unverified or deposit-seeking postings.',
      target: 'companies',
      span: 'md:col-span-3',
      highlight: true,
      ring: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-400',
    },
    {
      icon: Target,
      title: '3. Eligibility Checker + Smart Matching',
      tag: '0–100% Scoring',
      desc: 'Compares your CGPA, batch year, and technical stack against role requirements before you spend time applying.',
      target: 'jobs',
      span: 'md:col-span-3',
      highlight: true,
      ring: 'border-sky-400/50 bg-sky-500/15 text-sky-400',
    },
    {
      icon: Clock,
      title: '2. Expired Job Detection',
      tag: 'Auto-Guard',
      desc: 'Automatically flags past-deadline roles and disables submissions so you never apply to dead listings.',
      target: 'jobs',
      span: 'md:col-span-2',
      ring: 'border-rose-400/50 bg-rose-500/15 text-rose-400',
    },
    {
      icon: TrendingUp,
      title: '4. Real-Time Application Tracker',
      tag: '5 Live Stages',
      desc: 'Follow every application across Applied, Shortlisted, Interview, Offer, and Rejected.',
      target: session?.role === 'student' ? 'student-portal' : 'login',
      span: 'md:col-span-2',
      ring: 'border-violet-400/50 bg-violet-500/15 text-violet-300',
    },
    {
      icon: GraduationCap,
      title: '5. Internship Transparency',
      tag: 'Stipend Clarity',
      desc: 'Explicit Paid vs Unpaid fellowship badges, duration, work mode, and mentor details on every internship.',
      target: 'internships',
      span: 'md:col-span-2',
      ring: 'border-amber-400/50 bg-amber-500/15 text-amber-300',
    },
    {
      icon: Sparkles,
      title: '6. Skill Gap Analyzer + Resume Improvement',
      tag: 'Career Readiness',
      desc: 'Spot exact missing skills for target engineering roles and receive tailored resume keywords & project recommendations.',
      target: session?.role === 'student' ? 'student-portal' : 'login',
      span: 'md:col-span-3',
      ring: 'border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-300',
    },
    {
      icon: Radar,
      title: '7. Local Opportunity Finder',
      tag: 'City & District Radar',
      desc: 'Discover verified nearby jobs and internships filtered by city, district, and hybrid/on-site work mode.',
      target: session?.role === 'student' ? 'student-portal' : 'jobs',
      span: 'md:col-span-3',
      ring: 'border-cyan-400/50 bg-cyan-500/15 text-cyan-300',
    },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Split Bento Header */}
      <section className="glass-panel flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:flex-row lg:items-center">
        <div className="space-y-2">
          <span className="status-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" /> Built-In Intelligence
          </span>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Seven Smart <span className="text-gradient-brand">Career Tools</span>
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
            Every core transparency, trust-verification, and career-readiness workflow integrated seamlessly into Thiran X.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate(session?.role ? `${session.role}-portal` : 'login')}
          className="btn-accent btn-press inline-flex shrink-0 items-center gap-2 self-start rounded-full px-6 py-3 text-xs font-bold lg:self-auto"
        >
          {session?.role ? `Open ${session.role} Portal` : 'Sign In to Use Tools'}{' '}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
        {bentoFeatures.map(({ icon: Icon, title, tag, desc, target, span, highlight, ring }) => (
          <div
            key={title}
            className={`card-interactive flex h-full flex-col justify-between rounded-3xl border p-6 hover:border-[var(--accent)] ${span} ${
              highlight
                ? 'border-violet-500/35 bg-[var(--bg-card)]'
                : 'border-[var(--border-color)] bg-[var(--bg-secondary)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className={`flex h-11 w-11 items-center justify-center rounded-full border ${ring}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {tag}
                </span>
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-white">{title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{desc}</p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(target)}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-text)] hover:underline"
            >
              Launch Tool <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactUsPage({ onSubmitContact }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    onSubmitContact({
      message_id: `msg-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || 'General Inquiry',
      message: message.trim(),
    });
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-[var(--text-main)]">
          Contact <span className="text-[var(--accent-text)]">Thiran X</span>
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Questions about company verification, student accounts, or recruiter onboarding? Reach our support desk.
        </p>
      </div>

      {sent && (
        <div className="status-emerald flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold">
          <CheckCircle2 className="h-4 w-4" /> Your inquiry has been recorded. Our verification desk will respond shortly.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)]">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)]">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)]">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Company verification / Support inquiry"
            className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)]">Message</label>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="btn-accent btn-press inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          <Send className="h-4 w-4" /> Send Message
        </button>
      </form>
    </div>
  );
}

export function LegalPage({ type }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="mx-auto max-w-3xl space-y-5 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8">
      <h1 className="font-display text-2xl font-extrabold text-[var(--text-main)]">
        {isPrivacy ? 'Thiran X Privacy Policy' : 'Thiran X Terms and Conditions'}
      </h1>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        {isPrivacy
          ? 'Thiran X collects only academic profile, skill, and application data explicitly shared by candidates for eligibility checks and employer matching. Passwords are stored using salted cryptographic hashes, and unverified third-party domains are screened before publication.'
          : 'All recruiters publishing openings on Thiran X must represent genuine corporate domains, disclose accurate stipend or unpaid internship conditions, and honor posted deadlines. Fraudulent or deposit-seeking postings are immediately suspended by Admin moderation.'}
      </p>
    </div>
  );
}
