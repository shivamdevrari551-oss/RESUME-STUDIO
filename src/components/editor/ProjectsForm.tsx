"use client";

import { Plus, Trash } from "@phosphor-icons/react";
import { ProjectItem } from "@/types/resume";
import { InputField, TextareaField } from "./FormField";

interface ProjectsFormProps {
  items: ProjectItem[];
  onChange: (items: ProjectItem[]) => void;
}

export function ProjectsForm({ items, onChange }: ProjectsFormProps) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: `proj-${Date.now()}`,
        name: "",
        role: "",
        link: "",
        techStack: "",
        description: "",
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<ProjectItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-[#BBCCD7]/20 bg-[#0C0C0C]/60 p-6 text-center text-sm text-[#D7E2EA]">
          No projects added yet. Click &ldquo;Add Project&rdquo; below.
        </p>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/65 p-4 shadow-inner"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#BBCCD7]">
              Project #{idx + 1}
              {item.name ? ` — ${item.name}` : ""}
            </span>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`Remove project ${idx + 1}`}
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <Trash size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <InputField
              id={`proj-name-${item.id}`}
              label="Project Name"
              value={item.name}
              onChange={(v) => updateItem(item.id, { name: v })}
              placeholder="Veloce UI"
            />
            <InputField
              id={`proj-role-${item.id}`}
              label="Role"
              value={item.role}
              onChange={(v) => updateItem(item.id, { role: v })}
              placeholder="Creator & Maintainer"
            />
            <InputField
              id={`proj-link-${item.id}`}
              label="Link / Repo"
              value={item.link}
              onChange={(v) => updateItem(item.id, { link: v })}
              placeholder="github.com/user/project"
            />
            <InputField
              id={`proj-tech-${item.id}`}
              label="Tech Stack"
              value={item.techStack}
              onChange={(v) => updateItem(item.id, { techStack: v })}
              placeholder="Next.js, TypeScript, Tailwind CSS"
            />
          </div>

          <div className="mt-3.5">
            <TextareaField
              id={`proj-desc-${item.id}`}
              label="Impact & Description"
              value={item.description}
              onChange={(v) => updateItem(item.id, { description: v })}
              rows={3}
              placeholder="Describe what you built, the architecture, and measurable results..."
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BBCCD7]/30 bg-[#171717] px-4 py-2.5 text-sm font-semibold text-[#D7E2EA] transition hover:border-[#BBCCD7]/60 hover:bg-[#0C0C0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
      >
        <Plus size={16} weight="bold" aria-hidden="true" />
        <span>Add Project</span>
      </button>
    </div>
  );
}
