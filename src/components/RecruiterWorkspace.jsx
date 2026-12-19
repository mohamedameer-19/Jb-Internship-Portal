import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  FilePlus2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { APPLICATION_STAGES } from '../data/mockData';
import { evaluateJobMatch } from '../utils/matching';
import { ApplicationStatusPill, CompanyVerificationBadge, MatchRing, WorkModeBadge } from './Badges';

export default function RecruiterWorkspace({
  activeTab,
  onTabChange,
  companies,
  jobs,
  applications,
  onUpdateApplicationStatus,
  onCreateJob,
  onNotify,
}) {
  const [selectedJobFilter, setSelectedJobFilter] = useState('All');
  const [noteDrafts, setNoteDrafts] = useState({});

  // New Job Form State
  const [companyId, setCompanyId] = useState('comp-1');
  const [title, setTitle] = useState('');
  const [isInternship, setIsInternship] = useState(true);
  const [description, setDescription] = useState('');
  const [stipend, setStipend] = useState('₹25,000 / mo');
  const [duration, setDuration] = useState('6 Months');
  const [mentorshipAvailable, setMentorshipAvailable] = useState(true);
  const [mentorRole, setMentorRole] = useState('Senior Software Engineer');
  const [mentorCadence, setMentorCadence] = useState('Weekly 1:1 code reviews');
  const [minCgpa, setMinCgpa] = useState('7.5');
  const [batchesText, setBatchesText] = useState('2026, 2027');
  const [skillsText, setSkillsText] = useState('React.js, Tailwind CSS, TypeScript, REST APIs');
  const [workMode, setWorkMode] = useState('Hybrid');
  const [city, setCity] = useState('Chennai');
  const [district, setDistrict] = useState('Chennai');
  const [expiryDate, setExpiryDate] = useState('2027-01-15');

  const recruiterCompanies = companies.filter((c) => c.verified_status !== 'flagged');
  const activeCompany = companies.find((c) => c.company_id === companyId) || companies[0];

  const jobMap = useMemo(() => {
    const map = {};
    for (const j of jobs) map[j.job_id] = j;
    return map;
  }, [jobs]);

  const companyMap = useMemo(() => {
    const map = {};
    for (const c of companies) map[c.company_id] = c;
    return map;
  }, [companies]);

  const enrichedApps = useMemo(() => {
    return applications
      .map((app) => {
        const job = jobMap[app.job_id];
        const company = job ? companyMap[job.company_id] : null;
        const syntheticStudent = {
          cgpa: app.student_cgpa,
          batch: app.student_batch,
          skills: app.student_skills,
          city: job?.city || 'Chennai',
          district: job?.district || 'Chennai',
        };
        const match = job ? evaluateJobMatch(syntheticStudent, job) : { matchPercentage: 0, isEligible: true };
        return { ...app, job, company, match };
      })
      .filter((a) => selectedJobFilter === 'All' || a.job_id === selectedJobFilter);
  }, [applications, jobMap, companyMap, selectedJobFilter]);

  const pipelineStats = useMemo(() => {
    return {
      total: applications.length,
      shortlistedOrInterview: applications.filter(
        (a) => a.status === 'Shortlisted' || a.status === 'Interview'
      ).length,
      offers: applications.filter((a) => a.status === 'Offer').length,
      activeJobs: jobs.filter((j) => !j.is_archived).length,
    };
  }, [applications, jobs]);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      onNotify('Please enter a role title and description.');
      return;
    }

    const parsedBatches = batchesText
      .split(',')
      .map((b) => parseInt(b.trim(), 10))
      .filter((n) => !Number.isNaN(n));

    const parsedSkills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newJob = {
      job_id: `job-${Date.now().toString().slice(-4)}`,
      company_id: companyId,
      title: title.trim(),
      description: description.trim(),
      is_internship: isInternship,
      eligibility_criteria: {
        min_cgpa: parseFloat(minCgpa) || 7.0,
        eligible_batches: parsedBatches.length ? parsedBatches : [2026],
        degree: 'B.E. / B.Tech / MCA',
      },
      skills_required: parsedSkills.length ? parsedSkills : ['React.js'],
      stipend: stipend.trim() || 'Competitive',
      duration: isInternship ? duration.trim() || '6 Months' : 'Full-Time',
      mentorship: {
        available: mentorshipAvailable,
        mentor_role: mentorshipAvailable ? mentorRole : 'None',
        cadence: mentorshipAvailable ? mentorCadence : 'Standard onboarding',
        details: mentorshipAvailable
          ? 'Structured feedback & career guidance included.'
          : 'Standard team onboarding.',
      },
      work_mode: workMode,
      city: city.trim() || 'Chennai',
      district: district.trim() || city.trim() || 'Chennai',
      expiry_date: expiryDate,
      is_archived: false,
      reported_count: 0,
      posted_at: 'Just now',
    };

    onCreateJob(newJob);
    setTitle('');
    setDescription('');
    onTabChange('pipeline');
  };

  if (activeTab === 'post') {
    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-8">
        <section className="panel-enter relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[var(--accent-soft-bg)] blur-3xl"
          />
          <span className="status-accent relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <FilePlus2 className="h-3.5 w-3.5" /> Recruiter Publishing Studio
          </span>
          <h1 className="relative mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span className="text-[var(--text-main)]">Post </span>
            <span className="text-[var(--accent-text)]">Opportunity</span>
          </h1>
          <p className="relative mt-1 max-w-xl text-sm text-[var(--text-secondary)]">
            Publish a verified job or internship with eligibility criteria, transparency details, and deadline control.
          </p>
        </section>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--text-main)]">
                Role &amp; Verification Details
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Automatically visible in WINORA Explore Opportunities upon submission.
              </p>
            </div>
            <CompanyVerificationBadge status={activeCompany?.verified_status} />
          </div>

          <form onSubmit={handlePostSubmit} className="mt-5 space-y-6">
            {/* Section 1: Role Basics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">Company Profile</label>
                <select
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                >
                  {recruiterCompanies.map((c) => (
                    <option key={c.company_id} value={c.company_id}>
                      {c.name} ({c.verified_status === 'verified' ? 'Verified' : 'Pending'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">Opportunity Type</label>
                <div className="mt-1 flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsInternship(true);
                      setStipend('₹25,000 / mo');
                      setDuration('6 Months');
                    }}
                    className={`btn-press flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                      isInternship
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    Internship
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsInternship(false);
                      setStipend('₹7.0 LPA');
                      setDuration('Full-Time');
                    }}
                    className={`btn-press flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                      !isInternship
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    Full-Time Job
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">Role Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Product Engineering Intern (React + Supabase)"
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Role Responsibilities &amp; Overview
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what the student or fresher will build, learn, and ship..."
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>
            </div>

            {/* Section 2: Internship Transparency & Mentorship */}
            <div className="rounded-xl border border-[var(--badge-emerald-border)] bg-[var(--badge-emerald-bg)] p-4">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[var(--badge-emerald-text)]" />
                <h2 className="text-xs font-bold tracking-wide text-[var(--text-main)] uppercase">
                  {isInternship ? 'Internship Transparency Details' : 'Compensation & Onboarding'}
                </h2>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {isInternship ? 'Monthly Stipend' : 'Annual Package'}
                  </label>
                  <input
                    type="text"
                    value={stipend}
                    onChange={(e) => setStipend(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">Duration</label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[var(--text-main)]">
                    <input
                      type="checkbox"
                      checked={mentorshipAvailable}
                      onChange={(e) => setMentorshipAvailable(e.target.checked)}
                      className="h-4 w-4 rounded border-[var(--border-color)] bg-[var(--bg-card)] accent-[var(--accent)]"
                    />
                    Dedicated Mentorship Included
                  </label>
                </div>
              </div>

              {mentorshipAvailable && (
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">Mentor Role</label>
                    <input
                      type="text"
                      value={mentorRole}
                      onChange={(e) => setMentorRole(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                      Review &amp; Guidance Cadence
                    </label>
                    <input
                      type="text"
                      value={mentorCadence}
                      onChange={(e) => setMentorCadence(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Section 3: Eligibility, Location & Expiry */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">Minimum CGPA</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={minCgpa}
                  onChange={(e) => setMinCgpa(e.target.value)}
                  className="font-mono-num mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">Eligible Batches</label>
                <input
                  type="text"
                  value={batchesText}
                  onChange={(e) => setBatchesText(e.target.value)}
                  placeholder="2026, 2027"
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Application Expiry Date
                </label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="font-mono-num mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                  Required Skills (comma-separated, powers Smart Matching &amp; Skill Gap Analyzer)
                </label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">Work Mode</label>
                <select
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)]">District</label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-main)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[var(--border-color)] pt-4">
              <button
                type="button"
                onClick={() => onTabChange('pipeline')}
                className="btn-press rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-accent inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shadow-xs"
              >
                <FilePlus2 className="h-4 w-4" />
                Publish Opportunity
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <section className="panel-enter relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[var(--accent-soft-bg)] blur-3xl"
        />
        <span className="status-accent relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
          <Users className="h-3.5 w-3.5" /> Recruiter Workspace
        </span>
        <h1 className="relative mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span className="text-[var(--text-main)]">Recruiter </span>
          <span className="text-[var(--accent-text)]">Pipeline</span>
        </h1>
        <p className="relative mt-1 max-w-xl text-sm text-[var(--text-secondary)]">
          Manage shortlisted candidates, update interview stages, and publish verified opportunities.
        </p>
      </section>

      {/* Recruiter KPI Header */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Active Postings</span>
            <Briefcase className="h-4 w-4 text-[var(--accent-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--text-main)]">
            {pipelineStats.activeJobs}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Total Candidates</span>
            <Users className="h-4 w-4 text-[var(--badge-sky-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--text-main)]">
            {pipelineStats.total}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>In Review / Interview</span>
            <Sparkles className="h-4 w-4 text-[var(--accent-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--accent-text)]">
            {pipelineStats.shortlistedOrInterview}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Offers Extended</span>
            <CheckCircle2 className="h-4 w-4 text-[var(--badge-emerald-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--badge-emerald-text)]">
            {pipelineStats.offers}
          </div>
        </div>
      </div>

      {/* Pipeline Controls */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-base font-bold text-[var(--text-main)]">
            Candidate Applicant Pipeline
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Updating a candidate&rsquo;s stage here syncs immediately to their Student Real-Time Application Tracker.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedJobFilter}
            onChange={(e) => setSelectedJobFilter(e.target.value)}
            className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-2 text-xs font-semibold text-[var(--text-main)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="All">All Job Postings</option>
            {jobs
              .filter((j) => !j.is_archived)
              .map((j) => (
                <option key={j.job_id} value={j.job_id}>
                  {j.title}
                </option>
              ))}
          </select>
          <button
            type="button"
            onClick={() => onTabChange('post')}
            className="btn-accent inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            New Posting
          </button>
        </div>
      </div>

      {/* Candidate Cards */}
      <div className="space-y-3">
        {enrichedApps.map((app) => {
          const draftNote =
            noteDrafts[app.application_id] !== undefined
              ? noteDrafts[app.application_id]
              : app.recruiter_note;

          return (
            <div
              key={app.application_id}
              className="panel-enter rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-xs transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="flex items-start gap-3.5">
                  <MatchRing percentage={app.match.matchPercentage} size={48} />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                        {app.student_name}
                      </h3>
                      <span className="font-mono-num rounded-md border border-[var(--border-color)] bg-[var(--bg-input)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-main)]">
                        CGPA {app.student_cgpa.toFixed(1)}
                      </span>
                      <span className="font-mono-num rounded-md border border-[var(--border-color)] bg-[var(--bg-input)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-main)]">
                        Batch {app.student_batch}
                      </span>
                      <ApplicationStatusPill status={app.status} />
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-medium text-[var(--text-main)]">
                        Applied for: {app.job?.title}
                      </span>
                      {app.job && <WorkModeBadge mode={app.job.work_mode} />}
                      <span className="font-mono-num">· {app.applied_date}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {app.student_skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-main)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stage Progression Buttons */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {APPLICATION_STAGES.map((stage) => {
                    const isCurrent = app.status === stage;
                    const isReject = stage === 'Rejected';
                    return (
                      <button
                        key={stage}
                        type="button"
                        onClick={() =>
                          onUpdateApplicationStatus(app.application_id, stage, draftNote)
                        }
                        className={`btn-press rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          isCurrent
                            ? isReject
                              ? 'bg-red-600 text-white'
                              : 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : isReject
                            ? 'status-red hover:opacity-90'
                            : 'border border-[var(--border-color)] bg-[var(--bg-input)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        {stage}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Recruiter Note Sync */}
              <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border-color)] pt-3 sm:flex-row sm:items-center">
                <span className="shrink-0 text-[11px] font-bold tracking-wide text-[var(--text-secondary)] uppercase">
                  Status Note:
                </span>
                <input
                  type="text"
                  value={draftNote}
                  onChange={(e) =>
                    setNoteDrafts((prev) => ({
                      ...prev,
                      [app.application_id]: e.target.value,
                    }))
                  }
                  className="flex-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-1.5 text-xs text-[var(--text-main)] focus:border-[var(--accent)] focus:bg-[var(--bg-card)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    onUpdateApplicationStatus(app.application_id, app.status, draftNote)
                  }
                  className="btn-press inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-1.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-secondary)]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  Save Note
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
