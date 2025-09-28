"use client";

import JobCardList from "@/components/JobCardList";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import useGetJobs from "@/hooks/useGetJobs";
import React, { useState } from "react";

const Page = () => {
  const { jobsList } = useGetJobs();
  const [textInput, setTextInput] = useState("");

  const filteredJobsList = jobsList.filter((job) =>
    job.job_title?.toLowerCase().includes(textInput.toLowerCase())
  );

  return (
    <>
      <div className="flex flex-col items-center ">
        <div className="flex flex-row mt-3 mb-3 gap-2">
          <Input
            className="border-2 border-black rounded-xl h-12 pl-3"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
          />
          <Button
            content="Search"
            className="border-2 border-black p-2 rounded-xl"
          />
        </div>
      </div>
      <div className="flex flex-row justify-center items-center  h-fit  overflow-y-scroll">
        <JobCardList jobCardList={filteredJobsList} />
      </div>
    </>
  );
};

export default Page;
