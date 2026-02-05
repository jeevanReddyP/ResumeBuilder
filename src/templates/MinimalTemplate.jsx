import React from "react";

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


const MinimalTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  const education = resume?.education || [];
  const experience = resume?.experience || [];
  const projects = resume?.projects || [];
  const skills = resume?.skill || resume?.skills || [];

  return (
    <div className="p-6 text-sm">
      <div className="border-b pb-3 flex justify-between gap-4">
        <div>
          <div className="text-xl font-bold">{p.firstname} {p.lastname}</div>
          {p.address && <div className="opacity-80">{p.address}</div>}
        </div>
        <div className="text-right opacity-80">
          {p.email && <div>{p.email}</div>}
          {p.phone && <div>{p.phone}</div>}
        </div>
      </div>

      <Section title="Skills">
        {skills.length === 0 ? (
          <p className="opacity-70">No skills added.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <span key={i} className="border px-2 py-1 rounded text-xs">{s}</span>
            ))}
          </div>
        )}
      </Section>

      <Section title="Experience">
        {experience.length === 0 ? (
          <p className="opacity-70">No experience added.</p>
        ) : (
          experience.map((e, i) => (
            <div key={i} className="mb-3">
              <div className="font-semibold">{e.role} — {e.company}</div>
              <div className="opacity-70">{fmtDate(e.startDate)} - {e.endDate ? fmtDate(e.endDate) : "Present"}</div>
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
              <div>{ed.institution}</div>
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


export default MinimalTemplate;
