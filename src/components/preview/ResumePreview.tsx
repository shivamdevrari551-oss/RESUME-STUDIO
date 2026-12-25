"use client";

import { ResumeData, TEMPLATE_OPTIONS, TemplateId } from "@/types/resume";
import { ResumeSheet } from "./ResumeSheet";

interface ResumePreviewProps {
  resume: ResumeData;
  onTemplateChange: (template: TemplateId) => void;
}

export function ResumePreview({
  resume,
  onTemplateChange,
}: ResumePreviewProps) {
  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap gap-2">
        {TEMPLATE_OPTIONS.map((tpl) => {
          const selected = resume.template === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onTemplateChange(tpl.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selected
                  ? "btn-steel-primary"
                  : "border border-[#646973]/40 bg-[#171717] text-[#D7E2EA]"
              }`}
            >
              {tpl.name}
            </button>
          );
        })}
      </div>

      <div className="print-only-wrapper rounded-2xl border border-[#BBCCD7]/15 bg-[#0C0C0C] p-4">
        <div id="resume-print-area" className="sheet-3d mx-auto bg-white">
          <ResumeSheet resume={resume} />
        </div>
      </div>
    </div>
  );
}
