import { Job } from "../types/Job";

export type JobSource = "finder" | "saved";

export type RootStackParamList = {
  JobFinder: undefined;
  SavedJobs: undefined;
  ApplicationForm: {
    job: Job;
    source?: JobSource;
  };
};
