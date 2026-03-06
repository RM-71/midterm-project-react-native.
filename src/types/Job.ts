export interface Job {
  id: string;
  title: string;
  company: string;
  salary: string;
  description: string;
  logo?: string;
  jobType?: string;
  workModel?: string;
  seniorityLevel?: string;
  tags?: string[];
  locations?: Array<string | { name?: string }>;
  applicationLink?: string;
}
