"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  Cube,
  FilePdf,
  HandGrabbing,
  Sliders,
  Sparkle,
  Stack,
} from "@phosphor-icons/react";
import {
  ACCENT_SWATCHES,
  FontFamilyOption,
  FontSizeOption,
  HeadingStyleOption,
  LayoutOption,
  PageSizeOption,
  ResumeCustomization,
  ResumeData,
  TEMPLATE_OPTIONS,
  TemplateId,
  WritingStyleOption,
} from "@/types/resume";
import { ResumeSheet } from "../preview/ResumeSheet";
import { TiltCard } from "../TiltCard";

interface ShowroomViewProps {
  resume: ResumeData;
  onSelectTemplate: (template: TemplateId) => void;
  onDropToWorkbench: (template: TemplateId) => void;
  onUpdateCustomization: (patch: Partial<ResumeCustomization>) => void;
  onEnterWorkbench: (openAi?: boolean) => void;
}

export function ShowroomView({
  resume,
  onSelectTemplate,
  onDropToWorkbench,
  onUpdateCustomization,
  onEnterWorkbench,
}: ShowroomViewProps) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [dropActive, setDropActive] = useState(false);

  const scrollGallery = (dir: -1 | 1) => {
    galleryRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const c = resume.customization;

  return (
    <div className="brushed-steel noise-overlay relative overflow-x-hidden">
      {/* 1. HERO SHOWROOM */}
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BBCCD7]/25 bg-[#171717]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#BBCCD7] uppercase shadow-[0_0_24px_rgba(187,204,215,0.12)]">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              <span>Spatial Resume Architecture</span>
            </div>

            <h1 className="mt-6 font-heading text-5xl font-bold tracking-tight leading-[1.03] sm:text-6xl lg:text-7xl">
              <span className="heading-silver-ice block">Design Your</span>
              <span className="heading-ice-steel block">Career Artifact.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D7E2EA]/80 sm:text-lg">
              An original 3D digital design studio. Discover 12 architectural
              resume templates, drag your favorite directly onto the brushed-steel
              Workbench, refine with Hindi/Hinglish/English AI, and export exact
              A4 PDFs.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onEnterWorkbench(false)}
                className="btn-steel-primary inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0C0C]"
              >
                <Cube size={18} weight="bold" aria-hidden="true" />
                <span>Enter 3D Workbench</span>
              </button>

              <a
                href="#template-gallery"
                className="inline-flex items-center gap-2 rounded-xl border border-[#BBCCD7]/25 bg-[#171717]/80 px-5 py-3.5 text-sm font-semibold text-[#D7E2EA] backdrop-blur-md transition hover:border-[#BBCCD7]/55 hover:bg-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
              >
                <span>Explore 12 Templates</span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* 3D Floating Stacked Paper Sheets */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative lg:col-span-5"
          >
            <TiltCard maxTilt={7} className="mx-auto max-w-md">
              <div className="relative py-6">
                {/* Back floating sheet */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden="true"
                  className="glass-steel absolute -right-4 top-2 h-[340px] w-[260px] rotate-6 rounded-xl opacity-55"
                />
                {/* Middle steel plate */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden="true"
                  className="glass-steel absolute -left-3 bottom-2 h-[340px] w-[260px] -rotate-6 rounded-xl opacity-75"
                />

                {/* Front live A4 mini sheet */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="sheet-3d relative mx-auto w-[285px] overflow-hidden rounded-xl border border-[#BBCCD7]/30 bg-white sm:w-[310px]"
                  style={{ height: "390px" }}
                >
                  <div
                    className="origin-top-left pointer-events-none"
                    style={{ width: "210mm", transform: "scale(0.39)" }}
                  >
                    <ResumeSheet resume={resume} />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#BBCCD7]/20 bg-[#0C0C0C]/90 px-3.5 py-2 text-[11px] text-[#D7E2EA] backdrop-blur-md">
                    <span className="font-mono text-[#BBCCD7]">
                      ACTIVE: {resume.template.toUpperCase()}
                    </span>
                    <span className="font-semibold text-[#D7E2EA]">3D LIVE</span>
                  </div>
                </motion.div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* 2. HORIZONTAL DRAGGABLE 12-TEMPLATE GALLERY + WORKBENCH DROPZONE */}
      <section
        id="template-gallery"
        className="border-t border-[#BBCCD7]/12 bg-[#0C0C0C]/65 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-[#646973] uppercase">
                01 // Template Discovery Gallery
              </p>
              <h2 className="heading-silver-ice mt-2 font-heading text-3xl font-bold sm:text-4xl">
                12 Architectural Resume Designs
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#BBCCD7]/80">
                Every card renders your live resume data. Drag any template onto
                the 3D Workbench Drop Dock below—or click to preview and customize.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollGallery(-1)}
                aria-label="Scroll templates left"
                className="glass-steel rounded-xl p-2.5 text-[#D7E2EA] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
              >
                <ArrowLeft size={18} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                aria-label="Scroll templates right"
                className="glass-steel rounded-xl p-2.5 text-[#D7E2EA] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
              >
                <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Track */}
          <div
            ref={galleryRef}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 pt-2"
          >
            {TEMPLATE_OPTIONS.map((tpl) => {
              const selected = resume.template === tpl.id;
              const previewData: ResumeData = { ...resume, template: tpl.id };
              return (
                <div
                  key={tpl.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/template-id", tpl.id);
                    e.dataTransfer.effectAllowed = "copyMove";
                  }}
                  className="w-[260px] shrink-0 snap-start cursor-grab active:cursor-grabbing sm:w-[280px]"
                >
                  <TiltCard maxTilt={5}>
                    <div
                      className={`glass-steel overflow-hidden rounded-2xl p-3 transition ${
                        selected
                          ? "border-[#BBCCD7] ring-1 ring-[#BBCCD7]/50"
                          : ""
                      }`}
                    >
                      {/* Real live miniature resume preview */}
                      <div className="relative h-[300px] overflow-hidden rounded-xl border border-[#646973]/30 bg-white">
                        <div
                          className="origin-top-left pointer-events-none"
                          style={{ width: "210mm", transform: "scale(0.325)" }}
                        >
                          <ResumeSheet resume={previewData} />
                        </div>
                        <div className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#0C0C0C]/85 px-2.5 py-1 text-[10px] font-semibold text-[#D7E2EA] backdrop-blur-md">
                          <HandGrabbing size={12} aria-hidden="true" />
                          <span>Drag</span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-heading text-sm font-bold text-[#D7E2EA]">
                            {tpl.name}
                          </h3>
                          <p className="mt-0.5 line-clamp-2 text-[11px] text-[#646973]">
                            {tpl.tagline}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full border border-[#646973]/40 bg-[#0C0C0C] px-2 py-0.5 text-[10px] font-semibold text-[#BBCCD7]">
                          {tpl.category}
                        </span>
                      </div>

                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectTemplate(tpl.id)}
                          className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7] ${
                            selected
                              ? "bg-[#BBCCD7] text-[#0C0C0C]"
                              : "border border-[#646973]/45 bg-[#0C0C0C] text-[#D7E2EA] hover:border-[#BBCCD7]/60"
                          }`}
                        >
                          {selected ? "Selected" : "Select"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onDropToWorkbench(tpl.id)}
                          className="flex-1 rounded-lg border border-[#BBCCD7]/30 bg-[#171717] py-1.5 text-xs font-semibold text-[#BBCCD7] transition hover:bg-[#BBCCD7] hover:text-[#0C0C0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
                        >
                          Open Desk
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>

          {/* Interactive Workbench Drop Dock */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDropActive(true);
            }}
            onDragLeave={() => setDropActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDropActive(false);
              const tplId = e.dataTransfer.getData("text/template-id") as TemplateId;
              if (tplId) onDropToWorkbench(tplId);
            }}
            className={`mt-4 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${
              dropActive
                ? "border-[#D7E2EA] bg-[#171717] shadow-[0_0_40px_rgba(187,204,215,0.2)]"
                : "border-[#646973]/45 bg-[#171717]/50"
            }`}
          >
            <Cube
              size={28}
              weight="duotone"
              aria-hidden="true"
              className="text-[#BBCCD7]"
            />
            <p className="mt-2 font-heading text-sm font-bold text-[#D7E2EA]">
              {dropActive
                ? "Release to drop template onto the 3D Workbench"
                : "3D Workbench Drop Dock — Drag any template card here"}
            </p>
            <p className="mt-1 text-xs text-[#646973]">
              Your existing resume content is preserved automatically when switching
              templates.
            </p>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CUSTOMIZATION STUDIO */}
      <section className="border-t border-[#BBCCD7]/12 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#646973] uppercase">
              02 // Interactive Customization Studio
            </p>
            <h2 className="heading-silver-ice mt-2 font-heading text-3xl font-bold sm:text-4xl">
              Precision Typography, Scale & Tone
            </h2>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <div className="glass-steel space-y-5 rounded-2xl p-6 lg:col-span-7">
                {/* Monochromatic Color Swatches */}
                <div>
                  <label className="block text-xs font-semibold tracking-wider text-[#BBCCD7] uppercase">
                    Monochromatic Accent Tone
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {ACCENT_SWATCHES.map((sw) => {
                      const active =
                        c.accentColor.toLowerCase() === sw.hex.toLowerCase();
                      return (
                        <button
                          key={sw.hex}
                          type="button"
                          onClick={() =>
                            onUpdateCustomization({ accentColor: sw.hex })
                          }
                          title={sw.name}
                          aria-label={`Accent ${sw.name}`}
                          aria-pressed={active}
                          className={`flex h-9 w-9 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA] ${
                            active
                              ? "scale-110 border-[#D7E2EA] ring-2 ring-[#BBCCD7]/50"
                              : "border-[#646973]/50 hover:scale-105"
                          }`}
                          style={{ backgroundColor: sw.hex }}
                        >
                          {active && (
                            <Check
                              size={14}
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

                {/* Controls Grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <SelectGroup
                    label="Font Family"
                    value={c.fontFamily}
                    options={[
                      { value: "sans", label: "Inter Sans" },
                      { value: "serif", label: "Playfair Serif" },
                      { value: "display", label: "Space Grotesk" },
                      { value: "mono", label: "JetBrains Mono" },
                    ]}
                    onChange={(v) =>
                      onUpdateCustomization({
                        fontFamily: v as FontFamilyOption,
                      })
                    }
                  />
                  <SelectGroup
                    label="Font Size"
                    value={c.fontSize}
                    options={[
                      { value: "compact", label: "Compact (9.2pt)" },
                      { value: "standard", label: "Standard (10pt)" },
                      { value: "comfortable", label: "Comfortable (10.8pt)" },
                    ]}
                    onChange={(v) =>
                      onUpdateCustomization({ fontSize: v as FontSizeOption })
                    }
                  />
                  <SelectGroup
                    label="Heading Style"
                    value={c.headingStyle}
                    options={[
                      { value: "uppercase", label: "Uppercase Rule" },
                      { value: "underline", label: "Clean Underline" },
                      { value: "pill", label: "Steel Badge Pill" },
                      { value: "minimal", label: "Minimal Quiet" },
                    ]}
                    onChange={(v) =>
                      onUpdateCustomization({
                        headingStyle: v as HeadingStyleOption,
                      })
                    }
                  />
                  <SelectGroup
                    label="Writing Style"
                    value={c.writingStyle}
                    options={[
                      { value: "impact", label: "Impact & Metrics" },
                      { value: "concise", label: "Concise Technical" },
                      { value: "executive", label: "Executive Narrative" },
                    ]}
                    onChange={(v) =>
                      onUpdateCustomization({
                        writingStyle: v as WritingStyleOption,
                      })
                    }
                  />
                  <SelectGroup
                    label="Page Size"
                    value={c.pageSize}
                    options={[
                      { value: "A4", label: "A4 (210 × 297 mm)" },
                      { value: "Letter", label: "US Letter (8.5 × 11 in)" },
                    ]}
                    onChange={(v) =>
                      onUpdateCustomization({ pageSize: v as PageSizeOption })
                    }
                  />
                  <SelectGroup
                    label="Layout"
                    value={c.layout}
                    options={[
                      { value: "split", label: "Dual-Column Split" },
                      { value: "single", label: "Single Column ATS" },
                      { value: "compact", label: "Compact Grid" },
                    ]}
                    onChange={(v) =>
                      onUpdateCustomization({ layout: v as LayoutOption })
                    }
                  />
                </div>
              </div>

              {/* Live Customization Preview Card */}
              <div className="glass-steel flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
                <div className="relative mx-auto h-[340px] w-full max-w-[270px] overflow-hidden rounded-xl border border-[#646973]/40 bg-white shadow-2xl">
                  <div
                    className="origin-top-left pointer-events-none"
                    style={{ width: "210mm", transform: "scale(0.34)" }}
                  >
                    <ResumeSheet resume={resume} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onEnterWorkbench(false)}
                  className="btn-steel-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
                >
                  <span>Edit This Sheet on 3D Workbench</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. FEATURE SHOWCASE + AI ASSISTANT CALLOUT */}
      <section className="border-t border-[#BBCCD7]/12 bg-[#0C0C0C]/75 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <FeatureCard
              icon={<Stack size={24} weight="duotone" />}
              title="Physical 3D Workbench"
              desc="A brushed-steel designer worktable with draggable ruler, stylus, binder clip, and multi-page A4 paper physics."
            />
            <FeatureCard
              icon={<Brain size={24} weight="duotone" />}
              title="Hindi, Hinglish & English AI"
              desc="Describe your work naturally in Hindi, Hinglish, or English. Review and accept crisp, truthful English resume copy."
            />
            <FeatureCard
              icon={<FilePdf size={24} weight="duotone" />}
              title="Vector-Sharp PDF Export"
              desc="Clean @page A4/Letter output preserving your exact template, typography, and monochromatic ink—never a desk screenshot."
            />
          </div>

          <div className="glass-steel mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl p-8 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#BBCCD7]">
                <Sliders size={15} weight="duotone" aria-hidden="true" />
                <span>AI Resume Assistant</span>
              </div>
              <h3 className="heading-silver-ice mt-2 font-heading text-2xl font-bold sm:text-3xl">
                Write in Hinglish, Hindi, or English — Accept with One Click.
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-[#D7E2EA]/80">
                Generate summaries, project descriptions, grammar fixes, and
                skill suggestions inside the Workbench. Nothing is ever applied
                without your explicit review.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnterWorkbench(true)}
              className="btn-steel-primary shrink-0 rounded-xl px-6 py-3.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
            >
              Open AI Assistant
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function SelectGroup({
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
      <label className="mb-1.5 block text-xs font-semibold tracking-wide text-[#D7E2EA]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#646973]/40 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] transition focus:border-[#BBCCD7] focus:outline-none focus:ring-2 focus:ring-[#BBCCD7]/30"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
      className="glass-steel rounded-2xl p-6"
    >
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#BBCCD7]/25 bg-[#0C0C0C] text-[#BBCCD7]">
        {icon}
      </div>
      <h3 className="mt-4 font-heading text-lg font-bold text-[#D7E2EA]">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#646973]">{desc}</p>
    </motion.div>
  );
}
