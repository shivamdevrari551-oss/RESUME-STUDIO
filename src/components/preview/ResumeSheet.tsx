"use client";

import React from "react";
import { ResumeData, SectionId } from "@/types/resume";

interface ResumeSheetProps {
  resume: ResumeData;
  onSelectSection?: (section: SectionId | "personal") => void;
  interactive?: boolean;
}

const FONT_MAP = {
  sans: "var(--font-resume-sans)",
  serif: "var(--font-resume-serif)",
  mono: "var(--font-resume-mono)",
  display: "var(--font-space-grotesk)",
};

const SIZE_MAP = {
  compact: { base: "9.5pt", h1: "21pt", h2: "8.8pt", pad: "p-8" },
  standard: { base: "10.2pt", h1: "24pt", h2: "9.5pt", pad: "p-10" },
  comfortable: { base: "11pt", h1: "26pt", h2: "10.2pt", pad: "p-11" },
};

export function ResumeSheet({
  resume,
  onSelectSection,
  interactive = false,
}: ResumeSheetProps) {
  const {
    template,
    customization,
    sectionOrder,
    hiddenSections,
    personal,
    summary,
    experience,
    education,
    projects,
    skills,
    certifications,
    achievements,
  } = resume;

  const isDark = template === "premium-dark";
  const accent = customization.accentColor || "#171717";
  const size = SIZE_MAP[customization.fontSize] ?? SIZE_MAP.standard;
  const baseFont =
    template === "executive" || template === "elegant"
      ? customization.fontFamily === "sans"
        ? "var(--font-resume-serif)"
        : FONT_MAP[customization.fontFamily]
      : template === "software-engineer" && customization.fontFamily === "sans"
        ? "var(--font-resume-sans)"
        : FONT_MAP[customization.fontFamily];

  const contacts = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
    personal.github,
  ].filter(Boolean);

  const effectiveAccent = isDark ? "#BBCCD7" : accent;
  const headingColor = isDark ? "#BBCCD7" : accent;
  const primaryText = isDark ? "text-[#D7E2EA]" : "text-[#0C0C0C]";
  const secondaryText = isDark ? "text-[#BBCCD7]/85" : "text-[#454B54]";
  const mutedText = isDark ? "text-[#646973]" : "text-[#646973]";
  const borderCol = isDark ? "border-[#646973]/35" : "border-[#D7E2EA]";

  const sectionClickable = (sec: SectionId | "personal") =>
    interactive && onSelectSection
      ? {
          onClick: () => onSelectSection(sec),
          title: `Click to edit ${sec}`,
          className:
            "cursor-pointer rounded-md transition-colors hover:bg-[#BBCCD7]/10",
        }
      : {};

  const renderHeading = (title: string) => {
    const label =
      template === "software-engineer" ? `// ${title}` : title;
    const style = customization.headingStyle;

    if (style === "pill") {
      return (
        <h2
          className="mb-2 inline-block rounded px-2.5 py-0.5 font-bold uppercase tracking-wider"
          style={{
            fontSize: size.h2,
            backgroundColor: isDark ? "#171717" : "#EEF2F5",
            color: headingColor,
          }}
        >
          {label}
        </h2>
      );
    }
    if (style === "minimal") {
      return (
        <h2
          className="mb-2 font-semibold tracking-wide"
          style={{ fontSize: size.h2, color: headingColor }}
        >
          {label}
        </h2>
      );
    }
    if (style === "underline") {
      return (
        <h2
          className={`mb-2 border-b pb-1 font-bold tracking-wider ${borderCol}`}
          style={{ fontSize: size.h2, color: headingColor }}
        >
          {label}
        </h2>
      );
    }
    return (
      <h2
        className={`mb-2 border-b pb-1 font-bold uppercase tracking-[0.14em] ${borderCol}`}
        style={{ fontSize: size.h2, color: headingColor }}
      >
        {label}
      </h2>
    );
  };

  // Ordered sections (Student/Fresher prioritizes education/projects/skills)
  const orderedSections: SectionId[] =
    template === "student-fresher"
      ? [
          "summary",
          "education",
          "projects",
          "skills",
          "experience",
          "certifications",
          "achievements",
        ]
      : template === "academic"
        ? [
            "summary",
            "education",
            "experience",
            "projects",
            "achievements",
            "certifications",
            "skills",
          ]
        : sectionOrder;

  const visibleSections = orderedSections.filter(
    (s) => !hiddenSections.includes(s)
  );

  const renderSectionContent = (sec: SectionId) => {
    switch (sec) {
      case "summary":
        if (!summary.trim()) return null;
        return (
          <section key={sec} {...sectionClickable("summary")}>
            {renderHeading("Summary")}
            <p className={secondaryText}>{summary}</p>
          </section>
        );

      case "experience":
        if (experience.length === 0) return null;
        return (
          <section key={sec} {...sectionClickable("experience")}>
            {renderHeading("Experience")}
            <div className="space-y-3.5">
              {experience.map((exp) => {
                const bullets = exp.highlights
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean);
                return (
                  <div
                    key={exp.id}
                    className={
                      template === "corporate" || template === "software-engineer"
                        ? "border-l-2 pl-3"
                        : ""
                    }
                    style={
                      template === "corporate" || template === "software-engineer"
                        ? { borderColor: effectiveAccent }
                        : undefined
                    }
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className={`min-w-0 break-words font-bold leading-snug ${primaryText}`}>
                        {exp.role || "Role"}
                        {exp.company && (
                          <span className={`font-medium ${secondaryText}`}>
                            {" "}
                            — {exp.company}
                          </span>
                        )}
                      </h3>
                      <span className={`shrink-0 text-[8.5pt] leading-snug ${mutedText}`}>
                        {[
                          exp.startDate,
                          exp.current ? "Present" : exp.endDate,
                        ]
                          .filter(Boolean)
                          .join(" – ")}
                      </span>
                    </div>
                    {exp.location && (
                      <p className={`text-[8.5pt] ${mutedText}`}>{exp.location}</p>
                    )}
                    {bullets.length > 0 && (
                      <ul
                        className={`mt-1 list-disc space-y-0.5 pl-4 text-[9.3pt] ${secondaryText}`}
                      >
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
        );

      case "projects":
        if (projects.length === 0) return null;
        return (
          <section key={sec} {...sectionClickable("projects")}>
            {renderHeading("Projects")}
            <div
              className={
                template === "creative-designer" || template === "software-engineer"
                  ? "grid grid-cols-2 gap-3"
                  : "space-y-3"
              }
            >
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className={
                    template === "creative-designer" ||
                    template === "software-engineer"
                      ? `rounded border p-2.5 ${borderCol}`
                      : ""
                  }
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <h3 className={`min-w-0 break-words font-bold leading-snug ${primaryText}`}>
                      {proj.name || "Project"}
                    </h3>
                    {proj.link && (
                      <span className={`min-w-0 break-all text-[8pt] ${mutedText}`}>
                        {proj.link}
                      </span>
                    )}
                  </div>
                  {proj.techStack && (
                    <p
                      className="text-[8.5pt] font-semibold"
                      style={{ color: headingColor }}
                    >
                      {proj.techStack}
                    </p>
                  )}
                  {proj.description && (
                    <p className={`mt-0.5 text-[9.2pt] ${secondaryText}`}>
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case "education":
        if (education.length === 0) return null;
        return (
          <section key={sec} {...sectionClickable("education")}>
            {renderHeading("Education")}
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id} className="min-w-0 break-words">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <h3 className={`min-w-0 break-words font-bold leading-snug ${primaryText}`}>
                      {edu.degree || "Degree"}
                    </h3>
                    <span className={`shrink-0 text-[8.5pt] ${mutedText}`}>
                      {[edu.startDate, edu.endDate].filter(Boolean).join(" – ")}
                    </span>
                  </div>
                  <p className={`text-[9.2pt] ${secondaryText}`}>
                    {[edu.school, edu.location, edu.gpa ? `GPA: ${edu.gpa}` : ""]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                  {edu.details && (
                    <p className={`mt-0.5 text-[8.8pt] ${mutedText}`}>
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case "skills":
        if (skills.length === 0) return null;
        return (
          <section key={sec} {...sectionClickable("skills")}>
            {renderHeading("Skills")}
            <div className="space-y-2">
              {skills.map((group) => {
                const tags = group.items
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean);
                return (
                  <div key={group.id}>
                    {group.category && (
                      <span className={`text-[9pt] font-bold ${primaryText}`}>
                        {group.category}:{" "}
                      </span>
                    )}
                    {template === "software-engineer" ||
                    template === "modern-professional" ||
                    template === "two-column" ? (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {tags.map((t, i) => (
                          <span
                            key={i}
                            className={`rounded px-2 py-0.5 text-[8pt] font-medium ${
                              isDark
                                ? "bg-[#171717] text-[#D7E2EA] ring-1 ring-[#646973]/40"
                                : "bg-[#EEF2F5] text-[#171717]"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className={`text-[9.2pt] ${secondaryText}`}>
                        {tags.join(", ")}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );

      case "certifications":
        if (certifications.length === 0) return null;
        return (
          <section key={sec} {...sectionClickable("certifications")}>
            {renderHeading("Certifications")}
            <div className="space-y-1.5">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-baseline justify-between gap-2 text-[9.2pt]"
                >
                  <div>
                    <strong className={primaryText}>{cert.name}</strong>
                    {cert.issuer && (
                      <span className={secondaryText}> — {cert.issuer}</span>
                    )}
                  </div>
                  <span className={`shrink-0 text-[8.5pt] ${mutedText}`}>
                    {[cert.year, cert.credentialId].filter(Boolean).join(" • ")}
                  </span>
                </div>
              ))}
            </div>
          </section>
        );

      case "achievements":
        if (achievements.length === 0) return null;
        return (
          <section key={sec} {...sectionClickable("achievements")}>
            {renderHeading("Achievements")}
            <div className="space-y-2">
              {achievements.map((ach) => (
                <div key={ach.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className={`text-[9.4pt] ${primaryText}`}>
                      {ach.title}
                    </strong>
                    {ach.year && (
                      <span className={`text-[8.5pt] ${mutedText}`}>
                        {ach.year}
                      </span>
                    )}
                  </div>
                  {ach.description && (
                    <p className={`text-[9pt] ${secondaryText}`}>
                      {ach.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
    }
  };

  // Two-column split templates
  const isSplit =
    template === "two-column" ||
    (template === "modern-professional" && customization.layout !== "single") ||
    customization.layout === "split";

  const sidebarSections: SectionId[] = ["skills", "education", "certifications"];
  const mainSections = visibleSections.filter(
    (s) => !sidebarSections.includes(s)
  );
  const sideSections = visibleSections.filter((s) =>
    sidebarSections.includes(s)
  );

  return (
    <div
      className={`paper-texture min-h-full leading-[1.52] break-words ${
        isDark ? "bg-[#0C0C0C] text-[#D7E2EA]" : "bg-white text-[#0C0C0C]"
      }`}
      style={{ fontFamily: baseFont, fontSize: size.base }}
    >
      {/* Top architectural bar for Modern Professional / Corporate */}
      {(template === "modern-professional" || template === "corporate") && (
        <div
          className="h-2.5 w-full"
          style={{ backgroundColor: effectiveAccent }}
        />
      )}

      {/* Creative Designer dark hero header */}
      {template === "creative-designer" ? (
        <header
          {...sectionClickable("personal")}
          className="bg-[#171717] px-9 py-7 text-[#D7E2EA]"
        >
          <h1
            className="font-bold tracking-tight text-white"
            style={{ fontSize: size.h1 }}
          >
            {personal.fullName || "Your Name"}
          </h1>
          {personal.jobTitle && (
            <p className="mt-1 text-[11.5pt] font-medium text-[#BBCCD7]">
              {personal.jobTitle}
            </p>
          )}
          {contacts.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[8.5pt] text-[#BBCCD7]/80">
              {contacts.join("  •  ")}
            </p>
          )}
        </header>
      ) : (
        <header
          {...sectionClickable("personal")}
          className={`${size.pad} pb-4 ${
            template === "executive" || template === "elegant"
              ? "text-center"
              : "text-left"
          } border-b ${borderCol}`}
          style={
            template === "executive"
              ? { borderBottomWidth: "2px", borderColor: effectiveAccent }
              : undefined
          }
        >
          <h1
            className={`font-bold tracking-tight leading-tight ${primaryText}`}
            style={{
              fontSize: size.h1,
              fontFamily:
                template === "executive" || template === "elegant"
                  ? "var(--font-resume-serif)"
                  : undefined,
            }}
          >
            {personal.fullName || "Your Name"}
          </h1>
          {personal.jobTitle && (
            <p
              className="mt-1 text-[11pt] font-semibold"
              style={{ color: headingColor }}
            >
              {personal.jobTitle}
            </p>
          )}
          {contacts.length > 0 && (
            <p
              className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[8.5pt] ${mutedText} ${
                template === "executive" || template === "elegant"
                  ? "justify-center"
                  : ""
              }`}
            >
              {contacts.join("  •  ")}
            </p>
          )}
        </header>
      )}

      {/* Body */}
      <div className={size.pad}>
        {isSplit && sideSections.length > 0 ? (
          <div className="grid grid-cols-12 gap-8">
            <div
              className={`min-w-0 ${
                template === "two-column"
                  ? `col-span-4 rounded-lg p-4 ${
                      isDark ? "bg-[#171717]" : "bg-[#F4F6F8]"
                    }`
                  : "col-span-4"
              } space-y-5`}
            >
              {sideSections.map((s) => renderSectionContent(s))}
            </div>
            <div className="col-span-8 min-w-0 space-y-5">
              {mainSections.map((s) => renderSectionContent(s))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {visibleSections.map((s) => renderSectionContent(s))}
          </div>
        )}
      </div>
    </div>
  );
}
