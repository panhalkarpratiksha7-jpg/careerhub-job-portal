import React from "react";
import { Link } from "react-router-dom";
import { Bookmark, Trash2 } from "lucide-react";

function JobCard({ job, isSavedPage = false, onDelete }) {

  const saveJob = () => {

    const currentUser = JSON.parse(
      localStorage.getItem("careerhubCurrentUser")
    );

    if (!currentUser) {
      alert("Please Login First!");
      return;
    }

    const storageKey = `savedJobs_${currentUser.email}`;

    const savedJobs =
      JSON.parse(localStorage.getItem(storageKey)) || [];

    const alreadySaved = savedJobs.find(
      (item) => item.id === job.id
    );

    if (alreadySaved) {
      alert("Job Already Saved!");
      return;
    }

    savedJobs.push(job);

    localStorage.setItem(
      storageKey,
      JSON.stringify(savedJobs)
    );

    alert("Job Saved Successfully!");
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">

      <h2 className="text-xl font-bold text-blue-600 mb-2">
        {job.title}
      </h2>

      <p className="text-gray-700">
        <span className="font-semibold">Company:</span>{" "}
        {job.company}
      </p>

      <p className="text-gray-700">
        <span className="font-semibold">Location:</span>{" "}
        {job.location}
      </p>

      <p className="text-gray-700 mb-5">
        <span className="font-semibold">Salary:</span>{" "}
        {job.salary}
      </p>

      

      <div className="flex justify-between items-center">

        <Link
          to={`/job/${job.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          View Details
        </Link>

        {isSavedPage ? (
          <button
            onClick={() => onDelete(job.id)}
            className="p-2 rounded-full hover:bg-red-100"
          >
            <Trash2 className="w-6 h-6 text-red-600" />
          </button>
        ) : (
          <button
            onClick={saveJob}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Bookmark className="w-6 h-6 text-blue-600" />
          </button>
        )}

      </div>

    </div>
  );
}

export default JobCard;