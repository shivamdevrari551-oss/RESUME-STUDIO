"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowsClockwise,
  Brain,
  Check,
  PaperPlaneTilt,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { AiTaskMode, StructuredAiSuggestion } from "@/app/api/ai/route";
import { ResumeData } from "@/types/resume";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  sourcePrompt?: string;
  mode?: AiTaskMode;
  suggestion?: StructuredAiSuggestion;
  applied?: boolean;
}

interface FloatingAiChatProps {
  resume: ResumeData;
  onChange: (updater: (prev: ResumeData) => ResumeData) => void;
}

const CHAT_MODES: { id: AiTaskMode; label: string }[] = [
  { id: "auto", label: "Auto-Detect" },
  { id: "summary", label: "Summary" },
  { id: "experience", label: "Experience" },
  { id: "project", label: "Project" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "grammar", label: "Grammar Fix" },
];

export function FloatingAiChat({ resume, onChange }: FloatingAiChatProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AiTaskMode>("auto");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Describe yourself, your education, projects, skills, or work experience in Hindi, Hinglish, or English. Review and accept any suggestion to insert it directly onto your resume.",
    },
  ]);

  const requestSuggestion = async (
    promptText: string,
    taskMode: AiTaskMode,
    replaceMsgId?: string
  ) => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: taskMode,
          input: promptText,
          role: resume.personal.jobTitle,
          structured: true,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.structured) {
        const errMsg: ChatMessage = {
          id: `err-${Date.now()}`,
          sender: "assistant",
          text: data.error || "Could not generate a suggestion. Please try again.",
        };
        setMessages((prev) => [...prev, errMsg]);
        return;
      }

      const structured = data.structured as StructuredAiSuggestion;
      const aiMsg: ChatMessage = {
        id: replaceMsgId ?? `ai-${Date.now()}`,
        sender: "assistant",
        text: structured.reply,
        sourcePrompt: promptText,
        mode: taskMode,
        suggestion: structured,
        applied: false,
      };

      setMessages((prev) =>
        replaceMsgId
          ? prev.map((m) => (m.id === replaceMsgId ? aiMsg : m))
          : [...prev, aiMsg]
      );
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "assistant",
          text: "Network error while contacting AI Resume Assistant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const promptText = input.trim();
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: `usr-${Date.now()}`, sender: "user", text: promptText },
    ]);
    await requestSuggestion(promptText, mode);
  };

  const updateSuggestionText = (msgId: string, value: string) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId || !m.suggestion) return m;
        const s = { ...m.suggestion };
        if (s.targetSection === "summary") s.summary = value;
        else if (s.targetSection === "experience" && s.experienceItem)
          s.experienceItem = { ...s.experienceItem, highlights: value };
        else if (s.targetSection === "education" && s.educationItem)
          s.educationItem = { ...s.educationItem, degree: value };
        else if (s.targetSection === "projects" && s.projectItem)
          s.projectItem = { ...s.projectItem, description: value };
        else if (s.targetSection === "skills") s.skillsItems = value;
        return { ...m, suggestion: s };
      })
    );
  };

  const getEditableText = (s: StructuredAiSuggestion): string => {
    if (s.targetSection === "summary") return s.summary ?? "";
    if (s.targetSection === "experience") return s.experienceItem?.highlights ?? "";
    if (s.targetSection === "education") return s.educationItem?.degree ?? "";
    if (s.targetSection === "projects") return s.projectItem?.description ?? "";
    if (s.targetSection === "skills") return s.skillsItems ?? "";
    return "";
  };

  const handleAccept = (msgId: string) => {
    const target = messages.find((m) => m.id === msgId);
    if (!target?.suggestion) return;
    const s = target.suggestion;

    onChange((prev) => {
      if (s.targetSection === "summary" && s.summary) {
        return { ...prev, summary: s.summary };
      }
      if (s.targetSection === "experience" && s.experienceItem) {
        return {
          ...prev,
          experience: [
            {
              id: `exp-${Date.now()}`,
              role: s.experienceItem.role || prev.personal.jobTitle || "Role",
              company: s.experienceItem.company || "",
              location: s.experienceItem.location || "",
              startDate: s.experienceItem.startDate || "",
              endDate: s.experienceItem.endDate || "",
              current: false,
              highlights: s.experienceItem.highlights || "",
            },
            ...prev.experience,
          ],
        };
      }
      if (s.targetSection === "education" && s.educationItem) {
        return {
          ...prev,
          education: [
            {
              id: `edu-${Date.now()}`,
              degree: s.educationItem.degree || "",
              school: s.educationItem.school || "",
              location: s.educationItem.location || "",
              startDate: s.educationItem.startDate || "",
              endDate: s.educationItem.endDate || "",
              gpa: s.educationItem.gpa || "",
              details: s.educationItem.details || "",
            },
            ...prev.education,
          ],
        };
      }
      if (s.targetSection === "projects" && s.projectItem) {
        return {
          ...prev,
          projects: [
            {
              id: `proj-${Date.now()}`,
              name: s.projectItem.name || "Project",
              role: s.projectItem.role || "",
              link: "",
              techStack: s.projectItem.techStack || "",
              description: s.projectItem.description || "",
            },
            ...prev.projects,
          ],
        };
      }
      if (s.targetSection === "skills" && s.skillsItems) {
        return {
          ...prev,
          skills: [
            {
              id: `skill-${Date.now()}`,
              category: s.skillsCategory || "Additional Skills",
              items: s.skillsItems,
            },
            ...prev.skills,
          ],
        };
      }
      return prev;
    });

    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, applied: true } : m))
    );
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="AI Resume Assistant Chat"
            className="glass-steel mb-3 flex h-[540px] w-[calc(100vw-2.5rem)] max-w-[420px] flex-col overflow-hidden rounded-2xl border border-[#BBCCD7]/30 bg-[#0C0C0C]/95 shadow-[0_28px_70px_rgba(0,0,0,0.92)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#BBCCD7]/15 bg-[#171717]/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#D7E2EA] to-[#646973] text-[#0C0C0C]">
                  <Brain size={18} weight="fill" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="heading-silver-ice font-heading text-sm font-bold">
                    AI Resume Assistant
                  </h3>
                  <p className="text-[10px] text-[#646973]">
                    Hindi &bull; Hinglish &bull; English
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="rounded-lg p-1.5 text-[#BBCCD7] transition hover:bg-[#0C0C0C]"
              >
                <X size={16} weight="bold" />
              </button>
            </div>

            {/* Quick Mode Pills */}
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[#BBCCD7]/10 bg-[#0C0C0C] px-3 py-2">
              {CHAT_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    mode === m.id
                      ? "bg-[#BBCCD7] text-[#0C0C0C]"
                      : "border border-[#646973]/40 bg-[#171717] text-[#D7E2EA] hover:border-[#BBCCD7]/50"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#BBCCD7] font-medium text-[#0C0C0C]"
                        : "border border-[#BBCCD7]/15 bg-[#171717] text-[#D7E2EA]"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.suggestion && (
                    <div className="mt-2 w-full rounded-xl border border-[#BBCCD7]/30 bg-[#171717] p-3">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#BBCCD7]">
                          Target: {msg.suggestion.targetSection}
                        </span>
                        {msg.applied && (
                          <span className="rounded-full bg-[#BBCCD7]/20 px-2 py-0.5 text-[10px] font-semibold text-[#D7E2EA]">
                            Applied
                          </span>
                        )}
                      </div>

                      <textarea
                        rows={3}
                        value={getEditableText(msg.suggestion)}
                        onChange={(e) =>
                          updateSuggestionText(msg.id, e.target.value)
                        }
                        aria-label="Edit AI suggestion before applying"
                        className="w-full rounded-lg border border-[#646973]/40 bg-[#0C0C0C] p-2.5 text-xs text-[#D7E2EA] focus:border-[#BBCCD7] focus:outline-none"
                      />

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleAccept(msg.id)}
                          className="btn-steel-primary inline-flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-bold"
                        >
                          <Check size={13} weight="bold" />
                          <span>{msg.applied ? "Insert Again" : "Accept & Insert"}</span>
                        </button>
                        {msg.sourcePrompt && (
                          <button
                            type="button"
                            disabled={loading}
                            onClick={() =>
                              requestSuggestion(
                                msg.sourcePrompt!,
                                msg.mode || "auto",
                                msg.id
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-[#646973]/45 bg-[#0C0C0C] px-2.5 py-1.5 text-[11px] font-semibold text-[#BBCCD7] hover:border-[#BBCCD7]/60"
                          >
                            <ArrowsClockwise size={12} weight="bold" />
                            <span>Regenerate</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="inline-flex items-center gap-2 rounded-xl border border-[#BBCCD7]/15 bg-[#171717] px-3 py-2 text-xs text-[#BBCCD7]">
                  <Sparkle size={14} weight="fill" className="animate-pulse" />
                  <span>Polishing into professional English...</span>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[#BBCCD7]/15 bg-[#171717]/90 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type in Hindi, Hinglish, or English..."
                aria-label="Describe your experience, project, education, or skills"
                className="flex-1 rounded-xl border border-[#646973]/45 bg-[#0C0C0C] px-3 py-2 text-xs text-[#D7E2EA] placeholder:text-[#646973] focus:border-[#BBCCD7] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="btn-steel-primary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl disabled:opacity-40"
              >
                <PaperPlaneTilt size={16} weight="fill" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Toggle AI Resume Assistant chat"
        className="btn-steel-primary ml-auto flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold shadow-[0_14px_38px_rgba(0,0,0,0.85)] transition hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E2EA]"
      >
        <Sparkle size={18} weight="fill" aria-hidden="true" />
        <span>AI Assistant</span>
      </button>
    </div>
  );
}
