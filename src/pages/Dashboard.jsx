import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {

  const navigate = useNavigate();

  const handleLogout = () => {
    // later remove token
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top bar */}
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-blue-600">
          ResumeBuilder Dashboard
        </h2>

        <button
          onClick={handleLogout}
          className="text-sm bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Main content */}
      <div className="p-8">

        {/* Welcome card */}
        <div className="bg-white p-6 rounded shadow mb-8">
          <h3 className="text-2xl font-semibold mb-2">
            Welcome to ResumeBuilder 👋
          </h3>
          <p className="text-gray-600">
            Start creating your resume and download it in PDF format.
          </p>
        </div>

        {/* Actions */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold text-lg mb-2">
              Create New Resume
            </h4>
            <p className="text-gray-600 mb-4">
              Start a new resume using guided form sections.
            </p>
            <Link
              to="/builder"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Start
            </Link>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold text-lg mb-2">
              My Resumes
            </h4>
            <p className="text-gray-600 mb-4">
              View and edit your previously created resumes.
            </p>
            <Link
              to="/my-resumes"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              View
            </Link>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h4 className="font-semibold text-lg mb-2">
              Profile
            </h4>
            <p className="text-gray-600 mb-4">
              Update your personal information.
            </p>
            <Link
              to="/profile"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Open
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
