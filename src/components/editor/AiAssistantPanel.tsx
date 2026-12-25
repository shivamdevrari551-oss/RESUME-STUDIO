"use client";

import { useState } from "react";
import { Check, Sparkle, X } from "@phosphor-icons/react";
import { AiTaskMode } from "@/app/api/ai/route";
import { ResumeData } from "@/types/resume";

interface AiAssistantPanelProps {
  resume: ResumeData;
  onApplySummary: (text: string) => void;
  onApplyProjectDescription: (text: string) => void;
  onApplySkills: (items: string) => void;
}

const MODES: { id: AiTaskMode; label: string; hint: string }[] = [
  {
    id: "summary",
    label: "Summary Generator",
    hint: "Describe your experience in Hindi, Hinglish, or English.",
  },
  {
    id: "project",
    label: "Project Description",
    hint: "Explain what you built and the tech used (Hindi/Hinglish/English).",
  },
  {
    id: "grammar",
    label: "Grammar Correction",
    hint: "Paste any draft bullet or paragraph to polish grammar.",
  },
  {
    id: "improve",
    label: "Content Improver",
    hint: "Paste a rough bullet to strengthen action verbs without inventing facts.",
  },
  {
    id: "skills",
    label: "Skill Suggestions",
    hint: "List tools or topics you know to format clean skill tags.",
  },
];

export function AiAssistantPanel({
  resume,
  onApplySummary,
  onApplyProjectDescription,
  onApplySkills,
}: AiAssistantPanelProps) {
  const [mode, setMode] = useState<AiTaskMode>("summary");
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  const handleGenerate = async () => {
    if (!input.trim()) {
      setError("Please enter your notes first.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          input,
          role: resume.personal.jobTitle,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to generate suggestion.");
      } else {
        setSuggestion(data.suggestion || "");
      }
    } catch {
      setError("Network error while calling AI Assistant.");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = () => {
    if (!suggestion.trim()) return;
    if (mode === "summary" || mode === "grammar" || mode === "improve") {
      onApplySummary(suggestion);
    } else if (mode === "project") {
      onApplyProjectDescription(suggestion);
    } else if (mode === "skills") {
      onApplySkills(suggestion);
    }
    setSuggestion("");
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#BBCCD7]/20 bg-[#0C0C0C]/75 p-3.5 text-xs text-[#BBCCD7]">
        Write naturally in <strong className="text-[#D7E2EA]">Hindi</strong>,{" "}
        <strong className="text-[#D7E2EA]">Hinglish</strong> (e.g.{" "}
        <em>&ldquo;Maine React aur Next.js me e-commerce app banaya&rdquo;</em>),
        or <strong className="text-[#D7E2EA]">English</strong>. You always review
        and accept before anything changes.
      </div>

      {/* Mode Selector */}
      <div className="flex flex-wrap gap-1.5">
        {MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setSuggestion("");
                setError("");
              }}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-[#BBCCD7] text-[#0C0C0C]"
                  : "border border-[#646973]/40 bg-[#0C0C0C] text-[#D7E2EA] hover:border-[#BBCCD7]/50"
              }`}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      <div>
        <label
          htmlFor="ai-input-box"
          className="mb-1.5 block text-xs font-semibold text-[#D7E2EA]"
        >
          {activeMode.hint}
        </label>
        <textarea
          id="ai-input-box"
          rows={4}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Example: Maine 3 saal React aur Node.js par kaam kiya aur payment dashboard banaya..."
          className="w-full rounded-xl border border-[#646973]/45 bg-[#0C0C0C] px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#646973] focus:border-[#BBCCD7] focus:outline-none focus:ring-2 focus:ring-[#BBCCD7]/30"
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-[#BBCCD7]" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleGenerate}
        disabled={loading}
        className="btn-steel-primary inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition disabled:opacity-50"
      >
        <Sparkle size={16} weight="fill" aria-hidden="true" />
        <span>{loading ? "Generating..." : "Generate Professional English"}</span>
      </button>

      {/* Review & Accept Box */}
      {suggestion && (
        <div className="rounded-xl border border-[#BBCCD7]/45 bg-[#171717] p-4 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#BBCCD7]">
              Review AI Suggestion
            </span>
          </div>
          <textarea
            rows={4}
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            aria-label="Editable AI suggestion"
            className="w-full rounded-lg border border-[#646973]/40 bg-[#0C0C0C] p-3 text-sm text-[#D7E2EA] focus:border-[#BBCCD7] focus:outline-none"
          />
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={handleAccept}
              className="btn-steel-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold"
            >
              <Check size={14} weight="bold" aria-hidden="true" />
              <span>Accept & Apply</span>
            </button>
            <button
              type="button"
              onClick={() => setSuggestion("")}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#646973]/45 bg-[#0C0C0C] px-3 py-2 text-xs font-semibold text-[#D7E2EA] hover:border-[#BBCCD7]/50"
            >
              <X size={14} weight="bold" aria-hidden="true" />
              <span>Discard</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
