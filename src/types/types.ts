interface Job {
  job_id: string;
  job_title: string;
  employer_name: string;
  employer_logo: string | null;
  employer_website: string | null;
  job_publisher: string;
  job_employment_type: string;
  job_employment_types: string[];
  job_apply_link: string;
  job_apply_is_direct: boolean;
  apply_options?: any;
  job_description: string;
  job_is_remote: boolean;
  job_posted_at: string;
  job_posted_at_timestamp: number;
  job_posted_at_datetime_utc: string;
  job_location: string;
  job_city: string;
  job_state: string;
  job_country: string;
  job_benefits: string[] | null;
  job_google_link: string;
  job_salary: string | null;
  job_min_salary: number | null;
  job_max_salary: number | null;
  job_salary_period: string | null;
  job_highlights: {
    Qualifications?: string[];
    Responsibilities?: string[];
    [key: string]: string[] | undefined;
  };
  job_onet_soc: string;
  job_onet_job_zone: string;
}

export type OptionalJob = Partial<Job>;

export type JobCardType = Pick<
  Job,
  "job_id" | "job_title" | "job_employment_type" | "job_city" | "employer_logo"
>;

export interface JobResponse {
  data: OptionalJob[];
  status: string;
}
