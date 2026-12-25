import { ResumeData } from "@/types/resume";

export function MinimalSwiss({ resume }: { resume: ResumeData }) {
  const { personal, summary, experience, education, projects, skills, accentColor } =
    resume;

  const contacts = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
    personal.github,
  ].filter(Boolean);

  return (
    <div
      className="p-10 text-[10pt] leading-[1.48] text-slate-900"
      style={{ fontFamily: "var(--font-resume-sans)" }}
    >
      <header className="pb-5">
        <h1 className="text-[25pt] font-bold tracking-tight text-slate-950">
          {personal.fullName || "Your Name"}
        </h1>
        {personal.jobTitle && (
          <p className="mt-0.5 text-[11.5pt] font-medium text-slate-600">
            {personal.jobTitle}
          </p>
        )}
        {contacts.length > 0 && (
          <p className="mt-2.5 text-[8.5pt] text-slate-500">
            {contacts.join("  /  ")}
          </p>
        )}
      </header>

      <div className="space-y-5 border-t border-slate-900 pt-5">
        {summary.trim() && (
          <section className="grid grid-cols-12 gap-4">
            <h2
              className="col-span-3 text-[8.5pt] font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              Profile
            </h2>
            <p className="col-span-9 text-slate-700">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="grid grid-cols-12 gap-4 border-t border-slate-200 pt-4">
            <h2
              className="col-span-3 text-[8.5pt] font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              Experience
            </h2>
            <div className="col-span-9 space-y-4">
              {experience.map((exp) => {
                const bullets = exp.highlights
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean);
                return (
                  <div key={exp.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-bold text-slate-950">{exp.role}</h3>
                      <span className="shrink-0 text-[8.5pt] text-slate-500">
                        {[exp.startDate, exp.current ? "Present" : exp.endDate]
                          .filter(Boolean)
                          .join(" – ")}
                      </span>
                    </div>
                    <p className="text-[9pt] text-slate-600">
                      {[exp.company, exp.location].filter(Boolean).join(", ")}
                    </p>
                    {bullets.length > 0 && (
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[9.5pt] text-slate-700">
                        {bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="grid grid-cols-12 gap-4 border-t border-slate-200 pt-4">
            <h2
              className="col-span-3 text-[8.5pt] font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              Projects
            </h2>
            <div className="col-span-9 space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-950">{proj.name}</h3>
                    {proj.link && (
                      <span className="text-[8.5pt] text-slate-500">
                        {proj.link}
                      </span>
                    )}
                  </div>
                  {proj.techStack && (
                    <p className="text-[8.5pt] font-medium text-slate-500">
                      {proj.techStack}
                    </p>
                  )}
                  {proj.description && (
                    <p className="mt-0.5 text-[9.5pt] text-slate-700">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="grid grid-cols-12 gap-4 border-t border-slate-200 pt-4">
            <h2
              className="col-span-3 text-[8.5pt] font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              Education
            </h2>
            <div className="col-span-9 space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-950">{edu.degree}</h3>
                    <span className="text-[8.5pt] text-slate-500">
                      {[edu.startDate, edu.endDate].filter(Boolean).join(" – ")}
                    </span>
                  </div>
                  <p className="text-[9pt] text-slate-600">
                    {[edu.school, edu.gpa ? `GPA: ${edu.gpa}` : ""]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section className="grid grid-cols-12 gap-4 border-t border-slate-200 pt-4">
            <h2
              className="col-span-3 text-[8.5pt] font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              Skills
            </h2>
            <div className="col-span-9 space-y-1.5 text-[9.5pt]">
              {skills.map((group) => (
                <p key={group.id}>
                  {group.category && (
                    <strong className="text-slate-950">{group.category}: </strong>
                  )}
                  <span className="text-slate-700">{group.items}</span>
                </p>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
