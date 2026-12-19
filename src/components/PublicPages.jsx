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
  Target,
  TrendingUp,
  Users,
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
    onLaunchSearch({ query, location: locationFilter, category: 'all' });
  };

  return (
    <div className="space-y-12 pb-10">
      {/* HERO SECTION */}
      <section className="panel-enter relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-10 lg:p-12">

        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-6">
            <span className="status-accent inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="h-3.5 w-3.5" /> Verified Career Marketplace
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[var(--text-main)] sm:text-5xl lg:text-6xl">
              Your Success <span className="text-[var(--accent-text)]">Starts Here.</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Discover the best jobs, internships and career opportunities from top companies, all in one place.
            </p>

            {/* LARGE SEARCH BAR */}
            <form
              onSubmit={handleHeroSearch}
              className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-2.5 shadow-lg sm:grid-cols-[1.5fr_1fr_auto]"
            >
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Role, skills, or company..."
                  className="w-full rounded-xl border border-transparent bg-[var(--bg-input)] py-3 pr-3 pl-10 text-sm text-[var(--text-main)] placeholder-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <div className="relative">
                <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  placeholder="City or district..."
                  className="w-full rounded-xl border border-transparent bg-[var(--bg-input)] py-3 pr-3 pl-10 text-sm text-[var(--text-main)] placeholder-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="btn-accent btn-press inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
              >
                Search <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
              <span>Popular:</span>
              {['Python', 'React.js', 'AI & ML', 'Bengaluru', 'Remote'].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onLaunchSearch({ query: tag, location: '', category: 'all' })}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Right Highlight Visual + Statistics */}
          <div className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-md">
            <div className="flex items-center gap-4">
              <img
                src="/images/hero-talent.jpg"
                alt="WINORA verified talent"
                className="h-20 w-20 shrink-0 rounded-2xl border border-[var(--border-color)] object-cover object-top"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
                  Smart Opportunity Matching
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[var(--text-main)]">
                  Built for Genuine Hiring
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Verified employers, transparent stipends, auto-archived expired posts.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-color)] pt-4">
              <div className="rounded-xl bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono-num font-display text-2xl font-extrabold text-[var(--accent-text)]">
                  {activeRoles.length}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Active Roles</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono-num font-display text-2xl font-extrabold text-[var(--text-main)]">
                  {trustedCompanies.length}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Verified Companies</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono-num font-display text-2xl font-extrabold text-[var(--text-main)]">
                  {activeRoles.filter((j) => j.is_internship).length}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Internships Live</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono-num font-display text-2xl font-extrabold text-[var(--text-main)]">
                  7
                </p>
                <p className="text-xs text-[var(--text-secondary)]">Smart Career Tools</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-main)]">
              Popular Categories
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Jump straight into curated openings by domain.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            All Categories →
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = activeRoles.filter((j) => j.category === cat.name).length;
            return (
              <button
                key={cat.category_id}
                type="button"
                onClick={() => onLaunchSearch({ query: '', location: '', category: cat.name })}
                className="card-interactive flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-left hover:border-[var(--accent)]"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{cat.description}</p>
                </div>
                <span className="status-accent shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold">
                  {count} roles
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED OPPORTUNITIES */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-main)]">
              Featured Opportunities
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Hand-picked verified openings with strong compensation and mentorship.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            Explore All →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featured.map((job) => (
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

      {/* LATEST JOBS & LATEST INTERNSHIPS */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Latest Jobs */}
        <div className="space-y-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-extrabold text-[var(--text-main)]">
              Latest Jobs
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('jobs')}
              className="text-xs font-bold text-[var(--accent-text)] hover:underline"
            >
              View All Jobs →
            </button>
          </div>
          <div className="space-y-3">
            {latestJobs.map((job) => (
              <CompactRowCard
                key={job.job_id}
                job={job}
                onOpen={onOpenOpportunity}
                onApply={onApply}
              />
            ))}
          </div>
        </div>

        {/* Latest Internships */}
        <div className="space-y-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-extrabold text-[var(--text-main)]">
              Latest Internships
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('internships')}
              className="text-xs font-bold text-[var(--accent-text)] hover:underline"
            >
              View All Internships →
            </button>
          </div>
          <div className="space-y-3">
            {latestInternships.map((job) => (
              <CompactRowCard
                key={job.job_id}
                job={job}
                onOpen={onOpenOpportunity}
                onApply={onApply}
              />
            ))}
          </div>
        </div>
      </section>

      {/* RECOMMENDED OPPORTUNITIES */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)]">
              Smart Matching Engine
            </p>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-main)]">
              Recommended Opportunities
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('career-tools')}
            className="text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            See How Matching Works →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {recommended.map((job) => (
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

      {/* TRUSTED COMPANIES */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-main)]">
              Trusted Companies
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Verified domains, fast recruiter response rates, and transparent hiring records.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="text-xs font-bold text-[var(--accent-text)] hover:underline"
          >
            All Companies →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustedCompanies.map((comp) => {
            const count = activeRoles.filter((j) => j.company_id === comp.company_id).length;
            return (
              <button
                key={comp.company_id}
                type="button"
                onClick={() => onOpenCompany(comp.company_id)}
                className="card-interactive flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-left hover:border-[var(--accent)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <CompanyLogo company={comp} />
                    <CompanyVerificationBadge status={comp.verified_status} compact />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                      {comp.name}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">{comp.industry}</p>
                  </div>
                </div>
                <p className="mt-4 border-t border-[var(--border-color)] pt-3 text-xs font-bold text-[var(--accent-text)]">
                  {count} Active Role{count === 1 ? '' : 's'} →
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* Reusable Rich Card */
function OpportunityCard({ job, isSaved, onToggleSave, onOpen, onApply }) {
  return (
    <article
      onClick={() => onOpen(job)}
      className="card-interactive flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 hover:border-[var(--accent)]"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <CompanyLogo company={job.company} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="status-accent rounded px-2 py-0.5 text-[10px] font-bold uppercase">
                  {job.is_internship ? 'Internship' : 'Full-Time'}
                </span>
                {job.is_unpaid && (
                  <span className="status-amber rounded px-2 py-0.5 text-[10px] font-bold uppercase">
                    Unpaid
                  </span>
                )}
              </div>
              <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-[var(--text-main)]">
                {job.title}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                <span className="truncate font-medium text-[var(--text-main)]">
                  {job.company?.name}
                </span>
                <CompanyVerificationBadge status={job.company?.verified_status} compact />
              </div>
            </div>
          </div>
          {job.evaluation && <MatchRing percentage={job.evaluation.matchPercentage} size={40} />}
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
          {job.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {job.skills_required.slice(0, 3).map((sk) => (
            <span
              key={sk}
              className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-main)]"
            >
              {sk}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-3 border-t border-[var(--border-color)] pt-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--text-main)]">{job.stipend}</span>
          <LocationChip city={job.city} district={job.district} />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(job.job_id);
            }}
            aria-label="Save opportunity"
            className={`rounded-xl border p-2.5 transition-colors ${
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
            className="flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent)]"
          >
            Details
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
              className="btn-accent btn-press flex-1 rounded-xl py-2 text-xs font-bold disabled:opacity-50"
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
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [hideExpired, setHideExpired] = useState(true);

  useEffect(() => {
    if (!initialFilters) return;
    setQuery(initialFilters.query || '');
    setLocationFilter(initialFilters.location || '');
    setCategoryFilter(initialFilters.category || 'all');
  }, [initialFilters]);

  const enriched = useEnriched(jobs, companies, applications, student);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const loc = locationFilter.trim().toLowerCase();
    const cat = (categoryFilter || 'all').toLowerCase();
    return enriched
      .filter((j) => !j.is_internship)
      .filter((j) => {
        if (hideExpired && j.expired) return false;
        if (verifiedOnly && j.company?.verified_status !== 'verified') return false;
        if (cat !== 'all' && j.category !== categoryFilter) return false;
        if (workModeFilter !== 'all' && j.work_mode !== workModeFilter) return false;
        if (loc && !`${j.city} ${j.district}`.toLowerCase().includes(loc)) return false;
        if (q) {
          const hay = [j.title, j.description, j.company?.name, ...j.skills_required]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }, [enriched, query, locationFilter, categoryFilter, workModeFilter, verifiedOnly, hideExpired]);

  return (
    <div className="space-y-6 pb-10">
      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-[var(--text-main)]">
          Explore <span className="text-[var(--accent-text)]">Jobs</span>
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Full-time graduate and early-career engineering roles with verified companies and salary clarity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_1fr] lg:items-start">
        <aside className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 lg:sticky lg:top-20">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[var(--text-main)]">
              <Filter className="h-3.5 w-3.5 text-[var(--accent-text)]" /> Filters
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setLocationFilter('');
                setCategoryFilter('all');
                setWorkModeFilter('all');
                setVerifiedOnly(false);
                setHideExpired(true);
              }}
              className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
            >
              Reset
            </button>
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Keyword or skill..."
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          />
          <input
            type="text"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            placeholder="City or district..."
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.category_id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={workModeFilter}
            onChange={(e) => setWorkModeFilter(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="all">All Work Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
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
        </aside>

        <div className="space-y-4">
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            Showing <strong className="text-[var(--text-main)]">{filtered.length}</strong> jobs
          </p>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--bg-card)] p-10 text-center text-xs text-[var(--text-secondary)]">
              No job opportunities match your current filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filtered.map((job) => (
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
          )}
        </div>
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
  onToggleSave,
  onOpenOpportunity,
  onApply,
}) {
  const [query, setQuery] = useState('');
  const [stipendType, setStipendType] = useState('all'); // all | paid | unpaid
  const [workMode, setWorkMode] = useState('all');
  const [hideExpired, setHideExpired] = useState(true);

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
          const hay = [j.title, j.company?.name, j.city, ...j.skills_required]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }, [enriched, query, stipendType, workMode, hideExpired]);

  return (
    <div className="space-y-6 pb-10">
      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <span className="status-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase">
          <GraduationCap className="h-3.5 w-3.5" /> Internship Transparency
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--text-main)]">
          Explore <span className="text-[var(--accent-text)]">Internships</span>
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Clear stipend or unpaid fellowship indicators, duration, eligibility criteria, mentorship cadence, and application deadlines.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 md:grid-cols-[1.5fr_auto_auto_auto]">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search internship role, skills, or city..."
          className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none sm:text-sm"
        />
        <select
          value={stipendType}
          onChange={(e) => setStipendType(e.target.value)}
          className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
        >
          <option value="all">Paid &amp; Unpaid</option>
          <option value="paid">Paid Stipend Only</option>
          <option value="unpaid">Unpaid Fellowships</option>
        </select>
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
        <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)]">
          <input
            type="checkbox"
            checked={hideExpired}
            onChange={(e) => setHideExpired(e.target.checked)}
            className="accent-[var(--accent)]"
          />
          Hide Expired
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {internships.map((intern) => (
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

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[var(--text-main)]">
            Companies &amp; <span className="text-[var(--accent-text)]">Trust Profiles</span>
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Verify company authenticity, response metrics, and open roles before applying.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company..."
            className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          />
          <select
            value={trust}
            onChange={(e) => setTrust(e.target.value)}
            className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="verified">Verified Only</option>
            <option value="pending">Pending Audit</option>
            <option value="flagged">Flagged</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => {
          const openRoles = jobs.filter(
            (j) => j.company_id === c.company_id && !j.is_archived && !isJobExpired(j.expiry_date)
          ).length;
          return (
            <button
              key={c.company_id}
              type="button"
              onClick={() => onOpenCompany(c.company_id)}
              className="card-interactive flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 text-left hover:border-[var(--accent)]"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <CompanyLogo company={c} />
                  <CompanyVerificationBadge status={c.verified_status} />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--text-main)]">{c.name}</h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {c.industry} · {c.headquarters}
                  </p>
                </div>
                <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {c.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">{c.domain}</span>
                <span className="font-bold text-[var(--accent-text)]">
                  {openRoles} open role{openRoles === 1 ? '' : 's'} →
                </span>
              </div>
            </button>
          );
        })}
      </div>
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

      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8">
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
        <div className="space-y-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8">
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
        <aside className="space-y-5">
          <div className="space-y-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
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
    <div className="space-y-8 pb-10">
      <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-8 sm:p-10">
        <span className="status-accent rounded-full px-3 py-1 text-xs font-bold uppercase">
          About WINORA
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[var(--text-main)] sm:text-4xl">
          Your Success <span className="text-[var(--accent-text)]">Starts Here.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          WINORA was built to eliminate fake job listings, expired openings, vague unpaid internships, and black-box application statuses—connecting students, freshers, recruiters, and administrators inside one verified marketplace.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            title: 'For Students & Freshers',
            body: 'Check CGPA/batch eligibility upfront, analyze skill gaps, track real-time status updates, and discover local district opportunities.',
          },
          {
            title: 'For Recruiters & Companies',
            body: 'Publish structured roles with transparent stipend and mentorship terms and review skill-matched candidate pipelines.',
          },
          {
            title: 'Admin Trust & Compliance',
            body: 'Audit employer domains, archive expired listings automatically, and act on community reports to keep the ecosystem trustworthy.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
          >
            <h2 className="font-display text-lg font-bold text-[var(--text-main)]">{card.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{card.body}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate('jobs')}
          className="btn-accent rounded-xl px-5 py-2.5 text-xs font-bold"
        >
          Explore Open Roles
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-semibold text-[var(--text-main)]"
        >
          Contact Support
        </button>
      </div>
    </div>
  );
}

export function CareerToolsPage({ onNavigate, session }) {
  const features = [
    { icon: ShieldCheck, title: '1. Verified Opportunities + Company Trust', desc: 'Admin-audited corporate domains and response metrics prevent fraudulent listings.', target: 'companies' },
    { icon: Clock, title: '2. Expired Job Detection', desc: 'Automatically flags and prevents applications to past-deadline opportunities.', target: 'jobs' },
    { icon: Target, title: '3. Eligibility Checker + Smart Matching', desc: 'Scores CGPA, batch, location, and skills (0–100%) before applying.', target: 'jobs' },
    { icon: TrendingUp, title: '4. Real-Time Application Tracker', desc: 'Live updates across Applied, Under Review, Shortlisted, Interview, Selected, and Rejected.', target: session?.role === 'student' ? 'student-portal' : 'login' },
    { icon: GraduationCap, title: '5. Internship Transparency', desc: 'Explicit stipend or Unpaid status, duration, work mode, and mentor details.', target: 'internships' },
    { icon: Sparkles, title: '6. Skill Gap Analyzer + Resume Improvement', desc: 'Compares your profile against target roles and suggests learning paths & resume keywords.', target: session?.role === 'student' ? 'student-portal' : 'login' },
    { icon: Radar, title: '7. Local Opportunity Finder', desc: 'Discovers nearby jobs and internships filtered by city, district, and work mode.', target: session?.role === 'student' ? 'student-portal' : 'jobs' },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <h1 className="font-display text-3xl font-extrabold text-[var(--text-main)]">
          Seven Smart <span className="text-[var(--accent-text)]">Career Tools</span>
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Every core transparency and career-readiness workflow integrated into WINORA.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, desc, target }) => (
          <div
            key={title}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-base font-bold text-[var(--text-main)]">{title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{desc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(target)}
              className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-text)] hover:underline"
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
          Contact <span className="text-[var(--accent-text)]">WINORA</span>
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
        {isPrivacy ? 'WINORA Privacy Policy' : 'WINORA Terms and Conditions'}
      </h1>
      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        {isPrivacy
          ? 'WINORA collects only academic profile, skill, and application data explicitly shared by candidates for eligibility checks and employer matching. Passwords are stored using salted cryptographic hashes, and unverified third-party domains are screened before publication.'
          : 'All recruiters publishing openings on WINORA must represent genuine corporate domains, disclose accurate stipend or unpaid internship conditions, and honor posted deadlines. Fraudulent or deposit-seeking postings are immediately suspended by Admin moderation.'}
      </p>
    </div>
  );
}
