import React from "react";
import { useParams } from "react-router-dom";
import jobs from "../data/jobs";
import ApplyForm from "../components/ApplyForm";

function ApplyJob() {
  const { id } = useParams();

  const job = jobs.find(
    (j) => j.id === Number(id)
  );

  if (!job) {
    return (
      <div className="text-center text-2xl mt-10">
        Job Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-blue-600 mb-2">
          Apply for {job.title}
        </h1>

        <p className="text-gray-600 mb-6">
          {job.company}
        </p>

        <ApplyForm job={job} />

      </div>

    </div>
  );
}

export default ApplyJob;