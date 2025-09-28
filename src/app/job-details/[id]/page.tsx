"use client";
import Button from "@/components/ui/Button";
import { getJobDetailsById } from "@/lib/fetchJobs";
import { OptionalJob } from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const { data } = await getJobDetailsById(id);
  const job = data[0];
  const router = useRouter();

  return (
    <div className="flex flex-col justify-start mt-4 p-4 border rounded-xl shadow-sm max-w-2xl mx-auto space-y-3">
      <div className="flex items-center gap-3">
        <Button content="Back" onClick={() => router.back()} />
        {job.employer_logo && (
          <Image
            src={job.employer_logo}
            alt={job.employer_name}
            width={50}
            height={50}
            className="rounded-md object-contain bg-gray-100"
          />
        )}
        <div>
          <h1 className="text-xl font-semibold">{job.job_title}</h1>
          <p className="text-gray-600">{job.employer_name}</p>
        </div>
      </div>
      <div className="text-sm text-gray-700">
        <p>
          {job.job_city}, {job.job_country} {job.job_employment_type}
          {job.job_is_remote && "Remote"}
        </p>
      </div>
      {job.job_salary && (
        <div className="text-sm text-gray-800"> {job.job_salary}</div>
      )}

      <div>
        <p className="text-sm text-gray-700 whitespace-pre-line">
          {job.job_description.slice(0, 300)}...
        </p>
      </div>

      <Link
        href={job.job_apply_link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
      >
        Apply Now
      </Link>
    </div>
  );
}
