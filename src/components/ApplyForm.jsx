import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ApplyForm({ job }) {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("careerhubCurrentUser")
  );

  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || "",
    coverLetter: "",
    resume: null,
  });

  // Handle Input Change
  const handleChange = (e) => {
    if (e.target.type === "file") {
      const file = e.target.files[0];

      if (!file) return;

      if (file.type !== "application/pdf") {
        alert("Only PDF files are allowed.");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("Resume size should be less than 5 MB.");
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        setFormData((prev) => ({
          ...prev,
          resume: {
            name: file.name,
            file: reader.result,
          },
        }));
      };

      reader.readAsDataURL(file);
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.resume
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (!currentUser) {
      alert("Please Login First.");
      navigate("/login");
      return;
    }

    const storageKey = `applications_${currentUser.email}`;

    const applications =
      JSON.parse(localStorage.getItem(storageKey)) || [];

    const alreadyApplied = applications.find(
      (item) => item.jobId === job.id
    );

    if (alreadyApplied) {
      alert("You already applied for this job.");
      return;
    }

    const application = {
      id: Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      coverLetter: formData.coverLetter,
      resume: formData.resume,
      appliedDate: new Date().toLocaleDateString(),
      status: "Applied",
    };

    applications.push(application);

    localStorage.setItem(
      storageKey,
      JSON.stringify(applications)
    );

    // Update Current User Resume
    const updatedCurrentUser = {
      ...currentUser,
      resume: formData.resume,
    };

    localStorage.setItem(
      "careerhubCurrentUser",
      JSON.stringify(updatedCurrentUser)
    );

    // Update Users List
    const users =
      JSON.parse(localStorage.getItem("careerhubUsers")) || [];

    const updatedUsers = users.map((user) =>
      user.email === currentUser.email
        ? {
            ...user,
            resume: formData.resume,
          }
        : user
    );

    localStorage.setItem(
      "careerhubUsers",
      JSON.stringify(updatedUsers)
    );

    alert("Application Submitted Successfully!");

    navigate("/my-applications");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <textarea
        rows="5"
        name="coverLetter"
        placeholder="Write your Cover Letter..."
        value={formData.coverLetter}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <div>

        <label className="block text-gray-700 font-semibold mb-2">
          Upload Resume (PDF)
        </label>

        <input
          type="file"
          accept=".pdf"
          onChange={handleChange}
          className="w-full border-2 border-dashed border-blue-400 rounded-lg p-4
          file:bg-blue-600
          file:text-white
          file:px-4
          file:py-2
          file:border-0
          file:rounded-lg
          file:cursor-pointer
          cursor-pointer"
        />

        <p className="text-sm text-gray-500 mt-2">
          📄 Only PDF files are allowed (Maximum 5 MB)
        </p>

        {formData.resume && (
          <div className="mt-3 bg-green-50 border border-green-300 rounded-lg p-3">

            <p className="text-green-700 font-medium">
              ✅ Selected File : {formData.resume.name}
            </p>

          </div>
        )}

      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
      >
        Submit Application
      </button>

    </form>
  );
}

export default ApplyForm;