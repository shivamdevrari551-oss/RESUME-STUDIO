"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowCounterClockwise,
  Brain,
  Briefcase,
  Certificate,
  Code,
  FilePdf,
  GraduationCap,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  NotePencil,
  Sliders,
  Trash,
  Trophy,
  User,
  Wrench,
} from "@phosphor-icons/react";
import {
  ResumeCustomization,
  ResumeData,
  SectionId,
  TEMPLATE_OPTIONS,
  TemplateId,
} from "@/types/resume";
import { AchievementsForm } from "../editor/AchievementsForm";
import { AiAssistantPanel } from "../editor/AiAssistantPanel";
import { CertificationsForm } from "../editor/CertificationsForm";
import { DesignControlsPanel } from "../editor/DesignControlsPanel";
import { EducationForm } from "../editor/EducationForm";
import { ExperienceForm } from "../editor/ExperienceForm";
import { PersonalInfoForm } from "../editor/PersonalInfoForm";
import { ProjectsForm } from "../editor/ProjectsForm";
import { SkillsForm } from "../editor/SkillsForm";
import { SummaryForm } from "../editor/SummaryForm";
import { ResumeSheet } from "../preview/ResumeSheet";
import { FloatingAiChat } from "./FloatingAiChat";

export type WorkbenchTool =
  | "personal"
  | "summary"
  | "experience"
  | "education"
  | "projects"
  | "skills"
  | "certifications"
  | "achievements"
  | "ai"
  | "design";

const TOOLS: {
  id: WorkbenchTool;
  label: string;
  icon: typeof User;
}[] = [
  { id: "personal", label: "Personal", icon: User },
  { id: "summary", label: "Summary", icon: NotePencil },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: Code },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "certifications", label: "Certifications", icon: Certificate },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "ai", label: "AI Assistant", icon: Brain },
  { id: "design", label: "Color & Type", icon: Sliders },
];

interface WorkbenchViewProps {
  resume: ResumeData;
  initialTool?: WorkbenchTool;
  dropSequence: number;
  onChange: (updater: (prev: ResumeData) => ResumeData) => void;
  onResetSample: () => void;
  onClearAll: () => void;
  onDownloadPdf: () => void;
}

