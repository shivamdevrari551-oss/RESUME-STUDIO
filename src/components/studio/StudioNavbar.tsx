"use client";

import {
  CheckCircle,
  CloudArrowUp,
  Compass,
  Cube,
  FilePdf,
} from "@phosphor-icons/react";
import { SaveStatus } from "@/hooks/useResumeStorage";
import { StudioLogo } from "./StudioLogo";

export type StudioMode = "showroom" | "workbench";

interface StudioNavbarProps {
  mode: StudioMode;
  onModeChange: (mode: StudioMode) => void;
  saveStatus: SaveStatus;
  lastSavedAt: string | null;
  onDownloadPdf: () => void;
  onDropTemplateToWorkbench?: (templateId: string) => void;
}

export function StudioNavbar({
  mode,
  onModeChange,
  saveStatus,
  lastSavedAt,
  onDownloadPdf,
  onDropTemplateToWorkbench,
}: StudioNavbarProps) {
  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#BBCCD7]/15 bg-[#0C0C0C]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1640px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onModeChange("showroom")}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] rounded-lg"
        >
          <StudioLogo />
        </button>

        {/* Showroom / 3D Workbench Mode Switcher (also acts as a drop target!) */}
        <div
          role="tablist"
          aria-label="Workspace mode"
          className="flex items-center gap-1 rounded-2xl border border-[#BBCCD7]/18 bg-[#171717]/90 p-1 shadow-[inset_0_1px_0_rgba(215,226,234,0.1)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "showroom"}
            onClick={() => onModeChange("showroom")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] sm:text-sm ${
              mode === "showroom"
                ? "btn-steel-primary"
                : "text-[#BBCCD7] hover:bg-[#0C0C0C]/60 hover:text-[#D7E2EA]"
            }`}
          >
            <Compass size={16} weight="duotone" aria-hidden="true" />
            <span>Showroom</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === "workbench"}
            onClick={() => onModeChange("workbench")}
            onDragOver={(e) => {
              e.preventDefault();
            }}
            onDrop={(e) => {
              e.preventDefault();
              const tplId = e.dataTransfer.getData("text/template-id");
              if (tplId && onDropTemplateToWorkbench) {
                onDropTemplateToWorkbench(tplId);
              } else {
                onModeChange("workbench");
              }
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] sm:text-sm ${
              mode === "workbench"
                ? "btn-steel-primary"
                : "text-[#BBCCD7] hover:bg-[#0C0C0C]/60 hover:text-[#D7E2EA]"
            }`}
          >
            <Cube size={16} weight="duotone" aria-hidden="true" />
            <span>3D Workbench</span>
          </button>
        </div>

        {/* Right Status + PDF Export */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            aria-live="polite"
            className="hidden items-center gap-1.5 rounded-full border border-[#BBCCD7]/15 bg-[#171717] px-3 py-1.5 text-xs font-medium text-[#BBCCD7] md:inline-flex"
          >
            {saveStatus === "saving" ? (
              <>
                <CloudArrowUp size={14} weight="duotone" aria-hidden="true" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <CheckCircle size={14} weight="fill" aria-hidden="true" />
                <span>
                  Saved{lastSavedAt ? ` ${lastSavedAt}` : ""}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onDownloadPdf}
            className="btn-steel-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] sm:text-sm"
          >
            <FilePdf size={17} weight="bold" aria-hidden="true" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
