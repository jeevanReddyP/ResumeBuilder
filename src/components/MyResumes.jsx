import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyResumes = () => {

  // temporary dummy data (later replace with API response)
  const [resumes, setResumes] = useState([]);

  useEffect(() => {

    // Later:
    // fetch("/api/resumes")
    //   .then(res => res.json())
    //   .then(data => setResumes(data));

    setResumes([
      {
        _id: "1",
        title: "Software Developer Resume",
        updatedAt: "2026-02-02"
      },
      {
        _id: "2",
        title: "Frontend Developer Resume",
        updatedAt: "2026-01-29"
      }
    ]);

  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Resumes</h2>

        <Link
          to="/builder"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + New Resume
        </Link>
      </div>

      {resumes.length === 0 ? (
        <div className="bg-white p-8 rounded shadow text-center">
          <p className="text-gray-600 mb-4">
            You have not created any resumes yet.
          </p>
          <Link
            to="/builder"
            className="text-blue-600 underline"
          >
            Create your first resume
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="bg-white p-5 rounded shadow"
            >

              <h3 className="font-semibold text-lg mb-2">
                {resume.title}
              </h3>

              <p className="text-sm text-gray-500 mb-4">
                Last updated: {resume.updatedAt}
              </p>

              <div className="flex gap-3">

                <Link
                  to={`/builder/${resume._id}`}
                  className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  Edit
                </Link>

                <button
                  className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Download
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default MyResumes;
