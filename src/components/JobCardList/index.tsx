import { JobCardType, OptionalJob } from "@/types/types";
import React from "react";
import JobCard from "../JobCard";

interface JobCardListProps {
  jobCardList: OptionalJob[];
}

const JobCardList = ({ jobCardList }: JobCardListProps) => {
  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  mb-4">
      {jobCardList &&
        jobCardList.map(
          ({
            job_id,
            job_title,
            job_employment_type,
            job_city,
            employer_logo,
          }) => (
            <JobCard
              key={job_id}
              job_id={job_id}
              jobTitle={job_title || ""}
              jobCity={job_city || ""}
              jobEmploymentType={job_employment_type || ""}
              employer_logo={employer_logo || ""}
            />
          )
        )}
    </div>
  );
};

export default JobCardList;
