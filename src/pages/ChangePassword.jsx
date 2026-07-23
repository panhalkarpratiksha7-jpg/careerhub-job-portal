import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff } from "lucide-react";

function ChangePassword() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("careerhubCurrentUser")
  );

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Current password check
    if (formData.currentPassword !== currentUser.password) {
      alert("Current password is incorrect.");
      return;
    }

    // Password length
    if (formData.newPassword.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    // Match password
    if (formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("careerhubUsers")) || [];

    const updatedUsers = users.map((user) =>
      user.email === currentUser.email
        ? {
            ...user,
            password: formData.newPassword,
          }
        : user
    );

    localStorage.setItem(
      "careerhubUsers",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "careerhubCurrentUser",
      JSON.stringify({
        ...currentUser,
        password: formData.newPassword,
      })
    );

    alert("Password Changed Successfully!");

    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">

          <Lock
            size={50}
            className="mx-auto text-blue-600"
          />

          <h1 className="text-3xl font-bold mt-4">
            Change Password
          </h1>

          <p className="text-gray-500 mt-2">
            Update your account password
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Current Password */}

          <div className="relative">

            <input
              type={showCurrent ? "text" : "password"}
              name="currentPassword"
              placeholder="Current Password"
              value={formData.currentPassword}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowCurrent(!showCurrent)
              }
              className="absolute right-4 top-4"
            >
              {showCurrent ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

          {/* New Password */}

          <div className="relative">

            <input
              type={showNew ? "text" : "password"}
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowNew(!showNew)
              }
              className="absolute right-4 top-4"
            >
              {showNew ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

          {/* Confirm Password */}

          <div className="relative">

            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm New Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirm(!showConfirm)
              }
              className="absolute right-4 top-4"
            >
              {showConfirm ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Update Password
          </button>

        </form>

      </div>

    </div>
  );
}

export default ChangePassword;