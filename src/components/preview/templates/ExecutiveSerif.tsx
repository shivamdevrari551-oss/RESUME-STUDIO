import { ResumeData } from "@/types/resume";

export function ExecutiveSerif({ resume }: { resume: ResumeData }) {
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
      className="p-10 text-[10.5pt] leading-[1.48] text-slate-800"
      style={{ fontFamily: "var(--font-resume-sans)" }}
    >
      {/* Centered Editorial Header */}
      <header className="border-b-2 pb-4 text-center" style={{ borderColor: accentColor }}>
        <h1
          className="text-[26pt] font-bold tracking-tight text-slate-900"
          style={{ fontFamily: "var(--font-resume-serif)" }}
        >
          {personal.fullName || "Your Name"}
        </h1>
        {personal.jobTitle && (
          <p className="mt-0.5 text-[11pt] font-medium uppercase tracking-[0.16em] text-slate-600">
            {personal.jobTitle}
          </p>
        )}
        {contacts.length > 0 && (
          <p className="mt-2.5 flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-[8.5pt] text-slate-600">
            {contacts.map((c, i) => (
              <span key={i}>
                {i > 0 && <span className="mr-2.5 text-slate-300">|</span>}
                {c}
              </span>
            ))}
          </p>
        )}
      </header>

      {summary.trim() && (
        <section className="mt-5">
          <h2
            className="text-[10pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: accentColor }}
          >
            Executive Summary
          </h2>
          <p className="mt-1.5 text-slate-700">{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mt-5">
          <h2
            className="border-b border-slate-200 pb-1 text-[10pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: accentColor }}
          >
            Professional Experience
          </h2>
          <div className="mt-3 space-y-4">
            {experience.map((exp) => {
              const bullets = exp.highlights
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean);
              return (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-bold text-slate-900">
                        {exp.role || "Role"}
                      </span>
                      {exp.company && (
                        <span className="text-slate-700"> &mdash; {exp.company}</span>
                      )}
                    </div>
                    <span className="text-[8.5pt] italic text-slate-500">
                      {[exp.location, [exp.startDate, exp.current ? "Present" : exp.endDate].filter(Boolean).join(" – ")]
                        .filter(Boolean)
                        .join(" | ")}
                    </span>
                  </div>
                  {bullets.length > 0 && (
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[9.5pt] text-slate-700">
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
        <section className="mt-5">
          <h2
            className="border-b border-slate-200 pb-1 text-[10pt] font-bold uppercase tracking-[0.14em]"
            style={{ color: accentColor }}
          >
            Selected Projects
          </h2>
          <div className="mt-3 space-y-2.5">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex items-baseline justify-between">
                  <span className="font-bold text-slate-900">
                    {proj.name}
                    {proj.techStack && (
                      <span className="ml-2 text-[9pt] font-normal text-slate-500">
                        ({proj.techStack})
                      </span>
                    )}
                  </span>
                  {proj.link && (
                    <span className="text-[8.5pt] text-slate-500">{proj.link}</span>
                  )}
                </div>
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

      <div className="mt-5 grid grid-cols-2 gap-6">
        {education.length > 0 && (
          <section>
            <h2
              className="border-b border-slate-200 pb-1 text-[10pt] font-bold uppercase tracking-[0.14em]"
              style={{ color: accentColor }}
            >
              Education
            </h2>
            <div className="mt-2.5 space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <p className="font-bold text-slate-900">{edu.degree}</p>
                  <p className="text-[9.5pt] text-slate-700">{edu.school}</p>
                  <p className="text-[8.5pt] text-slate-500">
                    {[edu.startDate, edu.endDate].filter(Boolean).join(" – ")}
                    {edu.gpa ? ` | GPA: ${edu.gpa}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2
              className="border-b border-slate-200 pb-1 text-[10pt] font-bold uppercase tracking-[0.14em]"
              style={{ color: accentColor }}
            >
              Core Competencies
            </h2>
            <div className="mt-2.5 space-y-1.5 text-[9.5pt]">
              {skills.map((group) => (
                <p key={group.id}>
                  {group.category && (
                    <strong className="text-slate-900">{group.category}: </strong>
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
