import { ResumeData } from "@/types/resume";

export function TechGrid({ resume }: { resume: ResumeData }) {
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
      className="p-9 text-[10pt] leading-[1.45] text-slate-800"
      style={{ fontFamily: "var(--font-resume-sans)" }}
    >
      {/* Structured Header Card */}
      <header className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-[22pt] font-bold tracking-tight text-slate-900">
            {personal.fullName || "Your Name"}
          </h1>
          {personal.jobTitle && (
            <span
              className="rounded px-2.5 py-0.5 text-[9pt] font-semibold text-white"
              style={{
                backgroundColor: accentColor,
                fontFamily: "var(--font-resume-mono)",
              }}
            >
              {personal.jobTitle}
            </span>
          )}
        </div>
        {contacts.length > 0 && (
          <div
            className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[8.5pt] text-slate-600"
            style={{ fontFamily: "var(--font-resume-mono)" }}
          >
            {contacts.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        )}
      </header>

      {summary.trim() && (
        <section className="mt-5">
          <h2
            className="text-[9pt] font-bold uppercase tracking-widest"
            style={{ color: accentColor, fontFamily: "var(--font-resume-mono)" }}
          >
            // Summary
          </h2>
          <p className="mt-1.5 text-slate-700">{summary}</p>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mt-5">
          <h2
            className="text-[9pt] font-bold uppercase tracking-widest"
            style={{ color: accentColor, fontFamily: "var(--font-resume-mono)" }}
          >
            // Tech Stack
          </h2>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {skills.map((group) => {
              const tags = group.items
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
              return (
                <div
                  key={group.id}
                  className="rounded border border-slate-200 bg-slate-50/70 p-2.5"
                >
                  {group.category && (
                    <h3 className="text-[8.5pt] font-bold text-slate-900">
                      {group.category}
                    </h3>
                  )}
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {tags.map((t, i) => (
                      <span
                        key={i}
                        className="rounded bg-white px-1.5 py-0.5 text-[8pt] text-slate-700 ring-1 ring-slate-200"
                        style={{ fontFamily: "var(--font-resume-mono)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mt-5">
          <h2
            className="text-[9pt] font-bold uppercase tracking-widest"
            style={{ color: accentColor, fontFamily: "var(--font-resume-mono)" }}
          >
            // Experience
          </h2>
          <div className="mt-2.5 space-y-4">
            {experience.map((exp) => {
              const bullets = exp.highlights
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean);
              return (
                <div
                  key={exp.id}
                  className="border-l-2 pl-3.5"
                  style={{ borderColor: accentColor }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-900">
                      {exp.role}{" "}
                      {exp.company && (
                        <span className="font-medium text-slate-600">
                          @ {exp.company}
                        </span>
                      )}
                    </h3>
                    <span
                      className="shrink-0 text-[8pt] text-slate-500"
                      style={{ fontFamily: "var(--font-resume-mono)" }}
                    >
                      {[exp.startDate, exp.current ? "Present" : exp.endDate]
                        .filter(Boolean)
                        .join(" -> ")}
                    </span>
                  </div>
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
        <section className="mt-5">
          <h2
            className="text-[9pt] font-bold uppercase tracking-widest"
            style={{ color: accentColor, fontFamily: "var(--font-resume-mono)" }}
          >
            // Projects
          </h2>
          <div className="mt-2.5 grid grid-cols-2 gap-3">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="rounded border border-slate-200 p-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-bold text-slate-900">{proj.name}</h3>
                  {proj.link && (
                    <span className="truncate text-[8pt] text-slate-500">
                      {proj.link}
                    </span>
                  )}
                </div>
                {proj.techStack && (
                  <p
                    className="mt-0.5 text-[8pt] font-medium"
                    style={{
                      color: accentColor,
                      fontFamily: "var(--font-resume-mono)",
                    }}
                  >
                    {proj.techStack}
                  </p>
                )}
                {proj.description && (
                  <p className="mt-1 text-[9pt] text-slate-700">
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mt-5">
          <h2
            className="text-[9pt] font-bold uppercase tracking-widest"
            style={{ color: accentColor, fontFamily: "var(--font-resume-mono)" }}
          >
            // Education
          </h2>
          <div className="mt-2 space-y-2">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex items-baseline justify-between gap-2 text-[9.5pt]"
              >
                <div>
                  <strong className="text-slate-900">{edu.degree}</strong>
                  {edu.school && (
                    <span className="text-slate-600"> &mdash; {edu.school}</span>
                  )}
                </div>
                <span
                  className="shrink-0 text-[8pt] text-slate-500"
                  style={{ fontFamily: "var(--font-resume-mono)" }}
                >
                  {[edu.startDate, edu.endDate].filter(Boolean).join("–")}
                  {edu.gpa ? ` (${edu.gpa})` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
