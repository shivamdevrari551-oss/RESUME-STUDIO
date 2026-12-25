"use client";

import { ArrowDown, ArrowUp, Check, Eye, EyeSlash } from "@phosphor-icons/react";
import {
  ACCENT_SWATCHES,
  FontFamilyOption,
  FontSizeOption,
  HeadingStyleOption,
  LayoutOption,
  PageSizeOption,
  ResumeCustomization,
  ResumeData,
  SectionId,
  TEMPLATE_OPTIONS,
  TemplateId,
  WritingStyleOption,
} from "@/types/resume";

interface DesignControlsPanelProps {
  resume: ResumeData;
  onUpdateCustomization: (patch: Partial<ResumeCustomization>) => void;
  onSelectTemplate: (tpl: TemplateId) => void;
  onUpdateSectionOrder: (order: SectionId[]) => void;
  onToggleSectionVisibility: (sec: SectionId) => void;
}

const SECTION_LABELS: Record<SectionId, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  skills: "Skills",
  certifications: "Certifications",
  achievements: "Achievements",
};

export function DesignControlsPanel({
  resume,
  onUpdateCustomization,
  onSelectTemplate,
  onUpdateSectionOrder,
  onToggleSectionVisibility,
}: DesignControlsPanelProps) {
  const c = resume.customization;

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= resume.sectionOrder.length) return;
    const next = [...resume.sectionOrder];
    [next[idx], next[target]] = [next[target], next[idx]];
    onUpdateSectionOrder(next);
  };

  return (
    <div className="space-y-6">
      {/* Template Selector */}
      <div>
        <label
          htmlFor="wb-template-select"
          className="mb-1.5 block text-xs font-semibold tracking-wide text-[#D7E2EA]"
        >
          Active Template (12 Designs)
        </label>
        <select
          id="wb-template-select"
          value={resume.template}
          onChange={(e) => onSelectTemplate(e.target.value as TemplateId)}
          className="w-full rounded-xl border border-[#646973]/45 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] focus:border-[#BBCCD7] focus:outline-none"
        >
          {TEMPLATE_OPTIONS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} — {t.category}
            </option>
          ))}
        </select>
      </div>

      {/* Monochromatic Color Swatches */}
      <div>
        <span className="block text-xs font-semibold tracking-wide text-[#D7E2EA]">
          Monochromatic Accent Ink
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {ACCENT_SWATCHES.map((sw) => {
            const active =
              c.accentColor.toLowerCase() === sw.hex.toLowerCase();
            return (
              <button
                key={sw.hex}
                type="button"
                onClick={() => onUpdateCustomization({ accentColor: sw.hex })}
                title={sw.name}
                aria-label={`Set accent to ${sw.name}`}
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                  active
                    ? "scale-110 border-[#D7E2EA] ring-2 ring-[#BBCCD7]/50"
                    : "border-[#646973]/50 hover:scale-105"
                }`}
                style={{ backgroundColor: sw.hex }}
              >
                {active && (
                  <Check
                    size={13}
                    weight="bold"
                    className={
                      sw.hex === "#D7E2EA" || sw.hex === "#BBCCD7"
                        ? "text-[#0C0C0C]"
                        : "text-[#D7E2EA]"
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Typography & Layout */}
      <div className="grid gap-3 sm:grid-cols-2">
        <ControlSelect
          label="Font Family"
          value={c.fontFamily}
          options={[
            { value: "sans", label: "Inter Sans" },
            { value: "serif", label: "Playfair Serif" },
            { value: "display", label: "Space Grotesk" },
            { value: "mono", label: "JetBrains Mono" },
          ]}
          onChange={(v) =>
            onUpdateCustomization({ fontFamily: v as FontFamilyOption })
          }
        />
        <ControlSelect
          label="Font Size"
          value={c.fontSize}
          options={[
            { value: "compact", label: "Compact" },
            { value: "standard", label: "Standard" },
            { value: "comfortable", label: "Comfortable" },
          ]}
          onChange={(v) =>
            onUpdateCustomization({ fontSize: v as FontSizeOption })
          }
        />
        <ControlSelect
          label="Heading Style"
          value={c.headingStyle}
          options={[
            { value: "uppercase", label: "Uppercase Rule" },
            { value: "underline", label: "Underline" },
            { value: "pill", label: "Steel Pill" },
            { value: "minimal", label: "Minimal" },
          ]}
          onChange={(v) =>
            onUpdateCustomization({ headingStyle: v as HeadingStyleOption })
          }
        />
        <ControlSelect
          label="Writing Style"
          value={c.writingStyle}
          options={[
            { value: "impact", label: "Impact" },
            { value: "concise", label: "Concise" },
            { value: "executive", label: "Executive" },
          ]}
          onChange={(v) =>
            onUpdateCustomization({ writingStyle: v as WritingStyleOption })
          }
        />
        <ControlSelect
          label="Page Size"
          value={c.pageSize}
          options={[
            { value: "A4", label: "A4" },
            { value: "Letter", label: "US Letter" },
          ]}
          onChange={(v) =>
            onUpdateCustomization({ pageSize: v as PageSizeOption })
          }
        />
        <ControlSelect
          label="Layout"
          value={c.layout}
          options={[
            { value: "split", label: "Dual Column" },
            { value: "single", label: "Single Column" },
            { value: "compact", label: "Compact" },
          ]}
          onChange={(v) =>
            onUpdateCustomization({ layout: v as LayoutOption })
          }
        />
      </div>

      {/* Section Order & Visibility */}
      <div>
        <span className="mb-2 block text-xs font-semibold tracking-wide text-[#D7E2EA]">
          Section Order & Visibility
        </span>
        <div className="space-y-1.5">
          {resume.sectionOrder.map((sec, idx) => {
            const hidden = resume.hiddenSections.includes(sec);
            return (
              <div
                key={sec}
                className="flex items-center justify-between rounded-xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/80 px-3 py-2 text-xs"
              >
                <span
                  className={
                    hidden ? "text-[#646973] line-through" : "text-[#D7E2EA]"
                  }
                >
                  {SECTION_LABELS[sec]}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    disabled={idx === 0}
                    aria-label={`Move ${sec} up`}
                    className="rounded p-1 text-[#BBCCD7] hover:bg-[#171717] disabled:opacity-30"
                  >
                    <ArrowUp size={13} weight="bold" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === resume.sectionOrder.length - 1}
                    aria-label={`Move ${sec} down`}
                    className="rounded p-1 text-[#BBCCD7] hover:bg-[#171717] disabled:opacity-30"
                  >
                    <ArrowDown size={13} weight="bold" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleSectionVisibility(sec)}
                    aria-label={hidden ? `Show ${sec}` : `Hide ${sec}`}
                    className="rounded p-1 text-[#BBCCD7] hover:bg-[#171717]"
                  >
                    {hidden ? <EyeSlash size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ControlSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-semibold text-[#BBCCD7]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#646973]/40 bg-[#0C0C0C] px-3 py-2 text-xs text-[#D7E2EA] focus:border-[#BBCCD7] focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
