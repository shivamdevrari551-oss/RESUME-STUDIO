"use client";

import { Plus, Trash } from "@phosphor-icons/react";
import { SkillGroup } from "@/types/resume";
import { InputField } from "./FormField";

interface SkillsFormProps {
  items: SkillGroup[];
  onChange: (items: SkillGroup[]) => void;
}

export function SkillsForm({ items, onChange }: SkillsFormProps) {
  const addGroup = () => {
    onChange([
      ...items,
      {
        id: `skill-${Date.now()}`,
        category: "",
        items: "",
      },
    ]);
  };

  const updateGroup = (id: string, patch: Partial<SkillGroup>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeGroup = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-[#BBCCD7]/20 bg-[#0C0C0C]/60 p-6 text-center text-sm text-[#D7E2EA]">
          No skill groups yet. Click &ldquo;Add Skill Category&rdquo; below.
        </p>
      )}

      {items.map((group, idx) => (
        <div
          key={group.id}
          className="rounded-xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/65 p-4 shadow-inner"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#BBCCD7]">
              Category #{idx + 1}
              {group.category ? ` — ${group.category}` : ""}
            </span>
            <button
              type="button"
              onClick={() => removeGroup(group.id)}
              aria-label={`Remove skill category ${idx + 1}`}
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <Trash size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-3.5">
            <InputField
              id={`skill-cat-${group.id}`}
              label="Category Name"
              value={group.category}
              onChange={(v) => updateGroup(group.id, { category: v })}
              placeholder="Languages & Frameworks"
            />
            <InputField
              id={`skill-items-${group.id}`}
              label="Skills (comma-separated)"
              value={group.items}
              onChange={(v) => updateGroup(group.id, { items: v })}
              placeholder="TypeScript, React, Next.js, Node.js, PostgreSQL"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addGroup}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BBCCD7]/30 bg-[#171717] px-4 py-2.5 text-sm font-semibold text-[#D7E2EA] transition hover:border-[#BBCCD7]/60 hover:bg-[#0C0C0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BBCCD7]"
      >
        <Plus size={16} weight="bold" aria-hidden="true" />
        <span>Add Skill Category</span>
      </button>
    </div>
  );
}
