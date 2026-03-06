import React, { createContext, useState, ReactNode } from "react";
import { Job } from "../types/Job";
import { isValidUuid } from "../utils/validations";

interface JobContextType {
  jobs: Job[];
  savedJobs: Job[];
  appliedJobIds: string[];
  setJobs: (jobs: Job[]) => void;
  saveJob: (job: Job) => void;
  removeJob: (jobId: string) => void;
  markAsApplied: (jobId: string) => void;
}

export const JobContext = createContext<JobContextType>(
  {} as JobContextType
);

export const JobProvider = ({ children }: { children: ReactNode }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);

  const saveJob = (job: Job) => {
    if (!isValidUuid(job.id)) {
      return;
    }
    setSavedJobs((prev) =>
      prev.some((existingJob) => existingJob.id === job.id) ? prev : [...prev, job]
    );
  };

  const removeJob = (jobId: string) => {
    if (!isValidUuid(jobId)) {
      return;
    }
    setSavedJobs((prev) => prev.filter((job) => job.id !== jobId));
  };

  const markAsApplied = (jobId: string) => {
    if (!isValidUuid(jobId)) {
      return;
    }
    setAppliedJobIds((prev) => (prev.includes(jobId) ? prev : [...prev, jobId]));
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        savedJobs,
        appliedJobIds,
        setJobs,
        saveJob,
        removeJob,
        markAsApplied,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};
