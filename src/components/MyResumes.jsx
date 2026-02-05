import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getResumes, downloadResume } from "../services/api";

const MyResumes = () => {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchdata = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getResumes();
        const list = Array.isArray(data) ? data : data?.resumes || [data];
        setResumes(list);
      } catch (err) {
        setError(
          err?.response?.data?.message || err.message || "Failed to fetch resumes"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchdata();
  }, []);

  // ✅ Download PDF (default templateId + theme)
  const handleDownload = async (resumeId) => {
    try {
      const res = await downloadResume(resumeId, "classic", "light");

      const url = window.URL.createObjectURL(
        new Blob([res.data], { type: "application/pdf" })
      );

      const a = document.createElement("a");
      a.href = url;
      a.download = `resume-classic.pdf`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert(err?.response?.data?.message || "Download failed");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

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
          <Link to="/builder" className="text-blue-600 underline">
            Create your first resume
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {resumes.map((resume) => (
            <div
              key={resume._id}
              className="bg-white p-5 rounded shadow hover:shadow-md transition"
            >
              {/* ✅ click to open preview page */}
              <h3
                onClick={() => navigate(`/resume/${resume._id}/preview`)}
                className="font-semibold text-lg mb-2 cursor-pointer hover:underline"
              >
                {resume?.personalInfo?.firstname
                  ? `${resume.personalInfo.firstname} ${
                      resume.personalInfo.lastname || ""
                    }`
                  : "Untitled Resume"}
              </h3>

              <p className="text-sm text-gray-500 mb-4">
                Last updated:{" "}
                {resume?.updatedAt
                  ? new Date(resume.updatedAt).toLocaleString()
                  : "-"}
              </p>

              <div className="flex gap-3">
                {/* ✅ edit */}
                <Link
                  to={`/builder/${resume._id}`}
                  className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  Edit
                </Link>

                {/* ✅ download */}
                <button
                  onClick={() => handleDownload(resume._id)}
                  className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Download
                </button>
              </div>

              {/* Optional: button to open preview explicitly */}
              <button
                onClick={() => navigate(`/resume/${resume._id}/preview`)}
                className="mt-3 text-sm text-blue-600 underline"
              >
                View Templates
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyResumes;
