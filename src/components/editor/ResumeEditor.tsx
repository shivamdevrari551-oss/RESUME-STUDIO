"use client";

import { useState } from "react";
import {
  Briefcase,
  Code,
  GraduationCap,
  NotePencil,
  User,
  Wrench,
} from "@phosphor-icons/react";
import { ResumeData } from "@/types/resume";
import { EducationForm } from "./EducationForm";
import { ExperienceForm } from "./ExperienceForm";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { ProjectsForm } from "./ProjectsForm";
import { SkillsForm } from "./SkillsForm";
import { SummaryForm } from "./SummaryForm";

type SectionKey =
  | "personal"
  | "summary"
  | "experience"
  | "education"
  | "projects"
  | "skills";

const SECTIONS: {
  key: SectionKey;
  label: string;
  icon: typeof User;
}[] = [
  { key: "personal", label: "Personal", icon: User },
  { key: "summary", label: "Summary", icon: NotePencil },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "projects", label: "Projects", icon: Code },
  { key: "skills", label: "Skills", icon: Wrench },
];

interface ResumeEditorProps {
  resume: ResumeData;
  onChange: (updater: (prev: ResumeData) => ResumeData) => void;
}

export function ResumeEditor({ resume, onChange }: ResumeEditorProps) {
  const [activeSection, setActiveSection] = useState<SectionKey>("personal");

  return (
    <div className="card-3d rounded-2xl p-4 sm:p-6">
      {/* Section Tabs */}
      <nav
        aria-label="Resume sections"
        className="mb-6 flex flex-wrap gap-2 border-b border-[#BBCCD7]/12 pb-4"
      >
        {SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const active = activeSection === sec.key;
          return (
            <button
              key={sec.key}
              type="button"
              onClick={() => setActiveSection(sec.key)}
              aria-current={active ? "page" : undefined}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] sm:text-sm ${
                active
                  ? "bg-gradient-to-r from-[#7621B0] via-[#B600A8] to-[#BE4C00] text-white shadow-[0_0_20px_rgba(182,0,168,0.38)]"
                  : "border border-[#BBCCD7]/15 bg-[#0C0C0C]/75 text-[#D7E2EA] hover:border-[#B600A8]/45 hover:bg-[#18011F]/60 hover:text-white"
              }`}
            >
              <Icon
                size={16}
                weight={active ? "fill" : "duotone"}
                aria-hidden="true"
              />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Active Form */}
      <div>
        {activeSection === "personal" && (
          <PersonalInfoForm
            data={resume.personal}
            onChange={(personal) => onChange((prev) => ({ ...prev, personal }))}
          />
        )}
        {activeSection === "summary" && (
          <SummaryForm
            value={resume.summary}
            onChange={(summary) => onChange((prev) => ({ ...prev, summary }))}
          />
        )}
        {activeSection === "experience" && (
          <ExperienceForm
            items={resume.experience}
            onChange={(experience) =>
              onChange((prev) => ({ ...prev, experience }))
            }
          />
        )}
        {activeSection === "education" && (
          <EducationForm
            items={resume.education}
            onChange={(education) =>
              onChange((prev) => ({ ...prev, education }))
            }
          />
        )}
        {activeSection === "projects" && (
          <ProjectsForm
            items={resume.projects}
            onChange={(projects) => onChange((prev) => ({ ...prev, projects }))}
          />
        )}
        {activeSection === "skills" && (
          <SkillsForm
            items={resume.skills}
            onChange={(skills) => onChange((prev) => ({ ...prev, skills }))}
          />
        )}
      </div>
    </div>
  );
}
