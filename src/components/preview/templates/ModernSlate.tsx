import { ResumeData } from "@/types/resume";

export function ModernSlate({ resume }: { resume: ResumeData }) {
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
      className="font-resume-sans text-[10.5pt] leading-[1.45] text-slate-800"
      style={{ fontFamily: "var(--font-resume-sans)" }}
    >
      {/* Top accent bar */}
      <div className="h-2.5 w-full" style={{ backgroundColor: accentColor }} />

      <div className="p-9">
        {/* Header */}
        <header className="border-b border-slate-200 pb-5">
          <h1 className="text-[24pt] font-bold tracking-tight text-slate-900 leading-tight">
            {personal.fullName || "Your Name"}
          </h1>
          {personal.jobTitle && (
            <p
              className="mt-1 text-[12pt] font-semibold"
              style={{ color: accentColor }}
            >
              {personal.jobTitle}
            </p>
          )}
          {contacts.length > 0 && (
            <p className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[9pt] text-slate-600">
              {contacts.map((c, i) => (
                <span key={i} className="inline-flex items-center gap-3">
                  {i > 0 && <span className="text-slate-300">&bull;</span>}
                  <span>{c}</span>
                </span>
              ))}
            </p>
          )}
        </header>

        {/* Summary */}
        {summary.trim() && (
          <section className="mt-5">
            <h2
              className="text-[9.5pt] font-bold uppercase tracking-widest"
              style={{ color: accentColor }}
            >
              Summary
            </h2>
            <p className="mt-1.5 text-slate-700">{summary}</p>
          </section>
        )}

        {/* Two-column body */}
        <div className="mt-6 grid grid-cols-12 gap-7">
          {/* Main column */}
          <div className="col-span-8 space-y-5">
            {experience.length > 0 && (
              <section>
                <h2
                  className="border-b border-slate-200 pb-1 text-[9.5pt] font-bold uppercase tracking-widest"
                  style={{ color: accentColor }}
                >
                  Experience
                </h2>
                <div className="mt-3 space-y-4">
                  {experience.map((exp) => {
                    const bullets = exp.highlights
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean);
                    return (
                      <div key={exp.id}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-bold text-slate-900">
                            {exp.role || "Role"}
                          </h3>
                          <span className="shrink-0 text-[8.5pt] font-medium text-slate-500">
                            {[exp.startDate, exp.current ? "Present" : exp.endDate]
                              .filter(Boolean)
                              .join(" – ")}
                          </span>
                        </div>
                        <p className="text-[9.5pt] font-medium text-slate-600">
                          {[exp.company, exp.location].filter(Boolean).join(" • ")}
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
              <section>
                <h2
                  className="border-b border-slate-200 pb-1 text-[9.5pt] font-bold uppercase tracking-widest"
                  style={{ color: accentColor }}
                >
                  Projects
                </h2>
                <div className="mt-3 space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-bold text-slate-900">
                          {proj.name || "Project"}
                          {proj.role && (
                            <span className="ml-2 font-normal text-slate-500">
                              — {proj.role}
                            </span>
                          )}
                        </h3>
                        {proj.link && (
                          <span className="shrink-0 text-[8.5pt] text-slate-500">
                            {proj.link}
                          </span>
                        )}
                      </div>
                      {proj.techStack && (
                        <p
                          className="text-[8.5pt] font-semibold"
                          style={{ color: accentColor }}
                        >
                          {proj.techStack}
                        </p>
                      )}
                      {proj.description && (
                        <p className="mt-1 text-[9.5pt] text-slate-700">
                          {proj.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Side column */}
          <div className="col-span-4 space-y-5">
            {skills.length > 0 && (
              <section>
                <h2
                  className="border-b border-slate-200 pb-1 text-[9.5pt] font-bold uppercase tracking-widest"
                  style={{ color: accentColor }}
                >
                  Skills
                </h2>
                <div className="mt-3 space-y-3">
                  {skills.map((group) => {
                    const tags = group.items
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    return (
                      <div key={group.id}>
                        {group.category && (
                          <h3 className="text-[9pt] font-bold text-slate-800">
                            {group.category}
                          </h3>
                        )}
                        <div className="mt-1 flex flex-wrap gap-1">
                          {tags.map((tag, i) => (
                            <span
                              key={i}
                              className="rounded bg-slate-100 px-2 py-0.5 text-[8.5pt] font-medium text-slate-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {education.length > 0 && (
              <section>
                <h2
                  className="border-b border-slate-200 pb-1 text-[9.5pt] font-bold uppercase tracking-widest"
                  style={{ color: accentColor }}
                >
                  Education
                </h2>
                <div className="mt-3 space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <h3 className="text-[9.5pt] font-bold text-slate-900">
                        {edu.degree || "Degree"}
                      </h3>
                      <p className="text-[9pt] text-slate-700">{edu.school}</p>
                      <p className="text-[8.5pt] text-slate-500">
                        {[edu.startDate, edu.endDate].filter(Boolean).join(" – ")}
                        {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                      </p>
                      {edu.details && (
                        <p className="mt-1 text-[8.5pt] text-slate-600">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
