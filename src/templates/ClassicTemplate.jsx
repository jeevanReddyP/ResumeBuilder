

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


const ClassicTemplate = ({ resume }) => {
  const p = resume?.personalInfo || {};
  const education = resume?.education || [];
  const experience = resume?.experience || [];
  const projects = resume?.projects || [];
  const skills = resume?.skill || resume?.skills || []; // ✅ handles both names

  return (
    <div className="p-6">
      <div className="text-sm opacity-80 flex flex-wrap gap-4">
        {p.email && <span>{p.email}</span>}
        {p.phone && <span>{p.phone}</span>}
        {p.linkedin && <span>{p.linkedin}</span>}
        {p.github && <span>{p.github}</span>}
      </div>

      {p.address && <p className="mt-2 opacity-90">{p.address}</p>}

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

      <Section title="Education">
        {education.length === 0 ? (
          <p className="opacity-70">No education added.</p>
        ) : (
          education.map((ed, i) => (
            <div key={i} className="mb-3">
              <div className="font-semibold">{ed.degree}</div>
              <div className="opacity-90">{ed.institution}</div>
              <div className="text-sm opacity-70">
                {fmtDate(ed.startYear)} {ed.startYear ? " - " : ""}
                {fmtDate(ed.endDate)}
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
    </div>
  );
};


export default ClassicTemplate;
