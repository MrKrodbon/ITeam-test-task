import { JobResponse, OptionalJob } from "@/types/types";
import { cache } from "react";
import { apiInstance } from "./api";
import { getCachedJobs, setCachedJobs } from "./storage";

const mockJobs: OptionalJob[] = [
  {
    job_id: "1",
    job_title: "Frontend Developer",
    job_employment_type: "Full-time",
    job_city: "Kyiv",
    employer_logo: "https://cdn-icons-png.flaticon.com/512/732/732212.png",
  },
  {
    job_id: "2",
    job_title: "React Engineer",
    job_employment_type: "Contract",
    job_city: "Lviv",
    employer_logo: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
  },
  {
    job_id: "3",
    job_title: "UI/UX Designer",
    job_employment_type: "Part-time",
    job_city: "Odesa",
    employer_logo: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
  },
  {
    job_id: "4",
    job_title: "Full Stack Developer",
    job_employment_type: "Remote",
    job_city: "Dnipro",
    employer_logo: "https://cdn-icons-png.flaticon.com/512/919/919828.png",
  },
  {
    job_id: "5",
    job_title: "QA Automation Engineer",
    job_employment_type: "Internship",
    job_city: "Kharkiv",
    employer_logo: "https://cdn-icons-png.flaticon.com/512/732/732217.png",
  },
];

const memoryCache: Record<string, OptionalJob[]> = {};

export const getAllJobs = async (
  query = "developer",
  page = 1,
  num_pages = 1,
  country = "us",
  date_posted = "all"
): Promise<JobResponse> => {
  const normalizedQuery = query.trim().toLowerCase();

  if (typeof window !== "undefined") {
    const cached = getCachedJobs(normalizedQuery);
    if (cached) return cached;
  }

  if (memoryCache[normalizedQuery]) {
    return memoryCache[normalizedQuery];
  }

  const { data: data } = await apiInstance.get("search", {
    params: {
      query,
      page,
      num_pages,
      country,
      date_posted,
    },
  });

  memoryCache[normalizedQuery] = data;

  if (typeof window !== "undefined") setCachedJobs(normalizedQuery, data);

  return data;
};

export const getJobDetailsById = async (job_id: string, country = "us") => {
  const normalizedId = job_id.trim();

  const { data: data } = await apiInstance.get(
    `job-details?job_id=${normalizedId}`
  );

  return data;
};
