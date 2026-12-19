// Smart Matching, Eligibility Checker, Expired Detection & Skill Gap Analyzer

export const LEARNING_CATALOG = {
  'TypeScript': {
    resource: 'TypeScript Handbook & React Strict Typing',
    duration: '4 hrs',
    keyword: 'Strict TypeScript Interfaces',
  },
  'PostgreSQL': {
    resource: 'Relational Schema Design & Indexing in Postgres',
    duration: '5 hrs',
    keyword: 'PostgreSQL Query Optimization',
  },
  'Docker': {
    resource: 'Containerizing Web Apps with Docker Compose',
    duration: '3.5 hrs',
    keyword: 'Dockerized CI/CD Workflows',
  },
  'System Design': {
    resource: 'API Rate Limiting, Caching & Queue Basics',
    duration: '6 hrs',
    keyword: 'Distributed Caching & REST Architecture',
  },
  'Supabase': {
    resource: 'Row-Level Security & Auth Policies in Supabase',
    duration: '3 hrs',
    keyword: 'Supabase RLS & Auth Integration',
  },
  'Next.js': {
    resource: 'App Router, Server Actions & SSR Patterns',
    duration: '5 hrs',
    keyword: 'Next.js App Router & SSR',
  },
  'Python': {
    resource: 'FastAPI & Async Data Pipelines in Python',
    duration: '4.5 hrs',
    keyword: 'FastAPI Microservices',
  },
  'Figma': {
    resource: 'Component Tokens & Auto-Layout Handoff',
    duration: '2.5 hrs',
    keyword: 'Design Systems & Figma Tokens',
  },
  'GraphQL': {
    resource: 'Typed Schemas & Caching with GraphQL',
    duration: '3.5 hrs',
    keyword: 'GraphQL Schema Federation',
  },
  'AWS': {
    resource: 'S3, Lambda & Serverless Deployment Fundamentals',
    duration: '5 hrs',
    keyword: 'AWS Serverless Infrastructure',
  },
  'Vector DBs': {
    resource: 'pgvector, Embeddings & Semantic Retrieval Indexing',
    duration: '4 hrs',
    keyword: 'Vector Similarity Search & RAG',
  },
  'Cloud Security': {
    resource: 'IAM Least-Privilege, Secrets & Container Hardening',
    duration: '4.5 hrs',
    keyword: 'Cloud IAM & Runtime Posture',
  },
  'Linux': {
    resource: 'Process Telemetry, Networking & Shell Automation',
    duration: '3.5 hrs',
    keyword: 'Linux Systems & Bash Automation',
  },
  'Kubernetes': {
    resource: 'Pods, Deployments & Zero-Downtime Rollouts',
    duration: '5.5 hrs',
    keyword: 'Kubernetes Orchestration & Helm',
  },
  'CI/CD': {
    resource: 'Automated Testing, Caching & Release Gates',
    duration: '3 hrs',
    keyword: 'GitHub Actions CI/CD Pipelines',
  },
  'Power BI': {
    resource: 'DAX Modeling & Operational Telemetry Dashboards',
    duration: '4 hrs',
    keyword: 'BI Data Modeling & KPI Reporting',
  },
  'Time-Series DB': {
    resource: 'TimescaleDB & High-Frequency Sensor Aggregations',
    duration: '3.5 hrs',
    keyword: 'Time-Series Telemetry Pipelines',
  },
  'Tailwind CSS': {
    resource: 'Responsive Design Tokens & Accessible Utility Architecture',
    duration: '2.5 hrs',
    keyword: 'Tailwind CSS Design Systems',
  },
  'Accessibility': {
    resource: 'WCAG 2.2 AA Keyboard Focus & ARIA Patterns',
    duration: '3 hrs',
    keyword: 'WCAG 2.2 Accessible UI Engineering',
  },
  'Machine Learning': {
    resource: 'Scikit-Learn Regression, Cross-Validation & Drift Checks',
    duration: '5 hrs',
    keyword: 'Supervised ML & Feature Engineering',
  },
  'FastAPI': {
    resource: 'Pydantic Validation & Async Python API Services',
    duration: '3.5 hrs',
    keyword: 'FastAPI Async REST Services',
  },
};

export function isJobExpired(expiryDateStr, referenceDate = new Date('2026-12-18T00:00:00')) {
  const expiry = new Date(expiryDateStr + 'T23:59:59');
  return expiry < referenceDate;
}

export function getDaysUntilExpiry(expiryDateStr, referenceDate = new Date('2026-12-18T00:00:00')) {
  const expiry = new Date(expiryDateStr + 'T23:59:59');
  const diffMs = expiry.getTime() - referenceDate.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function evaluateJobMatch(student, job) {
  const studentSkillsNorm = new Set(student.skills.map((s) => s.trim().toLowerCase()));
  const matchedSkills = [];
  const missingSkills = [];

  for (const reqSkill of job.skills_required) {
    if (studentSkillsNorm.has(reqSkill.trim().toLowerCase())) {
      matchedSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  }

  const skillRatio =
    job.skills_required.length > 0 ? matchedSkills.length / job.skills_required.length : 1;

  const cgpaPassed = student.cgpa >= job.eligibility_criteria.min_cgpa;
  const batchPassed = job.eligibility_criteria.eligible_batches.includes(student.batch);
  const locationMatch =
    job.work_mode === 'Remote' ||
    job.city.toLowerCase() === student.city.toLowerCase() ||
    job.district.toLowerCase() === student.district.toLowerCase();

  // Weighted match score (0 - 100)
  // Skills: 60 pts, CGPA: 20 pts, Batch: 10 pts, Location/Mode alignment: 10 pts
  const skillScore = Math.round(skillRatio * 60);
  const cgpaScore = cgpaPassed
    ? 20
    : Math.max(0, Math.round((student.cgpa / job.eligibility_criteria.min_cgpa) * 14));
  const batchScore = batchPassed ? 10 : 0;
  const locationScore = locationMatch ? 10 : 4;

  const matchPercentage = Math.min(100, Math.max(0, skillScore + cgpaScore + batchScore + locationScore));
  const isEligible = cgpaPassed && batchPassed;

  // Build actionable resume suggestions & learning paths for missing skills
  const learningSuggestions = missingSkills.map((skill) => {
    const entry = LEARNING_CATALOG[skill] || {
      resource: `${skill} Practical Project & Documentation Walkthrough`,
      duration: '3 hrs',
      keyword: `${skill} Production Experience`,
    };
    return {
      skill,
      ...entry,
    };
  });

  const resumeKeywords = [
    ...missingSkills.map((s) => (LEARNING_CATALOG[s]?.keyword ? LEARNING_CATALOG[s].keyword : s)),
    ...(job.is_internship ? ['Quantified Project Metrics'] : ['Production Deployment & Testing']),
  ];

  return {
    matchPercentage,
    isEligible,
    cgpaPassed,
    batchPassed,
    locationMatch,
    matchedSkills,
    missingSkills,
    learningSuggestions,
    resumeKeywords,
  };
}
