import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { getResume, downloadResume } from "../services/api";

const fmtDate = (d) => {
  if (!d) return "";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString();
};

const Section = ({ title, children }) => (
  <div className="mt-6">
    <h2 className="font-semibold text-lg border-b pb-2">{title}</h2>
    <div className="mt-3">{children}</div>
  </div>
);

const ResumePreview = () => {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [template, setTemplate] = useState("classic");
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await getResume(id);
        const r = data?.resume || data;
        console.log("RESUME DATA:", r); // ✅ see actual data in console
        setResume(r);
      } catch (e) {
        alert("Failed to load resume");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleDownload = async () => {
    try {
      const res = await downloadResume(id, template, theme);

      const url = window.URL.createObjectURL(
        new Blob([res.data], { type: "application/pdf" })
      );

      const a = document.createElement("a");
      a.href = url;
      a.download = `resume-${template}.pdf`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert(err?.response?.data?.message || "Download failed");
    }
  };

  const fullName = useMemo(() => {
    const p = resume?.personalInfo || {};
    return `${p.firstname || ""} ${p.lastname || ""}`.trim() || "Resume Preview";
  }, [resume]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!resume) return <div className="p-6">No resume found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[280px_1fr] gap-6">
        {/* Left panel */}
        <div className="bg-white rounded shadow p-4">
          <h2 className="text-lg font-bold mb-3">Choose Template</h2>

          <div className="space-y-2">
            {["classic", "minimal", "modern"].map((t) => (
              <button
                key={t}
                onClick={() => setTemplate(t)}
                className={`w-full text-left px-3 py-2 rounded border ${
                  template === t ? "bg-blue-600 text-white" : "bg-white"
                }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>

          <h3 className="text-sm font-semibold mt-4 mb-2">Theme</h3>
          <div className="flex gap-2">
            {["light", "dark"].map((th) => (
              <button
                key={th}
                onClick={() => setTheme(th)}
                className={`px-3 py-2 rounded border ${
                  theme === th ? "bg-slate-900 text-white" : "bg-white"
                }`}
              >
                {th}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownload}
            className="mt-4 w-full bg-green-600 text-white py-2 rounded"
          >
            Download PDF
          </button>
        </div>

        {/* Right: Preview */}
        <div className="bg-white rounded shadow overflow-hidden">
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold">{fullName}</h1>
            <p className="text-xs text-gray-500">
              Template: {template} | Theme: {theme}
            </p>
          </div>

          <div
            className={
              theme === "dark"
                ? "bg-slate-900 text-white min-h-[600px]"
                : "bg-white text-slate-900 min-h-[600px]"
            }
          >
            {template === "classic" ? (
              <ClassicTemplate resume={resume} />
            ) : template === "minimal" ? (
              <MinimalTemplate resume={resume} />
            ) : (
              <ModernTemplate resume={resume} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;

// ---------------- Templates ----------------

const ClassicTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  const skills = resume?.skill || resume?.skills || [];
  const experience = resume?.experience || [];
  const education = resume?.education || [];
  const projects = resume?.projects || [];

  return (
    <div className="p-6">
      <div className="text-sm opacity-80 flex flex-wrap gap-4">
        {p.email && <span>{p.email}</span>}
        {p.phone && <span>{p.phone}</span>}
        {p.linkedin && <span>{p.linkedin}</span>}
        {p.github && <span>{p.github}</span>}
      </div>

      {p.address && <div className="mt-2 opacity-90">{p.address}</div>}

      <Section title="Skills">
        {skills.length === 0 ? (
          <p className="opacity-70">No skills added.</p>
        ) : (
          <ul className="list-disc ml-6">
            {skills.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        )}
      </Section>

      <Section title="Experience">
        {experience.length === 0 ? (
          <p className="opacity-70">No experience added.</p>
        ) : (
          experience.map((e, i) => (
            <div key={i} className="mb-4">
              <div className="font-semibold">
                {e.role} — {e.company}
              </div>
              <div className="text-xs opacity-70">
                {fmtDate(e.startDate)} {e.startDate ? "-" : ""}{" "}
                {e.endDate ? fmtDate(e.endDate) : e.startDate ? "Present" : ""}
              </div>
              {e.description && <p className="text-sm mt-1">{e.description}</p>}
            </div>
          ))
        )}
      </Section>

      <Section title="Education">
        {education.length === 0 ? (
          <p className="opacity-70">No education added.</p>
        ) : (
          education.map((ed, i) => (
            <div key={i} className="mb-3">
              <div className="font-semibold">{ed.degree}</div>
              <div className="opacity-90">{ed.institution}</div>
              <div className="text-xs opacity-70">
                {fmtDate(ed.startYear)} {ed.startYear ? "-" : ""} {fmtDate(ed.endDate)}
              </div>
            </div>
          ))
        )}
      </Section>

      <Section title="Projects">
        {projects.length === 0 ? (
          <p className="opacity-70">No projects added.</p>
        ) : (
          projects.map((pr, i) => (
            <div key={i} className="mb-4">
              <div className="font-semibold">{pr.title}</div>
              {pr.description && <div className="opacity-90">{pr.description}</div>}
              {!!(pr.techStack || []).length && (
                <div className="text-xs opacity-70">
                  Tech: {(pr.techStack || []).join(", ")}
                </div>
              )}
            </div>
          ))
        )}
      </Section>
    </div>
  );
};

const MinimalTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  const skills = resume?.skill || resume?.skills || [];
  const experience = resume?.experience || [];
  const education = resume?.education || [];
  const projects = resume?.projects || [];

  return (
    <div className="p-6 text-sm">
      <div className="flex items-end justify-between gap-4 border-b pb-3">
        <div>
          <h2 className="text-xl font-bold">
            {p.firstname} {p.lastname}
          </h2>
          {p.address && <p className="opacity-80">{p.address}</p>}
        </div>
        <div className="text-right opacity-80">
          {p.email && <div>{p.email}</div>}
          {p.phone && <div>{p.phone}</div>}
          {p.linkedin && <div>{p.linkedin}</div>}
          {p.github && <div>{p.github}</div>}
        </div>
      </div>

      <Section title="Skills">
        {skills.length === 0 ? (
          <p className="opacity-70">No skills added.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <span key={i} className="border px-2 py-1 rounded text-xs">
                {s}
              </span>
            ))}
          </div>
        )}
      </Section>

      <Section title="Experience">
        {experience.length === 0 ? (
          <p className="opacity-70">No experience added.</p>
        ) : (
          experience.map((e, i) => (
            <div key={i} className="mb-4">
              <div className="font-semibold">{e.role} — {e.company}</div>
              <div className="text-xs opacity-70">
                {fmtDate(e.startDate)} - {e.endDate ? fmtDate(e.endDate) : "Present"}
              </div>
              {e.description && <div className="mt-1">{e.description}</div>}
            </div>
          ))
        )}
      </Section>

      <Section title="Education">
        {education.length === 0 ? (
          <p className="opacity-70">No education added.</p>
        ) : (
          education.map((ed, i) => (
            <div key={i} className="mb-3">
              <div className="font-semibold">{ed.degree}</div>
              <div className="opacity-90">{ed.institution}</div>
            </div>
          ))
        )}
      </Section>

      <Section title="Projects">
        {projects.length === 0 ? (
          <p className="opacity-70">No projects added.</p>
        ) : (
          projects.map((pr, i) => (
            <div key={i} className="mb-3">
              <div className="font-semibold">{pr.title}</div>
              {pr.description && <div className="opacity-90">{pr.description}</div>}
            </div>
          ))
        )}
      </Section>
    </div>
  );
};

const ModernTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  const skills = resume?.skill || resume?.skills || [];
  const experience = resume?.experience || [];
  const education = resume?.education || [];
  const projects = resume?.projects || [];

  return (
    <div className="grid md:grid-cols-[260px_1fr]">
      <div className="bg-slate-900 text-white p-6">
        <div className="text-2xl font-bold leading-tight">
          {p.firstname} {p.lastname}
        </div>

        <div className="mt-4 text-xs space-y-2 opacity-90">
          {p.email && <div>{p.email}</div>}
          {p.phone && <div>{p.phone}</div>}
          {p.linkedin && <div>{p.linkedin}</div>}
          {p.github && <div>{p.github}</div>}
          {p.address && <div className="pt-2 opacity-80">{p.address}</div>}
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide">Skills</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {skills.length === 0 ? (
              <span className="text-xs opacity-70">No skills</span>
            ) : (
              skills.map((s, i) => (
                <span key={i} className="text-[11px] bg-white/10 px-2 py-1 rounded">
                  {s}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="p-6">
        <Section title="Experience">
          {experience.length === 0 ? (
            <p className="opacity-70">No experience added.</p>
          ) : (
            experience.map((e, i) => (
              <div key={i} className="mb-4">
                <div className="font-semibold">{e.role} — {e.company}</div>
                <div className="text-xs opacity-70">
                  {fmtDate(e.startDate)} - {e.endDate ? fmtDate(e.endDate) : "Present"}
                </div>
                {e.description && <div className="mt-1">{e.description}</div>}
              </div>
            ))
          )}
        </Section>

        <Section title="Projects">
          {projects.length === 0 ? (
            <p className="opacity-70">No projects added.</p>
          ) : (
            projects.map((pr, i) => (
              <div key={i} className="mb-4">
                <div className="font-semibold">{pr.title}</div>
                {pr.description && <div className="opacity-90">{pr.description}</div>}
                {!!(pr.techStack || []).length && (
                  <div className="text-xs opacity-70">
                    Tech: {(pr.techStack || []).join(", ")}
                  </div>
                )}
              </div>
            ))
          )}
        </Section>

        <Section title="Education">
          {education.length === 0 ? (
            <p className="opacity-70">No education added.</p>
          ) : (
            education.map((ed, i) => (
              <div key={i} className="mb-3">
                <div className="font-semibold">{ed.degree}</div>
                <div className="opacity-90">{ed.institution}</div>
              </div>
            ))
          )}
        </Section>
      </div>
    </div>
  );
};
