import React, { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import { useNavigate } from "react-router-dom";

function SavedJob() {

  const [savedJobs, setSavedJobs] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadSavedJobs();
  }, []);

  const loadSavedJobs = () => {

    const currentUser = JSON.parse(
      localStorage.getItem("careerhubCurrentUser")
    );

    if (!currentUser) {
      alert("Please Login First!");
      navigate("/login");
      return;
    }

    const storageKey = `savedJobs_${currentUser.email}`;

    const jobs =
      JSON.parse(localStorage.getItem(storageKey)) || [];

    setSavedJobs(jobs);
  };

  const deleteJob = (id) => {

    const currentUser = JSON.parse(
      localStorage.getItem("careerhubCurrentUser")
    );

    const storageKey = `savedJobs_${currentUser.email}`;

    const updatedJobs = savedJobs.filter(
      (job) => job.id !== id
    );

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedJobs)
    );

    setSavedJobs(updatedJobs);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-7xl mx-auto px-4">

        <h1 className="text-4xl font-bold text-center mb-3">
          Saved Jobs
        </h1>

        <p className="text-center text-gray-500 mb-8">
          {savedJobs.length} Saved Job
          {savedJobs.length !== 1 ? "s" : ""}
        </p>

        {savedJobs.length === 0 ? (

          <div className="bg-white rounded-xl shadow-md p-10 text-center">

            <h2 className="text-2xl font-semibold text-gray-700">
              No Saved Jobs Yet
            </h2>

            <p className="text-gray-500 mt-2">
              Save your favourite jobs and they will appear here.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {savedJobs.map((job) => (

              <JobCard
                key={job.id}
                job={job}
                isSavedPage={true}
                onDelete={deleteJob}
              />

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default SavedJob;