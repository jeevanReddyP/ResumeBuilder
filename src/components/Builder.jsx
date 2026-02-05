import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getResume, updateResume, createResume } from "../services/api";

const emptyEducation = { degree: "", institution: "", startYear: "", endDate: "" };
const emptyExperience = { company: "", role: "", startDate: "", endDate: "", description: "" };
const emptyProject = { title: "", description: "", techStack: [""] };

const ResumeBuilder = () => {
  const { id } = useParams(); // edit mode if id exists

  const [formData, setFormData] = useState({
    personalInfo: {
      firstname: "",
      lastname: "",
      phone: "",
      email: "",
      address: "",
      linkedin: "",
      github: "",
    },
    education: [emptyEducation],
    experience: [emptyExperience],
    skill: [""],
    projects: [emptyProject],
  });

  const [loading, setLoading] = useState(false);

  // ---------- Helpers ----------
  const toDateInput = (val) => {
    if (!val) return "";
    const d = new Date(val);
    if (Number.isNaN(d.getTime())) return "";
    return d.toISOString().slice(0, 10);
  };

  // ---------- Fetch on Edit ----------
  useEffect(() => {
    const fetchResume = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await getResume(id);

        const resumeData = data?.resume || data;

        setFormData((prev) => ({
          ...prev,
          ...resumeData,
          personalInfo: {
            ...prev.personalInfo,
            ...(resumeData.personalInfo || {}),
          },
          education:
            (resumeData.education || []).length > 0
              ? resumeData.education.map((e) => ({
                  degree: e.degree || "",
                  institution: e.institution || "",
                  startYear: toDateInput(e.startYear),
                  endDate: toDateInput(e.endDate),
                }))
              : [emptyEducation],
          experience:
            (resumeData.experience || []).length > 0
              ? resumeData.experience.map((ex) => ({
                  company: ex.company || "",
                  role: ex.role || "",
                  startDate: toDateInput(ex.startDate),
                  endDate: toDateInput(ex.endDate),
                  description: ex.description || "",
                }))
              : [emptyExperience],
          skill: (resumeData.skill || []).length > 0 ? resumeData.skill : [""],
          projects:
            (resumeData.projects || []).length > 0
              ? resumeData.projects.map((p) => ({
                  title: p.title || "",
                  description: p.description || "",
                  techStack: (p.techStack || []).length > 0 ? p.techStack : [""],
                }))
              : [emptyProject],
        }));
      } catch (err) {
        console.log("FETCH ERROR:", err);
        alert(err?.response?.data?.message || "Failed to load resume");
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  // ---------- Personal Info ----------
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [name]: value },
    }));
  };

  // ---------- Education ----------
  const handleEducationChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.education];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, education: updated };
    });
  };

  const addEducation = () => {
    setFormData((prev) => ({ ...prev, education: [...prev.education, emptyEducation] }));
  };

  const removeEducation = (index) => {
    setFormData((prev) => {
      const updated = prev.education.filter((_, i) => i !== index);
      return { ...prev, education: updated.length ? updated : [emptyEducation] };
    });
  };

  // ---------- Experience ----------
  const handleExperienceChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.experience];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, experience: updated };
    });
  };

  const addExperience = () => {
    setFormData((prev) => ({ ...prev, experience: [...prev.experience, emptyExperience] }));
  };

  const removeExperience = (index) => {
    setFormData((prev) => {
      const updated = prev.experience.filter((_, i) => i !== index);
      return { ...prev, experience: updated.length ? updated : [emptyExperience] };
    });
  };

  // ---------- Skills ----------
  const handleSkillChange = (index, value) => {
    setFormData((prev) => {
      const updated = [...prev.skill];
      updated[index] = value;
      return { ...prev, skill: updated };
    });
  };

  const addSkill = () => setFormData((prev) => ({ ...prev, skill: [...prev.skill, ""] }));

  const removeSkill = (index) => {
    setFormData((prev) => {
      const updated = prev.skill.filter((_, i) => i !== index);
      return { ...prev, skill: updated.length ? updated : [""] };
    });
  };

  // ---------- Projects ----------
  const handleProjectChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.projects];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, projects: updated };
    });
  };

  const handleProjectTechChange = (pIndex, tIndex, value) => {
    setFormData((prev) => {
      const projects = [...prev.projects];
      const tech = [...(projects[pIndex].techStack || [""])];
      tech[tIndex] = value;
      projects[pIndex] = { ...projects[pIndex], techStack: tech };
      return { ...prev, projects };
    });
  };

  const addProject = () => setFormData((prev) => ({ ...prev, projects: [...prev.projects, emptyProject] }));

  const removeProject = (index) => {
    setFormData((prev) => {
      const updated = prev.projects.filter((_, i) => i !== index);
      return { ...prev, projects: updated.length ? updated : [emptyProject] };
    });
  };

  const addTechStack = (pIndex) => {
    setFormData((prev) => {
      const projects = [...prev.projects];
      const tech = [...(projects[pIndex].techStack || [""])];
      tech.push("");
      projects[pIndex] = { ...projects[pIndex], techStack: tech };
      return { ...prev, projects };
    });
  };

  const removeTechStack = (pIndex, tIndex) => {
    setFormData((prev) => {
      const projects = [...prev.projects];
      const tech = (projects[pIndex].techStack || []).filter((_, i) => i !== tIndex);
      projects[pIndex] = { ...projects[pIndex], techStack: tech.length ? tech : [""] };
      return { ...prev, projects };
    });
  };

  // ---------- Save ----------
  const handleSave = async () => {
    try {
      setLoading(true);

      // Prepare payload: convert "" dates to null (optional but cleaner)
      const payload = {
        ...formData,
        education: formData.education.map((e) => ({
          ...e,
          startYear: e.startYear ? new Date(e.startYear) : null,
          endDate: e.endDate ? new Date(e.endDate) : null,
        })),
        experience: formData.experience.map((ex) => ({
          ...ex,
          startDate: ex.startDate ? new Date(ex.startDate) : null,
          endDate: ex.endDate ? new Date(ex.endDate) : null,
        })),
        skill: formData.skill.filter((s) => s.trim() !== ""),
        projects: formData.projects.map((p) => ({
          ...p,
          techStack: (p.techStack || []).filter((t) => t.trim() !== ""),
        })),
      };

      if (id) {
        await updateResume(id, payload);
        alert("Resume updated successfully!");
      } else {
        await createResume(payload);
        alert("Resume created successfully!");
      }
    } catch (err) {
      alert(err?.response?.data?.message || err.message || "Save failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">{id ? "Edit Resume" : "Create Resume"}</h2>

        {/* ---------------- Personal Info ---------------- */}
        <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <input className="border p-2 rounded" name="firstname" value={formData.personalInfo.firstname} onChange={handlePersonalChange} placeholder="First Name" />
          <input className="border p-2 rounded" name="lastname" value={formData.personalInfo.lastname} onChange={handlePersonalChange} placeholder="Last Name" />
          <input className="border p-2 rounded" name="email" value={formData.personalInfo.email} onChange={handlePersonalChange} placeholder="Email" />
          <input className="border p-2 rounded" name="phone" value={formData.personalInfo.phone} onChange={handlePersonalChange} placeholder="Phone" />
          <input className="border p-2 rounded md:col-span-2" name="address" value={formData.personalInfo.address} onChange={handlePersonalChange} placeholder="Address" />
          <input className="border p-2 rounded" name="linkedin" value={formData.personalInfo.linkedin} onChange={handlePersonalChange} placeholder="LinkedIn URL" />
          <input className="border p-2 rounded" name="github" value={formData.personalInfo.github} onChange={handlePersonalChange} placeholder="GitHub URL" />
        </div>

        {/* ---------------- Education ---------------- */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Education</h3>
          <button type="button" onClick={addEducation} className="px-3 py-1 rounded bg-blue-600 text-white">
            + Add
          </button>
        </div>

        {formData.education.map((edu, idx) => (
          <div key={idx} className="border rounded p-4 mb-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input className="border p-2 rounded" value={edu.degree} onChange={(e) => handleEducationChange(idx, "degree", e.target.value)} placeholder="Degree" />
              <input className="border p-2 rounded" value={edu.institution} onChange={(e) => handleEducationChange(idx, "institution", e.target.value)} placeholder="Institution" />
              <input type="date" className="border p-2 rounded" value={edu.startYear} onChange={(e) => handleEducationChange(idx, "startYear", e.target.value)} />
              <input type="date" className="border p-2 rounded" value={edu.endDate} onChange={(e) => handleEducationChange(idx, "endDate", e.target.value)} />
            </div>

            <div className="mt-3 text-right">
              <button type="button" onClick={() => removeEducation(idx)} className="px-3 py-1 rounded bg-red-600 text-white">
                Remove
              </button>
            </div>
          </div>
        ))}

        {/* ---------------- Experience ---------------- */}
        <div className="flex items-center justify-between mt-6 mb-3">
          <h3 className="text-lg font-semibold">Experience</h3>
          <button type="button" onClick={addExperience} className="px-3 py-1 rounded bg-blue-600 text-white">
            + Add
          </button>
        </div>

        {formData.experience.map((ex, idx) => (
          <div key={idx} className="border rounded p-4 mb-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input className="border p-2 rounded" value={ex.company} onChange={(e) => handleExperienceChange(idx, "company", e.target.value)} placeholder="Company" />
              <input className="border p-2 rounded" value={ex.role} onChange={(e) => handleExperienceChange(idx, "role", e.target.value)} placeholder="Role" />
              <input type="date" className="border p-2 rounded" value={ex.startDate} onChange={(e) => handleExperienceChange(idx, "startDate", e.target.value)} />
              <input type="date" className="border p-2 rounded" value={ex.endDate} onChange={(e) => handleExperienceChange(idx, "endDate", e.target.value)} />
              <textarea className="border p-2 rounded md:col-span-2" rows={3} value={ex.description} onChange={(e) => handleExperienceChange(idx, "description", e.target.value)} placeholder="Description" />
            </div>

            <div className="mt-3 text-right">
              <button type="button" onClick={() => removeExperience(idx)} className="px-3 py-1 rounded bg-red-600 text-white">
                Remove
              </button>
            </div>
          </div>
        ))}

        {/* ---------------- Skills ---------------- */}
        <div className="flex items-center justify-between mt-6 mb-3">
          <h3 className="text-lg font-semibold">Skills</h3>
          <button type="button" onClick={addSkill} className="px-3 py-1 rounded bg-blue-600 text-white">
            + Add
          </button>
        </div>

        {formData.skill.map((s, idx) => (
          <div key={idx} className="flex gap-2 mb-2">
            <input className="border p-2 rounded flex-1" value={s} onChange={(e) => handleSkillChange(idx, e.target.value)} placeholder="Skill (e.g., React)" />
            <button type="button" onClick={() => removeSkill(idx)} className="px-3 py-1 rounded bg-red-600 text-white">
              Remove
            </button>
          </div>
        ))}

        {/* ---------------- Projects ---------------- */}
        <div className="flex items-center justify-between mt-6 mb-3">
          <h3 className="text-lg font-semibold">Projects</h3>
          <button type="button" onClick={addProject} className="px-3 py-1 rounded bg-blue-600 text-white">
            + Add
          </button>
        </div>

        {formData.projects.map((p, pIdx) => (
          <div key={pIdx} className="border rounded p-4 mb-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input className="border p-2 rounded md:col-span-2" value={p.title} onChange={(e) => handleProjectChange(pIdx, "title", e.target.value)} placeholder="Project Title" />
              <textarea className="border p-2 rounded md:col-span-2" rows={3} value={p.description} onChange={(e) => handleProjectChange(pIdx, "description", e.target.value)} placeholder="Project Description" />
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold">Tech Stack</p>
                <button type="button" onClick={() => addTechStack(pIdx)} className="px-3 py-1 rounded bg-blue-600 text-white">
                  + Add Tech
                </button>
              </div>

              {(p.techStack || [""]).map((t, tIdx) => (
                <div key={tIdx} className="flex gap-2 mb-2">
                  <input className="border p-2 rounded flex-1" value={t} onChange={(e) => handleProjectTechChange(pIdx, tIdx, e.target.value)} placeholder="Tech (e.g., Node.js)" />
                  <button type="button" onClick={() => removeTechStack(pIdx, tIdx)} className="px-3 py-1 rounded bg-red-600 text-white">
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-3 text-right">
              <button type="button" onClick={() => removeProject(pIdx)} className="px-3 py-1 rounded bg-red-600 text-white">
                Remove Project
              </button>
            </div>
          </div>
        ))}

        {/* ---------------- Save Button ---------------- */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            className="bg-green-600 text-white px-5 py-2 rounded"
            disabled={loading}
          >
            {id ? "Update Resume" : "Save Resume"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
