import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import JobCard from '../components/JobCard';
import jobs from '../data/jobs';
import {  useEffect } from "react";
import { useLocation } from "react-router-dom";


function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [openFilter, setOpenFilter] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

    const jobsPerPage = 6; 

  const location = useLocation();

  // Applied filters
  const [jobType, setJobType] = useState([]);
  const [pay, setPay] = useState([]);
const [remote, setRemote] = useState([]);
const [education, setEducation] = useState([]);
const [industry, setIndustry] = useState([]);
const [datePosted, setDatePosted] = useState([]);

  // Temporary filters
  const [tempJobType, setTempJobType] = useState([]);
  const [tempPay, setTempPay] = useState([]);
  const [tempRemote, setTempRemote] = useState([]);
  const [tempEducation, setTempEducation] = useState([]);
  const [tempIndustry, setTempIndustry] = useState([]);
  const [tempDatePosted, setTempDatePosted] = useState([]);

  useEffect(() => {
  const params = new URLSearchParams(location.search);

  const search = params.get("search") || "";
  const locationValue = params.get("location") || "";

  setSearchTerm(search);
  setLocationTerm(locationValue);
}, [location]);

  // Handle checkbox toggle
  const handleCheckboxChange = (value, state, setState) => {
    if (state.includes(value)) {
      setState(state.filter((item) => item !== value));
    } else {
      setState([...state, value]);
    }
  };

  // Clear all filters for a dropdown
  const handleClearAll = (setState) => {
    setState([]);
  };

  // Apply job type filter
  const handleUpdateJobType = () => {
    setJobType(tempJobType);
    setOpenFilter(null);
  };


// Filter jobs
const filteredJobs = jobs.filter((job) => {

  const matchesSearch =
    searchTerm === "" ||
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase());


  const matchesLocation =
    locationTerm === "" ||
    job.location.toLowerCase().includes(locationTerm.toLowerCase());


  const matchesJobType =
    jobType.length === 0 ||
    jobType.includes(job.jobType);


  const matchesRemote =
    remote.length === 0 ||
    remote.includes(job.remote);


  const matchesEducation =
    education.length === 0 ||
    education.includes(job.education);


  const matchesIndustry =
    industry.length === 0 ||
    industry.includes(job.industry);


  const matchesPay =
  pay.length === 0 ||
  pay.some((selectedPay) => {

    const jobSalary = parseFloat(
      job.salary.replace("₹", "").replace(" LPA", "")
    );


    if (selectedPay === "₹5 LPA and above") {
      return jobSalary >= 5;
    }

    if (selectedPay === "₹8 LPA and above") {
      return jobSalary >= 8;
    }

    if (selectedPay === "₹10 LPA and above") {
      return jobSalary >= 10;
    }

    return false;
  });

 

  const matchesDate =
    datePosted.length === 0 ||
    datePosted.includes(job.datePosted);


  return (
    matchesSearch &&
    matchesLocation &&
    matchesJobType &&
    matchesRemote &&
    matchesEducation &&
    matchesIndustry &&
    matchesPay &&
    matchesDate
  );

  

});
const indexOfLastJob = currentPage * jobsPerPage;
const indexOfFirstJob = indexOfLastJob - jobsPerPage;

const currentJobs = filteredJobs.slice(
  indexOfFirstJob,
  indexOfLastJob
);

const totalPages = Math.ceil(
  filteredJobs.length / jobsPerPage
);

