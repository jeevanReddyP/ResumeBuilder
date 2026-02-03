import React, { useState } from "react";
import { createResume } from "../services/api";
;   // adjust path if needed

const Builder = () => {

  const [resume, setResume] = useState({
    name: "",
    email: "",
    phone: "",
    summary: "",
    education: "",
    skills: "",
    projects: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setResume(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      const data = await createResume(resume);

      alert("Resume saved successfully!");
      console.log("Saved resume:", data);

    } catch (error) {
      console.error(error);
      alert(
        error?.response?.data?.message || "Failed to save resume"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h2 className="text-2xl font-bold mb-6">
        Resume Builder
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Form Section */}
        <div className="bg-white p-6 rounded shadow space-y-4">

          <h3 className="text-xl font-semibold mb-2">Personal Details</h3>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={resume.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={resume.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={resume.phone}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />

          <h3 className="text-xl font-semibold mt-4 mb-2">
            Professional Summary
          </h3>

          <textarea
            name="summary"
            placeholder="Short profile summary"
            value={resume.summary}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            rows="3"
          />

          <h3 className="text-xl font-semibold mt-4 mb-2">
            Education
          </h3>

          <textarea
            name="education"
            placeholder="Your education details"
            value={resume.education}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            rows="3"
          />

          <h3 className="text-xl font-semibold mt-4 mb-2">
            Skills
          </h3>

          <textarea
            name="skills"
            placeholder="Example: React, Node.js, MongoDB"
            value={resume.skills}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            rows="2"
          />

          <h3 className="text-xl font-semibold mt-4 mb-2">
            Projects
          </h3>

          <textarea
            name="projects"
            placeholder="Project name and description"
            value={resume.projects}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            rows="3"
          />

          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 mt-4 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Resume"}
          </button>

        </div>

        {/* Preview Section */}
        <div className="bg-white p-6 rounded shadow">

          <h3 className="text-xl font-semibold mb-4">
            Live Preview
          </h3>

          <div className="space-y-3 text-sm">

            <div>
              <h4 className="font-bold text-lg">
                {resume.name || "Your Name"}
              </h4>
              <p className="text-gray-600">
                {resume.email || "email@example.com"} |{" "}
                {resume.phone || "Phone number"}
              </p>
            </div>

            <div>
              <h5 className="font-semibold">Summary</h5>
              <p>{resume.summary || "Your professional summary..."}</p>
            </div>

            <div>
              <h5 className="font-semibold">Education</h5>
              <p>{resume.education || "Your education details..."}</p>
            </div>

            <div>
              <h5 className="font-semibold">Skills</h5>
              <p>{resume.skills || "Your skills..."}</p>
            </div>

            <div>
              <h5 className="font-semibold">Projects</h5>
              <p>{resume.projects || "Your projects..."}</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Builder;
