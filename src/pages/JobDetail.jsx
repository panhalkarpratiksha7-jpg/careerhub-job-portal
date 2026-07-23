import React from 'react';
import { useParams } from 'react-router-dom';
import { Bookmark, Share2 } from 'lucide-react';
import jobs from '../data/jobs';
import { useNavigate } from "react-router-dom";

function JobDetail() {
  const { id } = useParams();

  const job = jobs.find((j) => j.id === parseInt(id));

  if (!job) {
    return (
      <h1 className="text-center text-2xl mt-10">
        Job not found
      </h1>
    );
  }

  const navigate = useNavigate();

  const saveJob = () => {
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];

    const alreadySaved = savedJobs.find((item) => item.id === job.id);

    if (!alreadySaved) {
      savedJobs.push(job);
      localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
      alert('Job saved successfully!');
    } else {
      alert('Job already saved!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6">
      <div className="max-w-4xl mx-auto px-4">

        {/* Main White Card */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">

          {/* Header Section */}
          <div className="p-8 border-b">

            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              {job.title}
            </h1>

            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              {job.company}
            </h2>

            <p className="text-gray-700 mb-2">{job.location}</p>

            <p className="text-3xl font-bold text-gray-900 mb-6">
              {job.salary}
            </p>

            {/* Apply, Save and Share Buttons */}
            <div className="flex gap-3 items-center">

              <button
                 onClick={() => navigate(`/apply/${job.id}`)}
                       className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
              >
                Apply with CareerHub
                </button>

              <button
                onClick={saveJob}
                className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
              >
                <Bookmark className="w-6 h-6 text-gray-700" />
              </button>

              <button
                    onClick={() => {
                     navigator.share({
                    title: job.title,
                       text: job.description,
                          url: window.location.href
                       });
                     }}
                   className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
                 >
                <Share2 className="w-6 h-6 text-gray-700" />
              </button>

            </div>
          </div>

          {/* Scrollable Content Section */}
          <div className="h-[60vh] overflow-y-auto p-8">

            {/* Job Details */}
            <div className="mb-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Job details
              </h2>

              <div className="space-y-6">

                <div>
                  <p className="font-semibold text-gray-900 text-lg mb-2">
                    Pay
                  </p>
                  <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium inline-block">
                    {job.salary}
                  </span>
                </div>

                <div>
                    <p className="font-semibold text-gray-900 text-lg mb-2">
                         Remote
                    </p>
                       <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium inline-block">
                         {job.remote}
                       </span>
                    </div>


                      <div>
                       <p className="font-semibold text-gray-900 text-lg mb-2">
                             Education
                               </p>
                         <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium inline-block">
                          {job.education}
                            </span>
                            </div>


                        <div>
                         <p className="font-semibold text-gray-900 text-lg mb-2">
                            Industry
                         </p>
                             <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium inline-block">
                                {job.industry}
                            </span>
                               </div>


                            <div>
                              <p className="font-semibold text-gray-900 text-lg mb-2">
                                  Date Posted
                               </p>
                                <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium inline-block">
                                   {job.datePosted}
                                </span>
                                 </div>

                <div>
                  <p className="font-semibold text-gray-900 text-lg mb-2">
                    Job type
                  </p>
                  <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium inline-block">
                    {job.jobType}
                  </span>
                </div>

                <div>
                  <p className="font-semibold text-gray-900 text-lg mb-2">
                    Experience
                  </p>
                  <span className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium inline-block">
                    {job.experience}
                  </span>
                </div>

              </div>
            </div>

            <hr className="mb-8" />

            {/* Benefits */}
            <div className="mb-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Benefits
              </h2>

              <p className="text-gray-500 mb-6">
                Pulled from the full job description
              </p>

              <ul className="list-disc list-inside text-gray-700 space-y-3 text-lg">
                {job.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>

            <hr className="mb-8" />

            {/* Full Job Description */}
            <div className="mb-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Full job description
              </h2>

              <p className="text-gray-700 leading-relaxed text-lg">
                {job.description}
              </p>
            </div>

            <hr className="mb-8" />

            {/* Responsibilities */}
            <div className="mb-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Responsibilities
              </h2>

              <ul className="list-disc list-inside text-gray-700 space-y-3 text-lg">
                {job.responsibilities.map((resp, index) => (
                  <li key={index}>{resp}</li>
                ))}
              </ul>
            </div>

            <hr className="mb-8" />

            {/* Requirements */}
            <div className="mb-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Requirements
              </h2>

              <ul className="list-disc list-inside text-gray-700 space-y-3 text-lg">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>

            <hr className="mb-8" />

            {/* Bottom CTA */}
            <div className="text-center py-4">

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to kickstart your career?
              </h3>

              <p className="text-gray-700 mb-6 text-lg">
                Apply today and gain hands-on experience while working on real-world projects.
              </p>

              <button
                  onClick={() => navigate(`/apply/${job.id}`)}
                          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
              Apply Now
               </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default JobDetail;