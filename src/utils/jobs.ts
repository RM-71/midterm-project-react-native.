import { v5 as uuidv5 } from "uuid";
import { Job } from "../types/Job";

type ApiJob = {
  title?: unknown;
  companyName?: unknown;
  description?: unknown;
  minSalary?: unknown;
  maxSalary?: unknown;
  currency?: unknown;
  salary?: unknown;
  companyLogo?: unknown;
  jobType?: unknown;
  workModel?: unknown;
  seniorityLevel?: unknown;
  tags?: unknown;
  locations?: unknown;
  applicationLink?: unknown;
};

const asText = (value: unknown, fallback: string) =>
  typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;

const asOptionalText = (value: unknown) =>
  typeof value === "string" ? value : "";

const JOB_ID_NAMESPACE = uuidv5.URL;

const formatSalary = (job: ApiJob) => {
  const hasRange =
    typeof job.minSalary === "number" && typeof job.maxSalary === "number";
  if (hasRange) {
    const currency = typeof job.currency === "string" ? job.currency : "";
    return `${currency} ${job.minSalary} - ${job.maxSalary}`.trim();
  }
  if (typeof job.salary === "string" && job.salary.trim().length > 0) {
    return job.salary;
  }
  return "Not specified";
};

const createStableJobId = (job: ApiJob, index: number) => {
  const seed = [
    asOptionalText(job.applicationLink).trim().toLowerCase(),
    asText(job.title, "").trim().toLowerCase(),
    asText(job.companyName, "").trim().toLowerCase(),
    asText(job.description, "").trim().toLowerCase(),
    asOptionalText(job.jobType).trim().toLowerCase(),
    asOptionalText(job.workModel).trim().toLowerCase(),
    asOptionalText(job.seniorityLevel).trim().toLowerCase(),
  ]
    .filter(Boolean)
    .join("|");

  if (seed) {
    return uuidv5(seed, JOB_ID_NAMESPACE);
  }

  return uuidv5(`fallback-${index}`, JOB_ID_NAMESPACE);
};

const mapApiJob = (job: ApiJob, id: string): Job => ({
  id,
  title: asText(job.title, "Unknown Title"),
  company: asText(job.companyName, "Unknown Company"),
  salary: formatSalary(job),
  description: asText(job.description, "No description"),
  logo: asOptionalText(job.companyLogo),
  jobType: asText(job.jobType, "Role"),
  workModel: asOptionalText(job.workModel),
  seniorityLevel: asOptionalText(job.seniorityLevel),
  tags: Array.isArray(job.tags)
    ? job.tags
        .filter((tag): tag is string => typeof tag === "string")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0)
    : [],
  locations: Array.isArray(job.locations) ? job.locations : [],
  applicationLink: asOptionalText(job.applicationLink),
});

export const mapApiJobs = (jobs: unknown[]): Job[] => {
  const idCounts = new Map<string, number>();

  return jobs.map((job, index) => {
    const apiJob = (job || {}) as ApiJob;
    const baseId = createStableJobId(apiJob, index);
    const seenCount = idCounts.get(baseId) ?? 0;
    idCounts.set(baseId, seenCount + 1);

    const id =
      seenCount === 0
        ? baseId
        : uuidv5(`${baseId}-${seenCount}`, JOB_ID_NAMESPACE);

    return mapApiJob(apiJob, id);
  });
};

export const matchesTitleQuery = (title: string, query: string) => {
  const normalizedTitle = title.trim().toLowerCase();
  if (!query) return true;

  const queryTerms = query.split(/\s+/).filter(Boolean);
  const titleWords = normalizedTitle.split(/[^a-z0-9]+/).filter(Boolean);
  if (queryTerms.length === 0 || titleWords.length === 0) return false;
  if (queryTerms.length > titleWords.length) return false;

  for (let start = 0; start <= titleWords.length - queryTerms.length; start += 1) {
    let isMatch = true;
    for (let i = 0; i < queryTerms.length; i += 1) {
      if (!titleWords[start + i].startsWith(queryTerms[i])) {
        isMatch = false;
        break;
      }
    }
    if (isMatch) return true;
  }

  return false;
};
