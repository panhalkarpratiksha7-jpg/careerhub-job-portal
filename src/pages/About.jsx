import React from 'react';

function About() {
  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-md p-8">

          <h1 className="text-4xl font-bold text-blue-600 mb-6">
            About CareerHub
          </h1>

          <p className="text-gray-700 leading-relaxed mb-4">
            CareerHub is a modern Job Finder Web Application designed to help
            job seekers discover the best career opportunities. Users can
            search jobs by title and location, view detailed job information,
            and save their favorite jobs for later.
          </p>

          <p className="text-gray-700 leading-relaxed">
            This project is built using React JS, Tailwind CSS, React Router,
            and LocalStorage, showcasing modern frontend development skills.
          </p>

        </div>
      </div>
    </div>
  );
}

export default About;