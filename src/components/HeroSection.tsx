"use client";

import {
  ArrowDown,
  CheckCircle,
  Cube,
  FilePdf,
  Sparkle,
} from "@phosphor-icons/react";
import { TiltCard } from "./TiltCard";

interface HeroSectionProps {
  onStartBuilding: () => void;
  onDownloadPdf: () => void;
}

export function HeroSection({
  onStartBuilding,
  onDownloadPdf,
}: HeroSectionProps) {
  return (
    <section
      aria-label="ResumeForge futuristic workspace introduction"
      className="no-print relative overflow-hidden border-b border-[#BBCCD7]/12 bg-gradient-to-b from-[#0C0C0C] via-[#120718] to-[#171717] text-[#D7E2EA]"
    >
      {/* 3D Perspective Grid Floor */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-x-0 bottom-0 h-72 origin-bottom opacity-45"
        style={{
          transform: "perspective(650px) rotateX(58deg) scale(1.35)",
          maskImage: "linear-gradient(to top, rgba(0,0,0,1), transparent)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1), transparent)",
        }}
      />

      {/* Purple, Magenta & Orange Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#7621B0]/28 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-[#B600A8]/22 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#BE4C00]/16 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B600A8]/40 bg-[#18011F]/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#BBCCD7] uppercase shadow-[0_0_24px_rgba(182,0,168,0.28)] backdrop-blur-md">
            <Sparkle
              size={14}
              weight="fill"
              aria-hidden="true"
              className="text-[#B600A8]"
            />
            <span>Next-Gen Resume Studio &bull; 4 Templates &bull; 15 Themes</span>
          </div>

          <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="heading-silver-ice">Engineer a </span>
            <span className="animate-gradient-flow bg-gradient-to-r from-[#BBCCD7] via-[#B600A8] to-[#BE4C00] bg-clip-text text-transparent">
              standout resume
            </span>
            <span className="heading-silver-ice"> in 3D real time.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D7E2EA]/85 sm:text-lg">
            Craft your career profile inside a dark glassmorphic studio. Every
            keystroke updates your live A4 preview instantaneously—ready for
            exact, vector-sharp PDF export.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartBuilding}
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7621B0] via-[#B600A8] to-[#BE4C00] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(182,0,168,0.45)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
            >
              <span>Start Building</span>
              <ArrowDown size={18} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 rounded-xl border border-[#BBCCD7]/25 bg-[#171717]/80 px-5 py-3.5 text-sm font-semibold text-[#D7E2EA] backdrop-blur-md transition hover:border-[#B600A8]/60 hover:bg-[#18011F]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
            >
              <FilePdf size={18} weight="duotone" aria-hidden="true" />
              <span>Export A4 PDF</span>
            </button>
          </div>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-[#BBCCD7]">
            <div className="flex items-center gap-2">
              <CheckCircle
                size={16}
                weight="fill"
                aria-hidden="true"
                className="text-[#B600A8]"
              />
              <span>Instant live keystroke sync</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle
                size={16}
                weight="fill"
                aria-hidden="true"
                className="text-[#7621B0]"
              />
              <span>Auto-saved in browser</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle
                size={16}
                weight="fill"
                aria-hidden="true"
                className="text-[#BE4C00]"
              />
              <span>Exact template PDF output</span>
            </div>
          </dl>
        </div>

        {/* Right 3D Floating Resume Preview */}
        <div className="lg:col-span-5">
          <TiltCard maxTilt={6} className="mx-auto max-w-md">
            <div className="animate-float-3d relative rounded-2xl border border-[#B600A8]/35 bg-[#171717]/80 p-5 shadow-[0_28px_70px_-15px_rgba(182,0,168,0.38)] backdrop-blur-xl">
              {/* Back 3D depth planes */}
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-2xl border border-[#7621B0]/35 bg-gradient-to-br from-[#18011F]/80 via-[#7621B0]/25 to-[#BE4C00]/20 blur-[1px]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 -z-20 h-full w-full rounded-2xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/90"
              />

              {/* HUD Top Bar */}
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[#BBCCD7]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#B600A8] shadow-[0_0_8px_#B600A8]" />
                  A4_VECTOR_ENGINE
                </span>
                <span className="rounded border border-[#7621B0]/45 bg-[#18011F] px-2 py-0.5 text-[10px] text-[#D7E2EA]">
                  3D PREVIEW
                </span>
              </div>

              {/* Floating Mini A4 Sheet */}
              <div className="rounded-xl border border-white/15 bg-white p-5 text-slate-900 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
                <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                  <div>
                    <div className="h-3.5 w-32 rounded bg-[#0C0C0C]" />
                    <div className="mt-1.5 h-2.5 w-24 rounded bg-gradient-to-r from-[#7621B0] to-[#B600A8]" />
                  </div>
                  <div className="rounded-md bg-purple-50 px-2 py-1 text-[10px] font-bold text-[#7621B0] ring-1 ring-purple-200">
                    LIVE 1:1
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="h-2 w-full rounded bg-slate-200" />
                  <div className="h-2 w-5/6 rounded bg-slate-200" />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="col-span-2 space-y-2.5">
                    <div className="h-2 w-20 rounded bg-[#7621B0]" />
                    <div className="h-2 w-full rounded bg-slate-100" />
                    <div className="h-2 w-4/5 rounded bg-slate-100" />
                    <div className="h-2 w-24 rounded bg-[#B600A8] pt-1" />
                    <div className="h-2 w-full rounded bg-slate-100" />
                    <div className="h-2 w-3/4 rounded bg-slate-100" />
                  </div>
                  <div className="space-y-2 rounded-lg bg-slate-50 p-2.5 ring-1 ring-slate-200/70">
                    <div className="h-2 w-12 rounded bg-slate-700" />
                    <div className="flex flex-wrap gap-1">
                      <span className="h-3 w-8 rounded bg-purple-100" />
                      <span className="h-3 w-10 rounded bg-fuchsia-100" />
                      <span className="h-3 w-7 rounded bg-orange-100" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Telemetry */}
              <div className="mt-3.5 flex items-center justify-between px-1 text-xs text-[#BBCCD7]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Cube
                    size={15}
                    weight="duotone"
                    aria-hidden="true"
                    className="text-[#B600A8]"
                  />
                  3D Depth + Glass
                </span>
                <span className="rounded-full bg-[#18011F] px-2.5 py-0.5 text-[11px] font-semibold text-[#D7E2EA] ring-1 ring-[#B600A8]/40">
                  Real-Time Sync
                </span>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