export function WorkbenchView({
  resume,
  initialTool = "personal",
  dropSequence,
  onChange,
  onResetSample,
  onClearAll,
  onDownloadPdf,
}: WorkbenchViewProps) {
  const [activeTool, setActiveTool] = useState<WorkbenchTool>(initialTool);
  const [zoom, setZoom] = useState<number>(0.92);
  const [localDropKey, setLocalDropKey] = useState(0);
  const [tableDropOver, setTableDropOver] = useState(false);
  const tableRef = useRef<HTMLDivElement>(null);

  const pageWidth = resume.customization.pageSize === "Letter" ? "215.9mm" : "210mm";
  const pageMinHeight =
    resume.customization.pageSize === "Letter" ? "279.4mm" : "297mm";

  const handleTemplateDrop = (tplId: TemplateId) => {
    onChange((prev) => ({ ...prev, template: tplId }));
    setLocalDropKey((k) => k + 1);
  };

  const updateCustomization = (patch: Partial<ResumeCustomization>) => {
    onChange((prev) => ({
      ...prev,
      customization: { ...prev.customization, ...patch },
      accentColor: patch.accentColor ?? prev.customization.accentColor,
    }));
  };

  const toggleSectionVisibility = (sec: SectionId) => {
    onChange((prev) => {
      const exists = prev.hiddenSections.includes(sec);
      return {
        ...prev,
        hiddenSections: exists
          ? prev.hiddenSections.filter((s) => s !== sec)
          : [...prev.hiddenSections, sec],
      };
    });
  };

  const paperDropKey = `${resume.template}-${dropSequence}-${localDropKey}`;

  return (
    <div className="workbench-table min-h-[calc(100vh-64px)]">
      {/* Top Draggable Template Strip */}
      <div className="no-print border-b border-[#BBCCD7]/12 bg-[#0C0C0C]/80 px-4 py-2.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1640px] items-center gap-3 overflow-x-auto no-scrollbar">
          <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#646973]">
            Drag Template to Table:
          </span>
          {TEMPLATE_OPTIONS.map((tpl) => {
            const active = resume.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/template-id", tpl.id);
                  e.dataTransfer.effectAllowed = "copyMove";
                }}
                onClick={() => handleTemplateDrop(tpl.id)}
                className={`shrink-0 cursor-grab rounded-lg px-3 py-1.5 text-xs font-semibold transition active:cursor-grabbing ${
                  active
                    ? "btn-steel-primary"
                    : "border border-[#646973]/40 bg-[#171717] text-[#D7E2EA] hover:border-[#BBCCD7]/60"
                }`}
              >
                {tpl.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workbench Grid */}
      <div className="mx-auto grid max-w-[1800px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* LEFT: Workbench Toolbar + Precision Editor Drawer */}
        <aside className="no-print space-y-4 lg:col-span-5 xl:col-span-4">
          {/* Toolbar Icons */}
          <div className="glass-steel rounded-2xl p-3">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                const active = activeTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setActiveTool(tool.id)}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-[11px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] ${
                      active
                        ? "btn-steel-primary"
                        : "border border-transparent bg-[#0C0C0C]/70 text-[#BBCCD7] hover:border-[#646973]/50 hover:text-[#D7E2EA]"
                    }`}
                  >
                    <Icon size={17} weight={active ? "fill" : "duotone"} />
                    <span className="truncate max-w-full">{tool.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tool Panel */}
          <div className="glass-steel rounded-2xl p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#BBCCD7]/12 pb-3">
              <h2 className="heading-silver-ice font-heading text-base font-bold uppercase tracking-wider">
                {TOOLS.find((t) => t.id === activeTool)?.label}
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onResetSample}
                  title="Load sample resume"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#646973]/40 bg-[#0C0C0C] px-2.5 py-1 text-xs font-medium text-[#BBCCD7] hover:border-[#BBCCD7]/60"
                >
                  <ArrowCounterClockwise size={13} weight="bold" />
                  <span>Sample</span>
                </button>
                <button
                  type="button"
                  onClick={onClearAll}
                  title="Clear all fields"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#646973]/40 bg-[#0C0C0C] px-2.5 py-1 text-xs font-medium text-[#BBCCD7] hover:border-[#BBCCD7]/60"
                >
                  <Trash size={13} weight="bold" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {activeTool === "personal" && (
              <PersonalInfoForm
                data={resume.personal}
                onChange={(personal) =>
                  onChange((prev) => ({ ...prev, personal }))
                }
              />
            )}
            {activeTool === "summary" && (
              <SummaryForm
                value={resume.summary}
                onChange={(summary) =>
                  onChange((prev) => ({ ...prev, summary }))
                }
              />
            )}
            {activeTool === "experience" && (
              <ExperienceForm
                items={resume.experience}
                onChange={(experience) =>
                  onChange((prev) => ({ ...prev, experience }))
                }
              />
            )}
            {activeTool === "education" && (
              <EducationForm
                items={resume.education}
                onChange={(education) =>
                  onChange((prev) => ({ ...prev, education }))
                }
              />
            )}
            {activeTool === "projects" && (
              <ProjectsForm
                items={resume.projects}
                onChange={(projects) =>
                  onChange((prev) => ({ ...prev, projects }))
                }
              />
            )}
            {activeTool === "skills" && (
              <SkillsForm
                items={resume.skills}
                onChange={(skills) => onChange((prev) => ({ ...prev, skills }))}
              />
            )}
            {activeTool === "certifications" && (
              <CertificationsForm
                items={resume.certifications}
                onChange={(certifications) =>
                  onChange((prev) => ({ ...prev, certifications }))
                }
              />
            )}
            {activeTool === "achievements" && (
              <AchievementsForm
                items={resume.achievements}
                onChange={(achievements) =>
                  onChange((prev) => ({ ...prev, achievements }))
                }
              />
            )}
            {activeTool === "ai" && (
              <AiAssistantPanel
                resume={resume}
                onApplySummary={(summary) =>
                  onChange((prev) => ({ ...prev, summary }))
                }
                onApplyProjectDescription={(desc) =>
                  onChange((prev) => {
                    if (prev.projects.length === 0) {
                      return {
                        ...prev,
                        projects: [
                          {
                            id: `proj-${Date.now()}`,
                            name: "Featured Project",
                            role: "Developer",
                            link: "",
                            techStack: "",
                            description: desc,
                          },
                        ],
                      };
                    }
                    const updated = [...prev.projects];
                    updated[0] = { ...updated[0], description: desc };
                    return { ...prev, projects: updated };
                  })
                }
                onApplySkills={(itemsText) =>
                  onChange((prev) => {
                    if (prev.skills.length === 0) {
                      return {
                        ...prev,
                        skills: [
                          {
                            id: `skill-${Date.now()}`,
                            category: "Core Skills",
                            items: itemsText,
                          },
                        ],
                      };
                    }
                    const updated = [...prev.skills];
                    updated[0] = { ...updated[0], items: itemsText };
                    return { ...prev, skills: updated };
                  })
                }
              />
            )}
            {activeTool === "design" && (
              <DesignControlsPanel
                resume={resume}
                onUpdateCustomization={updateCustomization}
                onSelectTemplate={handleTemplateDrop}
                onUpdateSectionOrder={(sectionOrder) =>
                  onChange((prev) => ({ ...prev, sectionOrder }))
                }
                onToggleSectionVisibility={toggleSectionVisibility}
              />
            )}
          </div>
        </aside>

        {/* RIGHT: Physical 3D Designer's Worktable */}
        <section
          ref={tableRef}
          aria-label="3D Designer Worktable"
          onDragOver={(e) => {
            e.preventDefault();
            setTableDropOver(true);
          }}
          onDragLeave={() => setTableDropOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setTableDropOver(false);
            const tplId = e.dataTransfer.getData("text/template-id") as TemplateId;
            if (tplId) handleTemplateDrop(tplId);
          }}
          className={`print-only-wrapper relative overflow-hidden rounded-3xl border p-4 transition sm:p-6 lg:col-span-7 xl:col-span-8 ${
            tableDropOver
              ? "border-[#D7E2EA] shadow-[0_0_50px_rgba(187,204,215,0.22)]"
              : "border-[#BBCCD7]/20"
          } bg-[#0C0C0C]/70`}
        >
          {/* Table Top Controls */}
          <div className="no-print relative z-20 mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#BBCCD7]">
              <span className="h-2 w-2 rounded-full bg-[#BBCCD7]" />
              <span>
                WORKBENCH // {resume.customization.pageSize} •{" "}
                {resume.template.toUpperCase()}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 rounded-xl border border-[#646973]/40 bg-[#171717] p-1">
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.max(0.6, +(z - 0.08).toFixed(2)))
                  }
                  aria-label="Zoom out"
                  className="rounded-lg p-1 text-[#D7E2EA] hover:bg-[#0C0C0C]"
                >
                  <MagnifyingGlassMinus size={14} weight="bold" />
                </button>
                <span className="min-w-[3rem] text-center font-mono text-xs text-[#BBCCD7]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoom((z) => Math.min(1.25, +(z + 0.08).toFixed(2)))
                  }
                  aria-label="Zoom in"
                  className="rounded-lg p-1 text-[#D7E2EA] hover:bg-[#0C0C0C]"
                >
                  <MagnifyingGlassPlus size={14} weight="bold" />
                </button>
              </div>

              <button
                type="button"
                onClick={onDownloadPdf}
                className="btn-steel-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
              >
                <FilePdf size={15} weight="bold" />
                <span>Export PDF</span>
              </button>
            </div>
          </div>

          {/* Draggable Physical Desk Objects (Desktop, positioned outside paper) */}
          <div className="no-print pointer-events-none hidden 2xl:block">
            {/* Brushed Steel Ruler */}
            <motion.div
              drag
              dragConstraints={tableRef}
              whileDrag={{ scale: 1.03, cursor: "grabbing" }}
              title="Drag steel ruler"
              className="pointer-events-auto absolute left-3 top-24 z-10 flex h-7 w-32 cursor-grab items-end justify-between rounded border border-[#BBCCD7]/35 bg-gradient-to-b from-[#646973]/60 to-[#171717] px-2 pb-1 shadow-xl backdrop-blur-md"
            >
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-[1px] bg-[#D7E2EA]/75 ${
                    i % 3 === 0 ? "h-2.5" : "h-1.5"
                  }`}
                />
              ))}
            </motion.div>

            {/* Metallic Stylus Pen */}
            <motion.div
              drag
              dragConstraints={tableRef}
              whileDrag={{ scale: 1.04, cursor: "grabbing" }}
              title="Drag metallic pen"
              className="pointer-events-auto absolute right-4 top-24 z-10 flex h-3 w-28 -rotate-12 cursor-grab items-center rounded-full border border-[#BBCCD7]/40 bg-gradient-to-r from-[#171717] via-[#BBCCD7] to-[#646973] shadow-xl"
            >
              <div className="ml-2 h-1.5 w-5 rounded-full bg-[#0C0C0C]" />
            </motion.div>

            {/* Steel Binder Clip */}
            <motion.div
              drag
              dragConstraints={tableRef}
              whileDrag={{ scale: 1.08, cursor: "grabbing" }}
              title="Drag steel clip"
              className="pointer-events-auto absolute bottom-6 left-4 z-10 flex h-8 w-8 cursor-grab items-center justify-center rounded-lg border border-[#BBCCD7]/45 bg-[#171717] shadow-xl"
            >
              <div className="h-3.5 w-4 rounded-sm border-2 border-[#BBCCD7]" />
            </motion.div>
          </div>

          {/* Physical A4/Letter Paper on the Table */}
          <div className="relative z-20 overflow-x-auto pb-6 pt-2">
            <div
              className="print-scale-reset relative mx-auto block"
              style={{
                width: `calc(${pageWidth} * ${zoom})`,
                minHeight: `calc(${pageMinHeight} * ${zoom})`,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={paperDropKey}
                  initial={{ y: -36, opacity: 0, scale: 0.96 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  id="resume-print-area"
                  className="sheet-3d origin-top-left"
                  style={{
                    width: pageWidth,
                    minHeight: pageMinHeight,
                    transform: `scale(${zoom})`,
                    transformOrigin: "top left",
                  }}
                >
                  <ResumeSheet
                    resume={resume}
                    interactive
                    onSelectSection={(sec) => setActiveTool(sec)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>

      <FloatingAiChat resume={resume} onChange={onChange} />
    </div>
  );
}
