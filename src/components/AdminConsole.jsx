import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flag,
  Globe,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { isJobExpired } from '../utils/matching';
import { CompanyVerificationBadge } from './Badges';

export default function AdminConsole({
  activeTab,
  companies,
  jobs,
  onVerifyCompany,
  onArchiveJob,
  onDismissReports,
}) {
  const companyMap = useMemo(() => {
    const map = {};
    for (const c of companies) map[c.company_id] = c;
    return map;
  }, [companies]);

  const metrics = useMemo(() => {
    const verified = companies.filter((c) => c.verified_status === 'verified').length;
    const pending = companies.filter((c) => c.verified_status === 'pending').length;
    const flaggedCompanies = companies.filter((c) => c.verified_status === 'flagged').length;
    const expiredJobs = jobs.filter((j) => isJobExpired(j.expiry_date) && !j.is_archived).length;
    const reportedJobs = jobs.filter((j) => j.reported_count > 0 && !j.is_archived).length;
    return { verified, pending, flaggedCompanies, expiredJobs, reportedJobs };
  }, [companies, jobs]);

  const expiredAndArchivedJobs = useMemo(() => {
    return jobs.filter((j) => isJobExpired(j.expiry_date) || j.is_archived);
  }, [jobs]);

  const reportedJobs = useMemo(() => {
    return jobs.filter((j) => j.reported_count > 0 || companyMap[j.company_id]?.verified_status === 'flagged');
  }, [jobs, companyMap]);

  return (
    <div className="space-y-6 pb-8">
      <section className="panel-enter relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[var(--accent-soft-bg)] blur-3xl"
        />
        <span className="status-accent relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
          <ShieldCheck className="h-3.5 w-3.5" /> Trust &amp; Compliance Console
        </span>
        <h1 className="relative mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span className="text-[var(--text-main)]">Admin </span>
          <span className="text-[var(--accent-text)]">Moderation</span>
        </h1>
        <p className="relative mt-1 max-w-xl text-sm text-[var(--text-secondary)]">
          Verify company domains, archive expired listings, and review student safety reports.
        </p>
      </section>

      {/* Platform Trust KPIs */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Verified Employers</span>
            <ShieldCheck className="h-4 w-4 text-[var(--badge-emerald-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--badge-emerald-text)]">
            {metrics.verified}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Pending Domain Review</span>
            <Clock className="h-4 w-4 text-[var(--badge-amber-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--badge-amber-text)]">
            {metrics.pending}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Expired Unarchived</span>
            <Timer className="h-4 w-4 text-[var(--badge-red-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--badge-red-text)]">
            {metrics.expiredJobs}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Reported Listings</span>
            <Flag className="h-4 w-4 text-[var(--accent-text)]" />
          </div>
          <div className="font-mono-num mt-2 text-2xl font-bold text-[var(--text-main)]">
            {metrics.reportedJobs}
          </div>
        </div>
      </div>

      {activeTab === 'verifications' ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 shadow-xs">
            <h2 className="font-display text-base font-bold text-[var(--text-main)]">
              Company Domain &amp; Trust Verification Queue
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Verify corporate domains and website authenticity before recruiters receive the Verified Trust Profile badge.
            </p>
          </div>

          <div className="space-y-3">
            {companies.map((comp) => (
              <div
                key={comp.company_id}
                className="panel-enter rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-xs transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold shadow-xs ${comp.logo_color}`}
                    >
                      {comp.logo_initials}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                          {comp.name}
                        </h3>
                        <CompanyVerificationBadge status={comp.verified_status} />
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">{comp.description}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1 font-medium text-[var(--text-main)]">
                          <Globe className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                          {comp.domain}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            comp.trust_metrics.domain_dns_match
                              ? 'text-[var(--badge-emerald-text)]'
                              : 'text-[var(--badge-red-text)]'
                          }`}
                        >
                          {comp.trust_metrics.domain_dns_match
                            ? 'DNS MX/SPF Match'
                            : 'Domain Mismatch'}
                        </span>
                        <a
                          href={comp.website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[var(--accent-text)] transition-colors hover:text-[var(--text-main)] hover:underline"
                        >
                          {comp.website} <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Admin Decision Buttons */}
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onVerifyCompany(comp.company_id, 'verified')}
                      disabled={comp.verified_status === 'verified'}
                      className={`btn-press inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                        comp.verified_status === 'verified'
                          ? 'status-emerald cursor-not-allowed'
                          : 'btn-accent'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {comp.verified_status === 'verified' ? 'Verified' : 'Approve & Verify'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onVerifyCompany(comp.company_id, 'flagged')}
                      disabled={comp.verified_status === 'flagged'}
                      className="status-red btn-press inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Flag
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Expired Job Detection Monitor */}
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-xs">
            <div className="flex items-center gap-2">
              <Timer className="h-5 w-5 text-[var(--badge-amber-text)]" />
              <h2 className="font-display text-base font-bold text-[var(--text-main)]">
                Expired Job Detection Monitor
              </h2>
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Postings past their application deadline are flagged automatically so students never apply to dead roles.
            </p>

            <div className="mt-4 space-y-3">
              {expiredAndArchivedJobs.length === 0 ? (
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 text-center text-xs text-[var(--text-secondary)]">
                  No expired or archived listings right now.
                </div>
              ) : (
                expiredAndArchivedJobs.map((job) => {
                  const comp = companyMap[job.company_id];
                  const expired = isJobExpired(job.expiry_date);
                  return (
                    <div
                      key={job.job_id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3.5"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[var(--text-main)]">{job.title}</span>
                          {job.is_archived ? (
                            <span className="rounded border border-[var(--border-color)] bg-[var(--bg-input)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-secondary)]">
                              Archived
                            </span>
                          ) : expired ? (
                            <span className="status-amber rounded px-1.5 py-0.5 text-[10px] font-bold">
                              Deadline Passed
                            </span>
                          ) : null}
                        </div>
                        <div className="font-mono-num mt-1 text-[11px] text-[var(--text-secondary)]">
                          {comp?.name} · Expiry: {job.expiry_date}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onArchiveJob(job.job_id, !job.is_archived)}
                        className={`btn-press inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          job.is_archived
                            ? 'border border-[var(--border-color)] bg-[var(--bg-input)] text-[var(--text-main)] hover:bg-[var(--bg-card)]'
                            : 'btn-accent font-bold'
                        }`}
                      >
                        {job.is_archived ? (
                          <>
                            <RotateCcw className="h-3.5 w-3.5" /> Restore
                          </>
                        ) : (
                          <>
                            <Archive className="h-3.5 w-3.5" /> Archive
                          </>
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Reported & Suspicious Listings Moderation */}
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-xs">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[var(--badge-red-text)]" />
              <h2 className="font-display text-base font-bold text-[var(--text-main)]">
                Suspicious &amp; Reported Listings
              </h2>
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Review student reports and unverified domain flags to keep the portal scam-free.
            </p>

            <div className="mt-4 space-y-3">
              {reportedJobs.length === 0 ? (
                <div className="status-emerald rounded-xl p-6 text-center text-xs font-medium">
                  All active listings are clean with zero pending reports.
                </div>
              ) : (
                reportedJobs.map((job) => {
                  const comp = companyMap[job.company_id];
                  return (
                    <div
                      key={job.job_id}
                      className="rounded-xl border border-[var(--badge-red-border)] bg-[var(--badge-red-bg)] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-[var(--text-main)]">{job.title}</span>
                            <span className="status-red font-mono-num rounded-full px-2 py-0.5 text-[10px] font-bold">
                              {job.reported_count} report{job.reported_count === 1 ? '' : 's'}
                            </span>
                          </div>
                          <div className="mt-1 text-xs text-[var(--text-secondary)]">
                            {comp?.name} ({comp?.domain})
                          </div>
                        </div>
                        <CompanyVerificationBadge status={comp?.verified_status} compact />
                      </div>
                      <p className="mt-2 text-xs text-[var(--text-secondary)]">{job.description}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onArchiveJob(job.job_id, !job.is_archived)}
                          className="btn-press inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                        >
                          <Archive className="h-3.5 w-3.5" />
                          {job.is_archived ? 'Restore Listing' : 'Suspend & Archive'}
                        </button>
                        {job.reported_count > 0 && (
                          <button
                            type="button"
                            onClick={() => onDismissReports(job.job_id)}
                            className="btn-press rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-1.5 text-xs font-semibold text-[var(--text-main)] transition-colors hover:bg-[var(--bg-card)]"
                          >
                            Dismiss Reports
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
