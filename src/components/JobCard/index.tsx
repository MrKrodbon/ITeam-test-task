import Image from "next/image";
import React from "react";
import Button from "../ui/Button";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface JobCardProps {
  job_id: string;
  jobTitle: string;
  jobEmploymentType: string;
  jobCity: string;
  employer_logo: string;
}

const JobCard = ({
  job_id,
  jobTitle,
  jobEmploymentType,
  jobCity,
  employer_logo,
}: JobCardProps) => {
  const router = useRouter();
  const onDetailsClickHandle = () => {
    router.push(`/job-details/${job_id}`);
  };

  return (
    <div className="flex flex-col w-[248px] h-max-[350px] rounded-lg p-4 border-2 border-gray-300 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-center mb-4">
        {employer_logo && (
          <Image
            src={employer_logo}
            alt={`${jobTitle} logo`}
            width={60}
            height={60}
            className="object-contain rounded"
          />
        )}
      </div>

      {/* Текстова інформація */}
      <div className="flex flex-col gap-2">
        <p className="text-lg font-semibold line-clamp-2">{jobTitle}</p>
        <p className="text-sm text-gray-600">{jobEmploymentType}</p>
        <p className="text-sm text-gray-600">{jobCity}</p>
      </div>
      <div className="my-2.5">
        <Link href={`/job-details/${job_id}`}>
          <p>See details</p>
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
