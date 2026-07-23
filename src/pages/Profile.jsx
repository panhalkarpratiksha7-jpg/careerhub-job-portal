import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserCircle,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  FileText,
  Code,
  Globe,
  Download,
  Pencil,
  Lock,
  LogOut,
} from "lucide-react";



function Profile() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("careerhubCurrentUser")
  );

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  // Profile Completion
  const fields = [
    currentUser.name,
    currentUser.phone,
    currentUser.about,
    currentUser.skills,
    currentUser.location,
    currentUser.education,
    currentUser.experience,
    currentUser.github,
    currentUser.linkedin,
    currentUser.portfolio,
    currentUser.resume,
    currentUser.profileImage,
  ];

  const completedFields = fields.filter(Boolean).length;

  const profilePercentage = Math.round(
    (completedFields / fields.length) * 100
  );

const downloadResume = () => {
  if (!currentUser.resume || !currentUser.resume.file) {
    alert("Resume not uploaded.");
    return;
  }

  const link = document.createElement("a");

  link.href = currentUser.resume.file;
  link.download = currentUser.resume.name;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  

  const handleLogout = () => {
    localStorage.removeItem("careerhubCurrentUser");
    alert("Logged Out Successfully!");
    navigate("/login");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Header */}

        <div className="bg-linear-to-r from-blue-600 to-indigo-700 text-white p-8">

          <div className="flex flex-col md:flex-row items-center gap-6">

            {currentUser.profileImage ? (
              <img
                src={currentUser.profileImage}
                alt="Profile"
                className="w-36 h-36 rounded-full border-4 border-white object-cover"
              />
            ) : (
              <UserCircle size={130} />
            )}

            <div>

              <h1 className="text-4xl font-bold">
                {currentUser.name}
              </h1>

              <p className="mt-2 text-blue-100">
                CareerHub Member
              </p>

              <div className="mt-5">

                <p className="font-semibold">
                  Profile Completion ({profilePercentage}%)
                </p>

                <div className="w-80 bg-white/30 rounded-full h-3 mt-2">

                  <div
                    className="bg-green-400 h-3 rounded-full"
                    style={{
                      width: `${profilePercentage}%`,
                    }}
                  ></div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Body */}

        <div className="p-8 space-y-8">

          {/* Personal Information */}

          <div className="bg-gray-50 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-5">
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <div className="flex items-center gap-3">
                <Mail className="text-blue-600" />
                {currentUser.email}
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-blue-600" />
                {currentUser.phone}
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-blue-600" />
                {currentUser.location || "Not Added"}
              </div>

              <div className="flex items-center gap-3">
                <GraduationCap className="text-blue-600" />
                {currentUser.education || "Not Added"}
              </div>

              <div className="flex items-center gap-3">
                <Briefcase className="text-blue-600" />
                {currentUser.experience || "Not Added"}
              </div>

            </div>

          </div>

          {/* About */}

          <div className="bg-gray-50 rounded-xl p-6">

            <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">

              <FileText className="text-blue-600" />

              About Me

            </h2>

            <p className="text-gray-700 leading-8">

              {currentUser.about ||
                "No About Me added yet."}

            </p>

          </div>

          {/* Skills */}

          <div className="bg-gray-50 rounded-xl p-6">

            <h2 className="text-2xl font-bold flex items-center gap-2 mb-5">

              <Code className="text-blue-600" />

              Skills

            </h2>

            <div className="flex flex-wrap gap-3">

              {currentUser.skills &&
              currentUser.skills.length > 0 ? (
                currentUser.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p>No Skills Added</p>
              )}

            </div>

          </div>

          {/* Social Links */}

          <div className="bg-gray-50 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-5">
              Social Links
            </h2>

            <div className="space-y-4">

              {currentUser.github && (
                <a
                  href={currentUser.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-blue-600 hover:underline"
                >
                 🌐 GitHub
                </a>
              )}

              {currentUser.linkedin && (
                <a
                  href={currentUser.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-blue-600 hover:underline"
                >
                 
                      💼 LinkedIn

                </a>
              )}

              {currentUser.portfolio && (
                <a
                  href={currentUser.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-blue-600 hover:underline"
                >
                  <Globe />
                  Portfolio
                </a>
              )}

            </div>

          </div>

          {/* Resume */}

               <div className="bg-gray-50 rounded-xl p-5">

  {currentUser.resume ? (
    <>
      <p className="text-gray-700 mb-4">
        📄{" "}
        {typeof currentUser.resume === "object"
          ? currentUser.resume.name
          : currentUser.resume}
      </p>

      <button
        onClick={downloadResume}
        className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition"
      >
        <Download size={18} />
        Download Resume
      </button>
    </>
  ) : (
    <p className="text-gray-500">
      No Resume Uploaded
    </p>
  )}

</div>


          {/* Buttons */}

          <div className="flex flex-wrap gap-4 pt-5">

            <Link
              to="/edit-profile"
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              <Pencil size={18} />
              Edit Profile
            </Link>

            <Link
              to="/change-password"
              className="flex items-center gap-2 bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600"
            >
              <Lock size={18} />
              Change Password
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;