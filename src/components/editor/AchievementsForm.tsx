"use client";

import { Plus, Trash } from "@phosphor-icons/react";
import { AchievementItem } from "@/types/resume";
import { InputField, TextareaField } from "./FormField";

interface AchievementsFormProps {
  items: AchievementItem[];
  onChange: (items: AchievementItem[]) => void;
}

export function AchievementsForm({ items, onChange }: AchievementsFormProps) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: `ach-${Date.now()}`,
        title: "",
        year: "",
        description: "",
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<AchievementItem>) => {
    onChange(items.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-[#646973]/40 bg-[#0C0C0C]/60 p-6 text-center text-sm text-[#BBCCD7]">
          No achievements added yet. Click &ldquo;Add Achievement&rdquo; below.
        </p>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/70 p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#BBCCD7]">
              Achievement #{idx + 1}
            </span>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`Remove achievement ${idx + 1}`}
              className="rounded-lg p-1.5 text-[#646973] transition hover:bg-[#171717] hover:text-[#D7E2EA]"
            >
              <Trash size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <InputField
                id={`ach-title-${item.id}`}
                label="Title / Award"
                value={item.title}
                onChange={(v) => updateItem(item.id, { title: v })}
                placeholder="1st Place, FinTech Hackathon"
              />
            </div>
            <InputField
              id={`ach-year-${item.id}`}
              label="Year"
              value={item.year}
              onChange={(v) => updateItem(item.id, { year: v })}
              placeholder="2024"
            />
          </div>
          <div className="mt-3">
            <TextareaField
              id={`ach-desc-${item.id}`}
              label="Impact"
              value={item.description}
              onChange={(v) => updateItem(item.id, { description: v })}
              rows={2}
              placeholder="Describe the recognition or measurable outcome..."
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BBCCD7]/30 bg-[#171717] px-4 py-2.5 text-sm font-semibold text-[#D7E2EA] transition hover:border-[#BBCCD7]/60 hover:bg-[#0C0C0C]"
      >
        <Plus size={16} weight="bold" aria-hidden="true" />
        <span>Add Achievement</span>
      </button>
    </div>
  );
}
