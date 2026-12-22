import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Monitor,
  Play,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  Users,
  X,
  Zap,
} from 'lucide-react';

const WORK_MODES = [
  { id: 'Remote', label: 'Remote', icon: Monitor },
  { id: 'Hybrid', label: 'Hybrid', icon: Users },
  { id: 'On-site', label: 'On-site', icon: Building2 },
];

const AVATARS = [
  { src: '/images/linen-avatar-1.webp', alt: 'THIRAN X member Priya' },
  { src: '/images/linen-avatar-2.webp', alt: 'THIRAN X member Arjun' },
  { src: '/images/linen-avatar-3.webp', alt: 'THIRAN X member Meera' },
  { src: '/images/linen-avatar-4.webp', alt: 'THIRAN X member Rohan' },
];

export default function LandingHome({
  session,
  onLogout,
  onNavigate,
  onLaunchSearch,
}) {
  const [query, setQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [workMode, setWorkMode] = useState('Remote');
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    onLaunchSearch({
      query: query.trim(),
      location: locationFilter.trim(),
      category: 'all',
      type: query.toLowerCase().includes('intern') ? 'internship' : 'job',
      workMode: workMode || 'all',
    });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#F4F0FD] via-[#ECEEFE] to-[#E2E6FE] text-[#0F172A] lg:flex lg:items-center lg:justify-center">
      {/* Desktop: exact 1440x1024 proportioned stage matching Linen reference; Mobile/Tablet: vertical flow */}
      <div className="relative mx-auto w-full max-w-[1440px] lg:aspect-[1440/1024] lg:overflow-hidden">
        {/* High-resolution Linen-generated isolated 3D Portal Scene */}
        <img
          src="/images/linen-hero-portal.webp"
          alt="Young seeker running up glowing EXPLORE LEARN APPLY GROW steps into a futuristic THIRAN X portal"
          aria-hidden="true"
          decoding="async"
          className="pointer-events-none hidden h-full w-full select-none object-cover object-center lg:block"
        />

        {/* Soft left atmospheric wash to guarantee crisp typography contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] bg-gradient-to-r from-[#F3EFFE]/72 via-[#EEF0FE]/45 to-transparent lg:block"
        />

        {/* 1. FLOATING ROUNDED NAVIGATION BAR */}
        <header className="relative z-30 px-4 pt-4 sm:px-6 lg:absolute lg:top-[2.15%] lg:right-[2.5%] lg:left-[2.5%] lg:p-0">
          <div className="flex items-center justify-between rounded-full border border-white/85 bg-white/62 px-5 py-2.5 shadow-[0_12px_32px_-14px_rgba(79,70,229,0.16)] backdrop-blur-xl sm:px-7">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="btn-press flex items-center text-left focus:outline-none"
            >
              <span className="font-display text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-[22px]">
                THIRAN{' '}
                <span className="bg-gradient-to-br from-[#812BFF] via-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent">
                  X
                </span>
              </span>
            </button>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center text-sm font-medium text-[#334155] md:flex"
            >
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="relative px-4 py-1 font-semibold text-[#0F172A] transition-colors hover:text-[#4F46E5] lg:px-5"
              >
                Jobs
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-0 left-3 h-[2px] rounded-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB]"
                />
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-slate-300/85" />
              <button
                type="button"
                onClick={() => onNavigate('internships')}
                className="px-4 py-1 transition-colors hover:text-[#0F172A] lg:px-5"
              >
                Internships
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-slate-300/85" />
              <button
                type="button"
                onClick={() => onNavigate('companies')}
                className="px-4 py-1 transition-colors hover:text-[#0F172A] lg:px-5"
              >
                Companies
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-slate-300/85" />
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-4 py-1 transition-colors hover:text-[#0F172A] lg:px-5"
              >
                About Us
              </button>
            </nav>

            <div className="flex items-center gap-3 sm:gap-5">
              {session ? (
                <div className="hidden items-center gap-2.5 sm:flex">
                  <button
                    type="button"
                    onClick={() => onNavigate(`${session.role}-portal`)}
                    className="btn-press inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_22px_-6px_rgba(79,70,229,0.5)]"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span className="capitalize">{session.role} Portal</span>
                  </button>
                  <button
                    type="button"
                    onClick={onLogout}
                    title="Logout"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/55 bg-white/22 text-slate-700 backdrop-blur-md transition-colors hover:border-red-300 hover:bg-white/40 hover:text-red-500"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="hidden items-center gap-4 sm:flex lg:gap-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="text-sm font-medium text-[#1E293B] transition-colors hover:text-[#4F46E5]"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('signup')}
                    className="btn-press inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#0EA5E9] px-5 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.52)] transition-all hover:brightness-105 sm:text-sm"
                  >
                    Create profile <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/55 bg-white/22 text-[#0F172A] backdrop-blur-md md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="mt-2 rounded-3xl border border-white/65 bg-white/45 p-4 shadow-xl backdrop-blur-2xl md:hidden">
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#0F172A]">
                {['jobs', 'internships', 'companies', 'about'].map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onNavigate(id);
                      setMobileMenuOpen(false);
                    }}
                    className="rounded-xl bg-white/30 px-3 py-2.5 text-left capitalize hover:bg-white/50"
                  >
                    {id === 'about' ? 'About Us' : id}
                  </button>
                ))}
              </div>
              {!session && (
                <div className="mt-3 flex gap-2 border-t border-white/50 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('login');
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 rounded-full border border-white/60 bg-white/35 py-2 text-xs font-semibold text-[#0F172A] backdrop-blur-md"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('signup');
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#0EA5E9] py-2 text-xs font-semibold text-white"
                  >
                    Create profile →
                  </button>
                </div>
              )}
            </div>
          )}
        </header>

        {/* Crisp Interactive Glass Floating Cards & Handwritten Captions (Desktop) */}
        <div className="pointer-events-none hidden lg:block">
          {/* Card 1: Dream Job Loading... */}
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="hero-float-a pointer-events-auto absolute top-[12.2%] left-[50.5%] z-20 w-[212px] rotate-[6deg] cursor-pointer rounded-2xl border border-white/95 bg-white/82 p-3.5 text-left shadow-[0_18px_40px_-14px_rgba(79,70,229,0.26)] backdrop-blur-xl transition-all hover:scale-[1.03] hover:bg-white/92"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] text-white shadow-sm">
                <Briefcase className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#0F172A]">Dream Job</p>
                <p className="text-[11px] font-medium text-[#64748B]">Loading...</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-indigo-100">
              <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-[#9333EA] via-[#6366F1] to-[#0EA5E9]" />
            </div>
          </button>

          {/* Portal script: A Brighter You ♥ */}
          <div className="absolute top-[22.2%] left-[78.2%] z-20 -rotate-6 text-center">
            <p className="font-script text-[28px] font-bold leading-[0.95] text-[#1E1B4B]/90">
              A Brighter
              <br />
              You
            </p>
            <Heart className="mx-auto mt-1 h-4 w-4 text-[#9333EA]" strokeWidth={2.2} />
          </div>

          {/* Card 2: Skill Up Every Day */}
          <button
            type="button"
            onClick={() => onNavigate('career-tools')}
            className="hero-float-b pointer-events-auto absolute top-[21.5%] right-[2.2%] z-20 flex w-[166px] -rotate-[12deg] cursor-pointer items-center gap-2.5 rounded-2xl border border-white/95 bg-white/84 px-3.5 py-3 text-left shadow-[0_18px_40px_-14px_rgba(79,70,229,0.26)] backdrop-blur-xl transition-all hover:scale-[1.04] hover:bg-white/92"
          >
            <BarChart3 className="h-6 w-6 shrink-0 text-[#4F46E5]" />
            <div className="leading-tight">
              <p className="font-display text-xs font-bold text-[#0F172A]">Skill Up</p>
              <p className="text-[11px] font-medium text-[#475569]">Every Day</p>
            </div>
          </button>

          {/* Card 3: Grow without Limits */}
          <button
            type="button"
            onClick={() => onNavigate('internships')}
            className="hero-float-a pointer-events-auto absolute top-[49.5%] right-[3%] z-20 flex w-[176px] rotate-[4deg] cursor-pointer items-center gap-2.5 rounded-2xl border border-white/95 bg-white/86 px-4 py-3 text-left shadow-[0_18px_40px_-14px_rgba(79,70,229,0.24)] backdrop-blur-xl transition-all hover:scale-[1.04] hover:bg-white/94"
          >
            <Star className="h-6 w-6 shrink-0 fill-[#FACC15] text-[#F59E0B] drop-shadow-xs" />
            <div className="leading-tight">
              <p className="font-display text-xs font-bold text-[#0F172A]">Grow</p>
              <p className="text-[11px] font-medium text-[#475569]">without Limits</p>
            </div>
          </button>

          {/* Handwritten caption: Same You Bigger Opportunities ↗ */}
          <div className="absolute top-[41%] left-[44.4%] z-20 -rotate-12 text-center">
            <p className="font-script text-[22px] font-bold leading-[0.95] text-[#1E1B4B]/85">
              Same You
              <br />
              Bigger Opportunities
            </p>
            <svg viewBox="0 0 40 24" className="absolute -top-3 -right-7 h-6 w-9 text-[#334155]" fill="none" aria-hidden="true">
              <path d="M4 18 Q22 4 36 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M30 4 L37 8 L31 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Handwritten caption bottom-right: Your Next Chapter Starts Here */}
          <div className="absolute right-[3.8%] bottom-[4.2%] z-20 -rotate-12 text-center">
            <svg viewBox="0 0 46 26" className="absolute top-6 -left-11 h-6 w-11 text-[#334155]" fill="none" aria-hidden="true">
              <path d="M42 6 Q20 8 5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M12 19 L4 20 L8 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="font-script text-[25px] font-bold leading-[0.96] text-[#1E1B4B]/90">
              Your
              <br />
              Next Chapter
              <br />
              Starts Here
            </p>
          </div>
        </div>

        {/* 2. LEFT HERO CONTENT */}
        <section className="relative z-20 px-5 pt-7 pb-6 sm:px-8 lg:absolute lg:top-[14.2%] lg:left-[4.7%] lg:w-[44.5%] lg:p-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#334155] shadow-[0_10px_24px_-10px_rgba(79,70,229,0.2)] backdrop-blur-md">
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
              <path
                d="M10 1.5 L11.9 7.4 L17.8 9.2 L11.9 11 L10 17 L8.1 11 L2.2 9.2 L8.1 7.4 Z"
                fill="#6D28D9"
              />
              <circle cx="15.8" cy="4.2" r="1.4" fill="#0EA5E9" />
            </svg>
            <span>MORE THAN JOBS</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0F172A] sm:text-5xl xl:text-[3.55rem]">
            <span className="relative inline-block">
              Find work that
              <svg
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none -top-1 -right-8 hidden h-6 w-6 sm:absolute sm:inline-block"
              >
                <path d="M5 17 L16 5" stroke="#3B82F6" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M10 22 L23 19" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            <span className="relative mr-3 inline-block pb-2 align-baseline">
              <span className="font-brush bg-gradient-to-r from-[#C026D3] via-[#7C3AED] to-[#2563EB] bg-clip-text pr-1 font-normal text-transparent">
                moves you
              </span>
              <svg
                viewBox="0 0 260 18"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 left-0 h-3.5 w-full"
              >
                <defs>
                  <linearGradient id="moves-you-stroke" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D946EF" />
                    <stop offset="50%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 13 C72 4, 175 2, 254 8"
                  stroke="url(#moves-you-stroke)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M150 14 C188 12, 215 12, 232 14"
                  stroke="url(#moves-you-stroke)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>forward.</span>
          </h1>

          <p className="font-serif-editorial mt-4 max-w-[44ch] text-[15px] leading-[1.62] text-[#334155] sm:text-[17px]">
            Discover jobs and internships from trusted companies,
            <br className="hidden xl:inline" /> check your eligibility, and track your applications —
            <br className="hidden xl:inline" /> all in one place.
          </p>

          <div className="mt-6 flex flex-wrap items-center divide-x divide-slate-300/85 text-xs font-medium text-[#1E293B] sm:text-[13px]">
            <div className="flex items-center gap-2.5 pr-4 sm:pr-5">
              <Zap className="h-4 w-4 shrink-0 fill-[#7C3AED] text-[#7C3AED]" />
              <span className="leading-tight">
                Real
                <br />
                Opportunities
              </span>
            </div>
            <div className="flex items-center gap-2.5 px-4 sm:px-5">
              <Users className="h-4 w-4 shrink-0 text-[#1E293B]" />
              <span className="leading-tight">
                Verified
                <br />
                Employers
              </span>
            </div>
            <div className="flex items-center gap-2.5 pl-4 sm:pl-5">
              <BarChart3 className="h-4 w-4 shrink-0 text-[#1E293B]" />
              <span className="leading-tight">
                Track
                <br />
                Your Growth
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('jobs')}
              className="btn-press inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#4F46E5] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(79,70,229,0.52)] transition-all hover:brightness-105"
            >
              Explore opportunities <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setHowItWorksOpen(true)}
              className="btn-press inline-flex items-center gap-2.5 rounded-full border border-slate-300/85 bg-white/76 px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-[0_8px_20px_-8px_rgba(15,23,42,0.12)] backdrop-blur-md transition-colors hover:bg-white/92"
            >
              <Play className="h-3.5 w-3.5 fill-[#4F46E5] text-[#4F46E5]" />
              How it works
            </button>
          </div>

          {/* 4 Standalone High-Res Linen Portrait Avatars + 10K+ Pill */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center">
              {AVATARS.map((av) => (
                <img
                  key={av.src}
                  src={av.src}
                  alt={av.alt}
                  className="-ml-2.5 h-10 w-10 rounded-full object-cover ring-2 ring-white first:ml-0 shadow-xs"
                />
              ))}
              <span className="-ml-2 inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#FBCFE8] to-[#E9D5FF] px-3 text-xs font-extrabold text-[#1E1B4B] ring-2 ring-white shadow-xs">
                10K+
              </span>
            </div>
            <p className="text-xs leading-snug font-medium text-[#475569]">
              Trusted by 10,000+
              <br />
              job seekers worldwide
            </p>
          </div>
        </section>

        {/* Mobile / Tablet 3D Artwork Preview */}
        <div className="px-4 pb-6 sm:px-6 lg:hidden">
          <div className="overflow-hidden rounded-3xl border border-white/90 bg-white/60 shadow-[0_18px_40px_-14px_rgba(79,70,229,0.22)]">
            <img
              src="/images/linen-hero-portal.webp"
              alt="Young runner entering glowing THIRAN X futuristic city portal"
              className="h-[260px] w-full object-cover object-[78%_38%] sm:h-[340px]"
            />
          </div>
        </div>

        {/* BOTTOM SEARCH BAR */}
        <div className="relative z-30 px-4 pb-5 sm:px-6 lg:absolute lg:right-[3.6%] lg:bottom-[12.8%] lg:left-[3.6%] lg:p-0">
          <form
            onSubmit={handleHeroSearch}
            className="rounded-[26px] border border-white/95 bg-white/78 px-4 py-3.5 shadow-[0_22px_50px_-14px_rgba(79,70,229,0.22)] backdrop-blur-xl sm:px-6"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.28fr_1.05fr_1.35fr_auto] lg:items-center lg:gap-0">
              <label className="flex cursor-text items-center gap-3.5 lg:pr-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-[#6D28D9]">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    JOB OR INTERNSHIP
                  </span>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. Software Engineer, Marketing Intern"
                    className="mt-0.5 w-full bg-transparent text-xs font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none sm:text-[13px]"
                  />
                </div>
              </label>

              <label className="flex cursor-text items-center gap-3.5 lg:border-l lg:border-slate-200/90 lg:px-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-[#6D28D9]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    CITY OR DISTRICT
                  </span>
                  <input
                    type="text"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    placeholder="e.g. New York, London"
                    className="mt-0.5 w-full bg-transparent text-xs font-medium text-[#0F172A] placeholder-[#64748B] focus:outline-none sm:text-[13px]"
                  />
                </div>
              </label>

              <div className="flex items-center gap-3.5 lg:border-l lg:border-slate-200/90 lg:px-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-[#6D28D9]">
                  <SlidersHorizontal className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    WORK MODE
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    {WORK_MODES.map(({ id, label, icon: Icon }) => {
                      const active = workMode === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setWorkMode((prev) => (prev === id ? 'all' : id))}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition-all ${
                            active
                              ? 'bg-gradient-to-r from-[#7C3AED] via-[#5B3DF5] to-[#2563EB] text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,0.5)]'
                              : 'border border-slate-200/90 bg-white/85 text-[#1E293B] backdrop-blur-md hover:border-indigo-300 hover:bg-white'
                          }`}
                        >
                          <Icon className="h-3 w-3" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:pl-2">
                <button
                  type="submit"
                  className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(79,70,229,0.52)] transition-all hover:brightness-105 lg:w-auto lg:text-[15px]"
                >
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Bottom Tagline Strip */}
        <div className="relative z-20 px-4 pb-8 text-center lg:absolute lg:bottom-[4.5%] lg:left-[11.2%] lg:p-0 lg:text-left">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#475569] sm:text-[11px]">
            OPPORTUNITY <span className="mx-2.5 text-slate-400">•</span> SKILLS{' '}
            <span className="mx-2.5 text-slate-400">•</span> PEOPLE{' '}
            <span className="mx-2.5 text-slate-400">•</span> A BRIGHTER TOMORROW
          </p>
        </div>
      </div>

      {/* How It Works Modal */}
      {howItWorksOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="How THIRAN X works"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onClick={() => setHowItWorksOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl border border-white/90 bg-white p-6 text-[#0F172A] shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5" /> THIRAN X Platform Guide
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0F172A]">
                  How THIRAN X Moves Your Career Forward
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setHowItWorksOpen(false)}
                aria-label="Close guide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {[
                {
                  step: '01 · EXPLORE',
                  title: 'Verified Employers Only',
                  desc: 'Browse full-time roles and transparent stipends audited by the THIRAN X trust team.',
                  icon: ShieldCheck,
                },
                {
                  step: '02 · CHECK FIT',
                  title: 'Smart Eligibility & Match',
                  desc: 'Instantly view CGPA, batch compatibility, and 0–100% skill fit scores.',
                  icon: Target,
                },
                {
                  step: '03 · UPSKILL',
                  title: 'Skill Gap & Expiry Shield',
                  desc: 'Get resume keyword advice and automatic protection against expired listings.',
                  icon: CalendarClock,
                },
                {
                  step: '04 · TRACK',
                  title: 'Live 5-Stage Tracker',
                  desc: 'Follow every application across Applied, Shortlisted, Interview, and Offer.',
                  icon: CheckCircle2,
                },
              ].map(({ step, title, desc, icon: Icon }) => (
                <div
                  key={step}
                  className="rounded-2xl border border-slate-200 bg-[#F8F9FF] p-4"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-indigo-600">
                    <span>{step}</span>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#0F172A]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setHowItWorksOpen(false);
                  onNavigate('career-tools');
                }}
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Open Career Tools
              </button>
              <button
                type="button"
                onClick={() => {
                  setHowItWorksOpen(false);
                  onNavigate('jobs');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#0EA5E9] px-5 py-2.5 text-xs font-semibold text-white shadow"
              >
                Explore Open Roles <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
