"use client";

import { getAllJobs } from "@/lib/fetchJobs";
import { OptionalJob } from "@/types/types";
import React, { useEffect, useState } from "react";

const useGetJobs = () => {
  const [jobsList, setJobsList] = useState<OptionalJob[]>([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobsData = async () => {
      try {
        const data = await getAllJobs();
        if (!data.status) throw new Error("Fetch failed products");
        setJobsList(data.data);
      } catch (error: any) {
      } finally {
        setError(error.message || "Error while fetching jobs data");
        setLoading(false);
      }
    };
    fetchJobsData();
  }, []);

  return { jobsList, loading, error };
};

export default useGetJobs;
