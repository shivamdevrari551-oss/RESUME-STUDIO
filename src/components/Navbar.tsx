"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  CaretDown,
  Check,
  CheckCircle,
  CloudArrowUp,
  FilePdf,
  Palette,
  Trash,
} from "@phosphor-icons/react";
import { SaveStatus } from "@/hooks/useResumeStorage";
import { ACCENT_SWATCHES } from "@/types/resume";

interface NavbarProps {
  saveStatus: SaveStatus;
  lastSavedAt: string | null;
  accentColor: string;
  onAccentChange: (hex: string) => void;
  onResetSample: () => void;
  onClearAll: () => void;
  onDownloadPdf: () => void;
}

export function Navbar({
  saveStatus,
  lastSavedAt,
  accentColor,
  onAccentChange,
  onResetSample,
  onClearAll,
  onDownloadPdf,
}: NavbarProps) {
  const [themeOpen, setThemeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeTheme =
    ACCENT_SWATCHES.find(
      (s) => s.hex.toLowerCase() === accentColor.toLowerCase()
    ) ?? ACCENT_SWATCHES[0];

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setThemeOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setThemeOpen(false);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#BBCCD7]/15 bg-[#0C0C0C]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand + Save status */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7621B0] via-[#B600A8] to-[#BE4C00] text-sm font-bold text-white shadow-[0_0_20px_rgba(182,0,168,0.45)]"
              aria-hidden="true"
            >
              RF
            </div>
            <div>
              <span className="heading-silver-ice font-heading text-base font-bold tracking-tight">
                ResumeForge
              </span>
              <span className="hidden text-xs text-[#646973] sm:block">
                Dark Glass Studio
              </span>
            </div>
          </div>

          <div
            aria-live="polite"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#BBCCD7]/15 bg-[#171717]/90 px-3 py-1 text-xs font-medium text-[#D7E2EA]"
          >
            {saveStatus === "saving" ? (
              <>
                <CloudArrowUp
                  size={14}
                  weight="duotone"
                  aria-hidden="true"
                  className="text-[#B600A8]"
                />
                <span>Syncing...</span>
              </>
            ) : (
              <>
                <CheckCircle
                  size={14}
                  weight="fill"
                  aria-hidden="true"
                  className="text-[#BBCCD7]"
                />
                <span>
                  Saved{lastSavedAt ? ` at ${lastSavedAt}` : " locally"}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Color Studio: 15-Theme Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setThemeOpen((o) => !o)}
              aria-expanded={themeOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-2 rounded-xl border border-[#BBCCD7]/20 bg-[#171717]/90 px-3 py-2 text-xs font-semibold text-[#D7E2EA] transition hover:border-[#B600A8]/60 hover:bg-[#18011F]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
            >
              <span
                className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30"
                style={{ backgroundColor: activeTheme.hex }}
                aria-hidden="true"
              />
              <Palette
                size={15}
                weight="duotone"
                aria-hidden="true"
                className="text-[#BBCCD7] sm:hidden"
              />
              <span className="hidden sm:inline">{activeTheme.name}</span>
              <CaretDown size={13} weight="bold" aria-hidden="true" />
            </button>

            {themeOpen && (
              <div
                role="dialog"
                aria-label="Color Studio — 15 resume themes"
                className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#B600A8]/35 bg-[#171717]/95 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:w-80"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="heading-silver-ice font-heading text-xs font-bold uppercase tracking-wider">
                    Color Studio (15)
                  </span>
                  <span className="text-[11px] font-medium text-[#BBCCD7]">
                    {activeTheme.name}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {ACCENT_SWATCHES.map((swatch) => {
                    const selected =
                      accentColor.toLowerCase() === swatch.hex.toLowerCase();
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => {
                          onAccentChange(swatch.hex);
                          setThemeOpen(false);
                        }}
                        aria-pressed={selected}
                        className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] ${
                          selected
                            ? "border-[#B600A8] bg-[#18011F] text-white shadow-[0_0_14px_rgba(182,0,168,0.3)]"
                            : "border-[#BBCCD7]/10 bg-[#0C0C0C]/80 text-[#D7E2EA] hover:border-[#7621B0]/50 hover:bg-[#18011F]/50"
                        }`}
                      >
                        <span
                          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white ring-1 ring-white/25"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          {selected && (
                            <Check size={10} weight="bold" aria-hidden="true" />
                          )}
                        </span>
                        <span className="truncate">{swatch.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onResetSample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#BBCCD7]/15 bg-[#171717]/90 px-3 py-2 text-xs font-semibold text-[#D7E2EA] transition hover:border-[#7621B0]/60 hover:bg-[#18011F]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
          >
            <ArrowCounterClockwise size={15} weight="bold" aria-hidden="true" />
            <span className="hidden sm:inline">Sample</span>
          </button>

          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#BBCCD7]/15 bg-[#171717]/90 px-3 py-2 text-xs font-semibold text-[#D7E2EA] transition hover:border-[#BE4C00]/60 hover:bg-[#BE4C00]/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE4C00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
          >
            <Trash size={15} weight="bold" aria-hidden="true" />
            <span className="hidden sm:inline">Clear</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7621B0] via-[#B600A8] to-[#BE4C00] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_22px_rgba(182,0,168,0.4)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C] sm:text-sm"
          >
            <FilePdf size={17} weight="bold" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
