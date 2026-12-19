import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import Navbar from './components/Navbar';
import WelcomeSplash from './components/WelcomeSplash';
import {
  ExploreJobsWorkspace,
  JobDetailModal,
  StudentHomepage,
} from './components/StudentExplorer';
import {
  CompanyProfilesView,
  InternshipFinderView,
  LocalOpportunityFinderView,
} from './components/MarketplaceViews';
import { StudentApplicationTracker, StudentProfileLab } from './components/StudentTrackerAndProfile';
import RecruiterWorkspace from './components/RecruiterWorkspace';
import AdminConsole from './components/AdminConsole';
import {
  INITIAL_APPLICATIONS,
  INITIAL_COMPANIES,
  INITIAL_JOBS,
  INITIAL_STUDENT,
} from './data/mockData';
import { evaluateJobMatch, isJobExpired } from './utils/matching';

const DEFAULT_TABS = {
  student: 'home',
  recruiter: 'pipeline',
  admin: 'verifications',
};

export default function App() {
  const [activeRole, setActiveRole] = useState('student');
  const [activeTab, setActiveTab] = useState('home');
  const [showIntro, setShowIntro] = useState(true);
  const [explorerFilters, setExplorerFilters] = useState({ query: '', city: 'all', type: 'all' });
  const [inspectJobId, setInspectJobId] = useState(null);
  const [theme, setTheme] = useState(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    try {
      return localStorage.getItem('winora_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    if (document.documentElement.getAttribute('data-theme') !== theme) {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    const next = theme === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('winora_theme', next);
    } catch {
      // ignore storage restrictions
    }
    setTheme(next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
      });
    });
  }, [theme]);

  const [student, setStudent] = useState(INITIAL_STUDENT);
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message) => {
    setToast({ id: Date.now(), message });
    setTimeout(() => {
      setToast((current) => (current && current.message === message ? null : current));
    }, 3400);
  }, []);

  const handleRoleChange = (role) => {
    setActiveRole(role);
    setActiveTab(DEFAULT_TABS[role]);
  };

  const handleApply = (jobOrId, maybeMatch) => {
    const job =
      typeof jobOrId === 'string'
        ? jobs.find((j) => j.job_id === jobOrId)
        : jobOrId;
    if (!job) return;

    const alreadyApplied = applications.some(
      (a) => a.job_id === job.job_id && a.student_id === student.student_id
    );
    if (alreadyApplied) return;

    const match = maybeMatch || evaluateJobMatch(student, job);
    const today = 'Dec 18, 2026';
    const newApp = {
      application_id: `app-${Date.now().toString().slice(-4)}`,
      student_id: student.student_id,
      student_name: student.name,
      student_cgpa: student.cgpa,
      student_batch: student.batch,
      student_skills: [...student.skills],
      job_id: job.job_id,
      status: 'Applied',
      applied_date: today,
      resume_url: student.resume_filename,
      recruiter_note: `Application submitted (${match.matchPercentage}% Smart Match). Awaiting recruiter review.`,
      timeline: [
        {
          stage: 'Applied',
          date: today,
          note: `Submitted with ${match.matchPercentage}% match score.`,
        },
      ],
    };

    setApplications((prev) => [newApp, ...prev]);
    notify(`Applied to "${job.title}" — track live status in Application Tracker.`);
  };

  const handleReportJob = (jobId) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.job_id === jobId ? { ...j, reported_count: j.reported_count + 1 } : j
      )
    );
    notify('Listing flagged for Admin review under Expiry & Moderation.');
  };

  const handleUpdateApplicationStatus = (appId, newStatus, noteText) => {
    const today = 'Dec 18, 2026';
    setApplications((prev) =>
      prev.map((app) => {
        if (app.application_id !== appId) return app;
        const statusChanged = app.status !== newStatus;
        const nextTimeline = statusChanged
          ? [
              ...app.timeline,
              {
                stage: newStatus,
                date: today,
                note: noteText || `Status updated to ${newStatus} by recruiter.`,
              },
            ]
          : app.timeline;

        return {
          ...app,
          status: newStatus,
          recruiter_note: noteText,
          timeline: nextTimeline,
        };
      })
    );
    notify(`Updated candidate status to "${newStatus}".`);
  };

  const handleCreateJob = (newJob) => {
    setJobs((prev) => [newJob, ...prev]);
    notify(`Published "${newJob.title}" to Verified Job Explorer.`);
  };

  const handleVerifyCompany = (companyId, status) => {
    setCompanies((prev) =>
      prev.map((c) =>
        c.company_id === companyId
          ? {
              ...c,
              verified_status: status,
              verified_at: status === 'verified' ? 'Dec 18, 2026' : null,
              verified_by: status === 'verified' ? 'Admin Desk (#ADM-01)' : null,
            }
          : c
      )
    );
    notify(
      status === 'verified'
        ? 'Company verified and Trust Profile badge activated.'
        : 'Company flagged for suspicious domain activity.'
    );
  };

  const handleArchiveJob = (jobId, archiveState) => {
    setJobs((prev) =>
      prev.map((j) => (j.job_id === jobId ? { ...j, is_archived: archiveState } : j))
    );
    notify(archiveState ? 'Listing archived from student feed.' : 'Listing restored to feed.');
  };

  const handleDismissReports = (jobId) => {
    setJobs((prev) =>
      prev.map((j) => (j.job_id === jobId ? { ...j, reported_count: 0 } : j))
    );
    notify('Reports dismissed after admin inspection.');
  };

  const pendingAdminCount = useMemo(() => {
    const pendingCompanies = companies.filter((c) => c.verified_status === 'pending').length;
    const unarchivedExpired = jobs.filter(
      (j) => isJobExpired(j.expiry_date) && !j.is_archived
    ).length;
    return pendingCompanies + unarchivedExpired;
  }, [companies, jobs]);

  const studentAppCount = useMemo(
    () => applications.filter((a) => a.student_id === student.student_id).length,
    [applications, student.student_id]
  );

  const navigateTo = (role, tab) => {
    setActiveRole(role);
    setActiveTab(tab || DEFAULT_TABS[role]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-main)] text-[var(--text-main)]">
      {showIntro && <WelcomeSplash onEnter={() => setShowIntro(false)} />}
      <Navbar
        activeRole={activeRole}
        onRoleChange={handleRoleChange}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        student={student}
        pendingAdminCount={pendingAdminCount}
        studentAppCount={studentAppCount}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-6 lg:px-10">
        {activeRole === 'student' && activeTab === 'home' && (
          <StudentHomepage
            student={student}
            companies={companies}
            jobs={jobs}
            applications={applications}
            onApply={handleApply}
            onInspectJob={setInspectJobId}
            onNavigateTab={setActiveTab}
            onLaunchSearch={(filters) => {
              setExplorerFilters(filters);
              setActiveTab('explore');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeRole === 'student' && activeTab === 'explore' && (
          <ExploreJobsWorkspace
            student={student}
            companies={companies}
            jobs={jobs}
            applications={applications}
            initialFilters={explorerFilters}
            onApply={handleApply}
            onReportJob={handleReportJob}
            onNavigateTab={setActiveTab}
            onNotify={notify}
          />
        )}

        {activeRole === 'student' && activeTab === 'internships' && (
          <InternshipFinderView
            student={student}
            companies={companies}
            jobs={jobs}
            applications={applications}
            onApply={handleApply}
            onInspectJob={setInspectJobId}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeRole === 'student' && activeTab === 'companies' && (
          <CompanyProfilesView
            student={student}
            companies={companies}
            jobs={jobs}
            applications={applications}
            onApply={handleApply}
            onInspectJob={setInspectJobId}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeRole === 'student' && activeTab === 'local' && (
          <LocalOpportunityFinderView
            student={student}
            companies={companies}
            jobs={jobs}
            applications={applications}
            onApply={handleApply}
            onInspectJob={setInspectJobId}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeRole === 'student' && activeTab === 'tracker' && (
          <StudentApplicationTracker
            student={student}
            applications={applications}
            jobs={jobs}
            companies={companies}
            onBrowseClick={() => setActiveTab('explore')}
          />
        )}

        {activeRole === 'student' && activeTab === 'profile' && (
          <StudentProfileLab
            student={student}
            onUpdateStudent={setStudent}
            jobs={jobs}
            companies={companies}
            onNotify={notify}
          />
        )}

        {activeRole === 'recruiter' && (
          <RecruiterWorkspace
            activeTab={activeTab}
            onTabChange={setActiveTab}
            companies={companies}
            jobs={jobs}
            applications={applications}
            onUpdateApplicationStatus={handleUpdateApplicationStatus}
            onCreateJob={handleCreateJob}
            onNotify={notify}
          />
        )}

        {activeRole === 'admin' && (
          <AdminConsole
            activeTab={activeTab}
            companies={companies}
            jobs={jobs}
            onVerifyCompany={handleVerifyCompany}
            onArchiveJob={handleArchiveJob}
            onDismissReports={handleDismissReports}
          />
        )}
      </main>

      {/* Structured Multi-Column Career Marketplace Footer */}
      <footer className="mt-8 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-display text-lg font-extrabold tracking-tight text-[var(--text-main)]">
                    WINORA
                  </span>
                  <span className="ml-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Verified Marketplace
                  </span>
                </div>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
                A structured job and internship marketplace built around verified employers, smart skill-gap transparency, real-time candidate tracking, and zero expired-listing clutter.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-medium text-[var(--text-secondary)]">
                <span className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1">
                  {companies.filter((c) => c.verified_status === 'verified').length} Verified Employers
                </span>
                <span className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1">
                  {jobs.filter((j) => !j.is_archived && !isJobExpired(j.expiry_date)).length} Active Roles
                </span>
              </div>
            </div>

            {/* Column 2: Student Tools */}
            <div className="space-y-3 lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-main)]">
                For Students
              </h3>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('student', 'home')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    Marketplace Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('student', 'explore')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    Explore Jobs <ArrowUpRight className="h-3 w-3" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('student', 'internships')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    Internship Finder
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('student', 'companies')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    Company Profiles
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('student', 'local')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    Local Opportunity Finder
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('student', 'tracker')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    Application Tracker ({studentAppCount})
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('student', 'profile')}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-text)]"
                  >
                    Skill Gap Analyzer
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Portals */}
            <div className="space-y-3 lg:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-main)]">
                Workspaces
              </h3>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('recruiter', 'pipeline')}
                    className="transition-colors hover:text-[var(--accent-text)]"
                  >
                    Recruiter ATS Pipeline
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('recruiter', 'post')}
                    className="transition-colors hover:text-[var(--accent-text)]"
                  >
                    Post Verified Role
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('admin', 'verifications')}
                    className="transition-colors hover:text-[var(--accent-text)]"
                  >
                    Admin Trust Console ({pendingAdminCount})
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Marketplace Standards */}
            <div className="space-y-3 lg:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-main)]">
                Trust &amp; Transparency
              </h3>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5 text-xs text-[var(--text-secondary)]">
                <p className="font-semibold text-[var(--text-main)]">
                  Student-First Guarantee
                </p>
                <p className="mt-1 leading-relaxed">
                  Every internship clearly states stipend, duration, mentorship cadence, and deadline before you apply.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    Active Theme: {theme === 'dark' ? 'Graphite + Neon' : 'Beige + Champagne'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowIntro(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-text)] transition-colors hover:border-[var(--accent)]"
                  >
                    Replay Welcome Intro
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-color)] pt-6 text-[11px] text-[var(--text-secondary)] sm:flex-row sm:items-center">
            <p>© 2026 WINORA Career Marketplace. Built for verified early-career hiring.</p>
            <p>Active Candidate: {student.name} · {student.degree} (Batch {student.batch})</p>
          </div>
        </div>
      </footer>

      {/* Shared Opportunity Detail & Skill Gap Modal */}
      {inspectJobId && (
        <JobDetailModal
          jobId={inspectJobId}
          student={student}
          companies={companies}
          jobs={jobs}
          applications={applications}
          onClose={() => setInspectJobId(null)}
          onApply={handleApply}
          onReportJob={handleReportJob}
          onNavigateTab={setActiveTab}
          onNotify={notify}
        />
      )}

      {/* Accessible Toast Notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="toast-enter fixed right-5 bottom-5 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--toast-bg)] px-4 py-3 text-xs font-medium text-[var(--toast-text)] shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <span className="flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="rounded p-0.5 opacity-70 transition-opacity hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
