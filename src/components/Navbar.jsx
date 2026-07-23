import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserCircle,
  ChevronDown,
  LogOut,
  User,
  FileText,
} from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);

  const menuRef = useRef();

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("careerhubCurrentUser")
    );

    setCurrentUser(user);

    // Close dropdown when clicking outside
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setOpenMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("careerhubCurrentUser");

    alert("Logged Out Successfully!");

    navigate("/login");

    window.location.reload();
  };

  return (
    <nav className="bg-blue-600 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        {/* Logo */}

        <Link
          to="/"
          className="text-3xl font-bold text-white"
        >
          CareerHub
        </Link>

        {/* Menu */}

        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="text-white hover:text-blue-200"
          >
            Home
          </Link>

          <Link
            to="/jobs"
            className="text-white hover:text-blue-200"
          >
            Jobs
          </Link>

          <Link
            to="/saved"
            className="text-white hover:text-blue-200"
          >
            Saved Jobs
          </Link>

          <Link
            to="/my-applications"
            className="text-white hover:text-blue-200"
          >
            Applications
          </Link>

          <Link
            to="/about"
            className="text-white hover:text-blue-200"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="text-white hover:text-blue-200"
          >
            Contact
          </Link>

          {/* ========================= */}

          {!currentUser ? (
            <>
              <Link
                to="/signup"
                className="text-white hover:text-blue-200"
              >
                Signup
              </Link>

              <Link
                to="/login"
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
              >
                Login
              </Link>
            </>
          ) : (
            <div
              className="relative"
              ref={menuRef}
            >
              {/* Avatar */}

              <button
                onClick={() =>
                  setOpenMenu(!openMenu)
                }
                className="flex items-center gap-2 bg-white px-3 py-2 rounded-full shadow hover:bg-gray-100 transition"
              >
                {currentUser.profileImage ? (
                  <img
                    src={currentUser.profileImage}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <UserCircle
                    className="text-blue-600"
                    size={35}
                  />
                )}

                <span className="font-semibold">
                  {currentUser.name}
                </span>

                <ChevronDown size={18} />
              </button>

              {/* Dropdown */}

              {openMenu && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl overflow-hidden">

                  <div className="px-5 py-4 border-b">

                    <h2 className="font-bold text-lg">
                      {currentUser.name}
                    </h2>

                    <p className="text-sm text-gray-500">
                      {currentUser.email}
                    </p>

                  </div>

                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100"
                  >
                    <User size={18} />

                    My Profile
                  </Link>

                  <Link
                    to="/my-applications"
                    className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100"
                  >
                    <FileText size={18} />

                    My Applications
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-red-50 text-red-600 w-full text-left"
                  >
                    <LogOut size={18} />

                    Logout
                  </button>

                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;