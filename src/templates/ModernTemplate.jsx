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


const ModernTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  const education = resume?.education || [];
  const experience = resume?.experience || [];
  const projects = resume?.projects || [];
  const skills = resume?.skill || resume?.skills || [];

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
                <div className="text-sm opacity-70">
                  {fmtDate(e.startDate)} {e.startDate ? " - " : ""}
                  {e.endDate ? fmtDate(e.endDate) : e.startDate ? "Present" : ""}
                </div>
                {e.description && <p className="mt-1">{e.description}</p>}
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
                {pr.description && <p className="opacity-90">{pr.description}</p>}
                {!!(pr.techStack || []).length && (
                  <div className="text-sm opacity-70">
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
                <div>{ed.institution}</div>
                <div className="text-sm opacity-70">
                  {fmtDate(ed.startYear)} {ed.startYear ? " - " : ""}
                  {fmtDate(ed.endDate)}
                </div>
              </div>
            ))
          )}
        </Section>
      </div>
    </div>
  );
};


// const Section = ({ title, children }) => (
//   <div className="mb-6">
//     <h2 className="text-sm font-semibold uppercase tracking-wide border-b pb-1">
//       {title}
//     </h2>
//     <div className="mt-2">{children}</div>
//   </div>
// );

export default ModernTemplate;