useEffect(() => {
  setCurrentPage(1);
}, [
  searchTerm,
  locationTerm,
  jobType,
  pay,
  remote,
  education,
  industry,
  datePosted
]);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Search Bar */}
        <div className="bg-white rounded-full shadow-md border p-2 flex flex-col md:flex-row items-center gap-2 mb-6">

          <div className="flex items-center flex-1 px-4 py-2">
            <Search className="text-gray-500 w-5 h-5 mr-3" />
            <input
              type="text"
              placeholder="job search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full outline-none text-gray-700"
            />
          </div>

          <div className="hidden md:block h-8 w-px bg-gray-300"></div>

          <div className="flex items-center flex-1 px-4 py-2">
            <MapPin className="text-gray-500 w-5 h-5 mr-3" />
            <input
              type="text"
              placeholder="City, state, zip code, or remote"
              value={locationTerm}
              onChange={(e) => setLocationTerm(e.target.value)}
              className="w-full outline-none text-gray-700"
            />
          </div>

         <button
          onClick={() => {}}
            className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700"
             >
                 Find Jobs
           </button>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-3 mb-8">

          {/* Pay */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenFilter(openFilter === 'pay' ? null : 'pay')
              }
              className="bg-white border rounded-full px-5 py-2 shadow-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Pay
            </button>

            {openFilter === 'pay' && (
              <div className="absolute top-12 left-0 bg-white border rounded-xl shadow-lg p-4 w-64 z-10">
                <div className="space-y-3">
                  {['₹5 LPA and above', '₹8 LPA and above', '₹10 LPA and above'].map((pay) => (
                    <label key={pay} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={tempPay.includes(pay)}
                        onChange={() =>
                          handleCheckboxChange(pay, tempPay, setTempPay)
                        }
                      />
                      {pay}
                    </label>
                  ))}
                </div>

                <div className="flex justify-between mt-4 pt-3 border-t">
                  <button
                    onClick={() => handleClearAll(setTempPay)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                  >
                    Clear All
                  </button>

                  <button
                 onClick={() => {
                 setPay(tempPay);
                 setOpenFilter(null);
                 }}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
                >
                Update
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Remote */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenFilter(openFilter === 'remote' ? null : 'remote')
              }
              className="bg-white border rounded-full px-5 py-2 shadow-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Remote
            </button>

            {openFilter === 'remote' && (
              <div className="absolute top-12 left-0 bg-white border rounded-xl shadow-lg p-4 w-56 z-10">
                <div className="space-y-3">
                  {['Remote', 'Hybrid', 'On-site'].map((remote) => (
                    <label key={remote} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={tempRemote.includes(remote)}
                        onChange={() =>
                          handleCheckboxChange(remote, tempRemote, setTempRemote)
                        }
                      />
                      {remote}
                    </label>
                  ))}
                </div>

                <div className="flex justify-between mt-4 pt-3 border-t">
                  <button
                    onClick={() => handleClearAll(setTempRemote)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                  >
                    Clear All
                  </button>

                  <button
                    onClick={() => {
                   setRemote(tempRemote);
                   setOpenFilter(null);
                     }}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
                  >
                    Update
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Job Type */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenFilter(openFilter === 'jobType' ? null : 'jobType')
              }
              className="bg-white border rounded-full px-5 py-2 shadow-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Job type
            </button>

            {openFilter === 'jobType' && (
              <div className="absolute top-12 left-0 bg-white border rounded-xl shadow-lg p-4 w-64 z-10">
                <div className="space-y-3">
                  {['Full-time', 'Internship'].map((type) => (
                    <label key={type} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={tempJobType.includes(type)}
                        onChange={() =>
                          handleCheckboxChange(type, tempJobType, setTempJobType)
                        }
                      />
                      {type}
                    </label>
                  ))}
                </div>

                <div className="flex justify-between mt-4 pt-3 border-t">
                  <button
                    onClick={() => handleClearAll(setTempJobType)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                  >
                    Clear All
                  </button>

                  <button
                    onClick={handleUpdateJobType}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
                  >
                    Update
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Education Level */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenFilter(openFilter === 'education' ? null : 'education')
              }
              className="bg-white border rounded-full px-5 py-2 shadow-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Education level
            </button>

            {openFilter === 'education' && (
              <div className="absolute top-12 left-0 bg-white border rounded-xl shadow-lg p-4 w-64 z-10">
                <div className="space-y-3">
                  {["Bachelor's Degree", "Master's Degree","MBA / Bachelor's Degree"].map((edu) => (
                    <label key={edu} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={tempEducation.includes(edu)}
                        onChange={() =>
                          handleCheckboxChange(edu, tempEducation, setTempEducation)
                        }
                      />
                      {edu}
                    </label>
                  ))}
                </div>

                <div className="flex justify-between mt-4 pt-3 border-t">
                  <button
                     onClick={() => handleClearAll(setTempEducation)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                  >
                    Clear All
                  </button>

                  <button
                     onClick={() => {
                     setEducation(tempEducation);
                    setOpenFilter(null);
                    }}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
                  >
                    Update
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Industry */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenFilter(openFilter === 'industry' ? null : 'industry')
              }
              className="bg-white border rounded-full px-5 py-2 shadow-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Industry
            </button>

            {openFilter === 'industry' && (
              <div className="absolute top-12 left-0 bg-white border rounded-xl shadow-lg p-4 w-64 z-10">
                <div className="space-y-3">
                  {["IT Services","Software Development","Design & Creative","Enterprise Software","Data & AI","Analytics","Cloud Computing","Software Testing","Cyber Security",
                    "Artificial Intelligence", "Business Consulting", "IT Infrastructure","Technical Support", "Database Management","Product Management"
                   ].map((industry) => (
                    <label key={industry} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={tempIndustry.includes(industry)}
                        onChange={() =>
                          handleCheckboxChange(industry, tempIndustry, setTempIndustry)
                        }
                      />
                      {industry}
                    </label>
                  ))}
                </div>

                <div className="flex justify-between mt-4 pt-3 border-t">
                  <button
                    onClick={() => handleClearAll(setTempIndustry)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                  >
                    Clear All
                  </button>

                  <button
                   
                    onClick={() => {
                      setIndustry(tempIndustry);
                       setOpenFilter(null);
                      }}

                    className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
                  >
                    Update
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Date Posted */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenFilter(openFilter === 'datePosted' ? null : 'datePosted')
              }
              className="bg-white border rounded-full px-5 py-2 shadow-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Date posted
            </button>

            {openFilter === 'datePosted' && (
              <div className="absolute top-12 left-0 bg-white border rounded-xl shadow-lg p-4 w-56 z-10">
                <div className="space-y-3">
                  {['Last 24 hours', 'Last 7 days', 'Last 30 days'].map((date) => (
                    <label key={date} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={tempDatePosted.includes(date)}
                        onChange={() =>
                          handleCheckboxChange(date, tempDatePosted, setTempDatePosted)
                        }
                      />
                      {date}
                    </label>
                  ))}
                </div>

                <div className="flex justify-between mt-4 pt-3 border-t">
                  <button
                    onClick={() => handleClearAll(setTempDatePosted)}
                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                  >
                    Clear All
                  </button>

                  <button
                   onClick={() => {
                          setDatePosted(tempDatePosted);
                        setOpenFilter(null);
                             }}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
                  >
                    Update
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Job Count */}
        <div className="mb-6">
          <p className="text-gray-700 font-medium">
            {filteredJobs.length} jobs found
          </p>
        </div>

        {/* Job Cards */}
        {filteredJobs.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              No jobs found
            </h2>

            <p className="text-gray-500">
              Try changing your search or filter criteria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {currentJobs.map((job) => (
          <JobCard key={job.id} job={job} />
           ))}
          </div>
        )}

       {totalPages > 1 && (
  <div className="flex justify-center gap-3 mt-10">

    {Array.from(
      { length: totalPages },
      (_, index) => index + 1
    ).map((page) => (

      <button
        key={page}
        onClick={() => setCurrentPage(page)}
        className={`px-4 py-2 rounded-lg border ${
          currentPage === page
            ? "bg-blue-600 text-white"
            : "bg-white text-gray-700"
        }`}
      >
        {page}
      </button>

    ))}

  </div>
)}

      </div>
    </div>
  );
}

export default Jobs;