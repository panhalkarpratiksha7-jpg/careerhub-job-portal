import React, { useEffect, useState } from "react";
import { FileText } from "lucide-react";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("careerhubCurrentUser")
    );

    if (!currentUser) return;

    const storageKey = `applications_${currentUser.email}`;

    const data =
      JSON.parse(localStorage.getItem(storageKey)) || [];

    setApplications(data);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-4xl font-bold mb-8">
          My Applications
        </h1>

        {applications.length === 0 ? (

          <div className="bg-white rounded-xl shadow-md p-10 text-center">

            <FileText
              className="mx-auto text-blue-600 mb-4"
              size={55}
            />

            <h2 className="text-2xl font-semibold">
              No Applications Yet
            </h2>

            <p className="text-gray-500 mt-2">
              You haven't applied for any jobs yet.
            </p>

          </div>

        ) : (

          <div className="space-y-6">

            {applications.map((application, index) => (

              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <h2 className="text-2xl font-bold text-blue-600">
                      {application.jobTitle}
                    </h2>

                    <p className="text-gray-600 mt-2">
                      Applicant :
                      <span className="font-semibold">
                        {" "}
                        {application.name}
                      </span>
                    </p>

                    <p className="text-gray-600">
                      Email :
                      <span className="font-semibold">
                        {" "}
                        {application.email}
                      </span>
                    </p>

                    <p className="text-gray-600">
                      Phone :
                      <span className="font-semibold">
                        {" "}
                        {application.phone}
                      </span>
                    </p>

 <p className="text-gray-600">
  Resume :{" "}
  {application.resume && typeof application.resume === "object" ? (
    <a
      href={application.resume.file}
      download={application.resume.name}
      className="text-blue-600 underline font-semibold"
    >
      {application.resume.name}
    </a>
  ) : (
    <span className="font-semibold">{application.resume}</span>
  )}
</p>

                    <p className="text-gray-600">
                      Applied On :
                      <span className="font-semibold">
                        {" "}
                        {application.appliedDate}
                      </span>
                    </p>

                  </div>

                  <div>

                    <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
                      Applied
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default MyApplications;