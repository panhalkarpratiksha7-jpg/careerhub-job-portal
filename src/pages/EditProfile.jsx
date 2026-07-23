import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Save, Upload } from "lucide-react";

function EditProfile() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("careerhubCurrentUser")
  );

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  const [formData, setFormData] = useState({
    name: currentUser.name || "",
    email: currentUser.email || "",
    phone: currentUser.phone || "",
    about: currentUser.about || "",
    skills: currentUser.skills
      ? currentUser.skills.join(", ")
      : "",
    location: currentUser.location || "",
    education: currentUser.education || "",
    experience: currentUser.experience || "",
    github: currentUser.github || "",
    linkedin: currentUser.linkedin || "",
    portfolio: currentUser.portfolio || "",
    profileImage: currentUser.profileImage || "",
    resume: currentUser.resume || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Profile Photo Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        profileImage: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Resume Upload
const handleResumeUpload = (e) => {
  const file = e.target.files[0];

  console.log(file);

  if (!file) return;

  console.log(file.type);
  console.log(file.size);

  if (file.type !== "application/pdf") {
    alert("Only PDF files are allowed.");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    console.log("loaded");

    setFormData((prev) => ({
      ...prev,
      resume: {
        name: file.name,
        file: reader.result,
      },
    }));
  };

  reader.readAsDataURL(file);
};
  const handleUpdate = (e) => {
    e.preventDefault();

    const users =
      JSON.parse(localStorage.getItem("careerhubUsers")) || [];

    const updatedUsers = users.map((user) =>
      user.email === currentUser.email
        ? {
            ...user,
            ...formData,
            skills: formData.skills
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean),
          }
        : user
    );

    localStorage.setItem(
      "careerhubUsers",
      JSON.stringify(updatedUsers)
    );

    const updatedCurrentUser = {
      ...currentUser,
      ...formData,
      skills: formData.skills
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    localStorage.setItem(
      "careerhubCurrentUser",
      JSON.stringify(updatedCurrentUser)
    );

    alert("Profile Updated Successfully!");

    navigate("/profile");

    window.location.reload();
  };

  

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Edit Profile
        </h1>

        <form
          onSubmit={handleUpdate}
          className="space-y-6"
        >

          {/* Profile Photo */}

<div className="bg-gray-50 rounded-xl p-6">

  <label className="block text-lg font-semibold mb-4">
    Profile Photo
  </label>

  <div className="flex flex-col items-center">

    {formData.profileImage ? (
      <img
        src={formData.profileImage}
        alt="Profile"
        className="w-36 h-36 rounded-full object-cover border-4 border-blue-600 shadow-lg mb-5"
      />
    ) : (
      <div className="w-36 h-36 rounded-full bg-gray-200 flex items-center justify-center border-4 border-dashed border-gray-400 mb-5">
        <Upload size={45} className="text-gray-500" />
      </div>
    )}

    <label
      htmlFor="profilePhoto"
      className="w-full border-2 border-dashed border-blue-400 rounded-xl p-6 text-center cursor-pointer hover:bg-blue-50 transition"
    >
      <Upload className="mx-auto text-blue-600 mb-3" size={35} />

      <p className="font-semibold text-gray-700">
        Click to Choose Profile Photo
      </p>

      <p className="text-sm text-gray-500 mt-2">
        JPG, PNG, JPEG (Max 2 MB)
      </p>

      <input
        id="profilePhoto"
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </label>

  </div>

</div>
          {/* Name */}



        <div>
           <label className="font-semibold block mb-2">
              Name
            </label>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
        </div>

          {/* Email */}
        <div>
          <label className="font-semibold block mb-2">
              Email
            </label>
          <input
            type="email"
            value={formData.email}
            disabled
            className="w-full border rounded-lg p-3 bg-gray-100 cursor-not-allowed"
          /> 
          </div>

          {/* Phone */}
        
        <div>
          <label className="font-semibold block mb-2">
              Phone
            </label>
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          /> 
          </div>

          {/* Location */}

        <div>
          <label className="font-semibold block mb-2">
             Location
            </label>
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />
          </div>

          {/* Education */}

          <input
            type="text"
            name="education"
            placeholder="Education"
            value={formData.education}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          {/* Experience */}

        <div>  
          <label className="font-semibold block mb-2">
              Experience
            </label>  
          <input
            type="text"
            name="experience"
            placeholder="Experience"
            value={formData.experience}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          /></div>

          {/* About */}

        <div>
          <label className="font-semibold block mb-2">
              About
            </label>

          <textarea
            rows="5"
            name="about"
            placeholder="Tell us about yourself..."
            value={formData.about}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          /></div>

          {/* Skills */}

        <div> 
          <label className="font-semibold block mb-2">
              Skills
            </label>
          <input
            type="text"
            name="skills"
            placeholder="React, Java, SQL, Power BI"
            value={formData.skills}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          /></div> 

          {/* GitHub */}

        <div>
          <label className="font-semibold block mb-2">
              GitHub
            </label>
          <input
            type="url"
            name="github"
            placeholder="GitHub URL"
            value={formData.github}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          /></div>

          {/* LinkedIn */}

        <div>
          <label className="font-semibold block mb-2">
              LinkedIn
            </label>
          <input
            type="url"
            name="linkedin"
            placeholder="LinkedIn URL"
            value={formData.linkedin}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          /></div>

          {/* Portfolio */}

        <div>
          <label className="font-semibold block mb-2">
              Portfolio
            </label>
          <input
            type="url"
            name="portfolio"
            placeholder="Portfolio Website"
            value={formData.portfolio}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          /></div>

          {/* Resume */}

          <div>

            <label className="font-semibold block mb-2">
              Resume (PDF)
            </label>

            <input
              type="file"
              accept=".pdf"
              onChange={handleResumeUpload}
              className="w-full border-2 border-dashed border-blue-400 rounded-lg p-4
              file:bg-blue-600
              file:text-white
              file:px-4
              file:py-2
              file:border-0
              file:rounded-lg
              file:cursor-pointer"
            />

          {formData.resume && (
  <div className="mt-3 bg-green-50 border border-green-300 rounded-lg p-3">
    <p className="text-green-700 font-medium">
      📄{" "}
      {typeof formData.resume === "object"
        ? formData.resume.name
        : formData.resume}
    </p>
  </div>
)}

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex justify-center items-center gap-2"
          >
            <Save size={20} />
            Update Profile
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditProfile;