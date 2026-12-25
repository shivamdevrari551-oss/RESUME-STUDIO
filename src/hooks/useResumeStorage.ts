"use client";

import { useCallback, useEffect, useState } from "react";
import { EMPTY_RESUME, SAMPLE_RESUME } from "@/data/sampleResume";
import {
  DEFAULT_SECTION_ORDER,
  ResumeData,
  TEMPLATE_OPTIONS,
  TemplateId,
} from "@/types/resume";

const STORAGE_KEY = "resumeforge_data_v1";

export type SaveStatus = "idle" | "saving" | "saved";

const VALID_TEMPLATES = new Set<string>(TEMPLATE_OPTIONS.map((t) => t.id));

function migrateTemplate(tpl?: string): TemplateId {
  if (tpl && VALID_TEMPLATES.has(tpl)) return tpl as TemplateId;
  if (tpl === "modern-slate") return "modern-professional";
  if (tpl === "executive-serif") return "executive";
  if (tpl === "tech-grid") return "software-engineer";
  if (tpl === "minimal-swiss") return "minimalist";
  return "modern-professional";
}

export function useResumeStorage() {
  const [resume, setResume] = useState<ResumeData>(SAMPLE_RESUME);
  const [hydrated, setHydrated] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ResumeData>;
        const accent =
          parsed.customization?.accentColor ??
          parsed.accentColor ??
          SAMPLE_RESUME.accentColor;

        setResume({
          ...SAMPLE_RESUME,
          ...parsed,
          template: migrateTemplate(parsed.template),
          accentColor: accent,
          customization: {
            ...SAMPLE_RESUME.customization,
            ...(parsed.customization ?? {}),
            accentColor: accent,
          },
          sectionOrder: Array.isArray(parsed.sectionOrder)
            ? parsed.sectionOrder
            : [...DEFAULT_SECTION_ORDER],
          hiddenSections: Array.isArray(parsed.hiddenSections)
            ? parsed.hiddenSections
            : [],
          personal: {
            ...SAMPLE_RESUME.personal,
            ...(parsed.personal ?? {}),
          },
          experience: Array.isArray(parsed.experience)
            ? parsed.experience
            : SAMPLE_RESUME.experience,
          education: Array.isArray(parsed.education)
            ? parsed.education
            : SAMPLE_RESUME.education,
          projects: Array.isArray(parsed.projects)
            ? parsed.projects
            : SAMPLE_RESUME.projects,
          skills: Array.isArray(parsed.skills)
            ? parsed.skills
            : SAMPLE_RESUME.skills,
          certifications: Array.isArray(parsed.certifications)
            ? parsed.certifications
            : SAMPLE_RESUME.certifications,
          achievements: Array.isArray(parsed.achievements)
            ? parsed.achievements
            : SAMPLE_RESUME.achievements,
        });
      }
    } catch {
      // Ignore malformed storage and fall back to sample data
    } finally {
      setHydrated(true);
      setSaveStatus("saved");
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    setSaveStatus("saving");
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
        setSaveStatus("saved");
        setLastSavedAt(
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } catch {
        setSaveStatus("idle");
      }
    }, 250);

    return () => window.clearTimeout(timer);
  }, [resume, hydrated]);

  const updateResume = useCallback(
    (updater: ResumeData | ((prev: ResumeData) => ResumeData)) => {
      setResume((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        return {
          ...next,
          accentColor: next.customization.accentColor,
        };
      });
    },
    []
  );

  const resetToSample = useCallback(() => {
    setResume(SAMPLE_RESUME);
  }, []);

  const clearAll = useCallback(() => {
    setResume((prev) => ({
      ...EMPTY_RESUME,
      template: prev.template,
      accentColor: prev.customization.accentColor,
      customization: prev.customization,
    }));
  }, []);

  return {
    resume,
    hydrated,
    saveStatus,
    lastSavedAt,
    updateResume,
    resetToSample,
    clearAll,
  };
}
