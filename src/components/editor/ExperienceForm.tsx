"use client";

import { ArrowDown, ArrowUp, Plus, Trash } from "@phosphor-icons/react";
import { ExperienceItem } from "@/types/resume";
import { InputField, TextareaField } from "./FormField";

interface ExperienceFormProps {
  items: ExperienceItem[];
  onChange: (items: ExperienceItem[]) => void;
}

export function ExperienceForm({ items, onChange }: ExperienceFormProps) {
  const addItem = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      highlights: "",
    };
    onChange([...items, newItem]);
  };

  const updateItem = (id: string, patch: Partial<ExperienceItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-[#BBCCD7]/20 bg-[#0C0C0C]/60 p-6 text-center text-sm text-[#D7E2EA]">
          No work experience added yet. Click &ldquo;Add Experience&rdquo; to begin.
        </p>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/65 p-4 shadow-inner"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#BBCCD7]">
              Role #{idx + 1}
              {item.company ? ` — ${item.company}` : ""}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => moveItem(idx, -1)}
                disabled={idx === 0}
                aria-label={`Move role ${idx + 1} up`}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white hover:text-slate-900 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <ArrowUp size={15} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => moveItem(idx, 1)}
                disabled={idx === items.length - 1}
                aria-label={`Move role ${idx + 1} down`}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white hover:text-slate-900 disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <ArrowDown size={15} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove role ${idx + 1}`}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <Trash size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <InputField
              id={`exp-role-${item.id}`}
              label="Job Title"
              value={item.role}
              onChange={(v) => updateItem(item.id, { role: v })}
              placeholder="Senior Frontend Engineer"
            />
            <InputField
              id={`exp-company-${item.id}`}
              label="Company"
              value={item.company}
              onChange={(v) => updateItem(item.id, { company: v })}
              placeholder="Linearity Cloud"
            />
            <InputField
              id={`exp-location-${item.id}`}
              label="Location"
              value={item.location}
              onChange={(v) => updateItem(item.id, { location: v })}
              placeholder="San Francisco, CA"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <InputField
                id={`exp-start-${item.id}`}
                label="Start Date"
                value={item.startDate}
                onChange={(v) => updateItem(item.id, { startDate: v })}
                placeholder="2023"
              />
              <InputField
                id={`exp-end-${item.id}`}
                label="End Date"
                value={item.current ? "Present" : item.endDate}
                onChange={(v) =>
                  updateItem(item.id, { endDate: v, current: false })
                }
                placeholder="Present"
              />
            </div>
          </div>

          <div className="mt-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#D7E2EA]">
              <input
                type="checkbox"
                checked={item.current}
                onChange={(e) =>
                  updateItem(item.id, {
                    current: e.target.checked,
                    endDate: e.target.checked ? "Present" : "",
                  })
                }
                className="h-4 w-4 rounded border-[#646973] bg-[#0C0C0C] text-[#BBCCD7] focus:ring-[#BBCCD7]"
              />
              <span>I currently work here</span>
            </label>
          </div>

          <div className="mt-3.5">
            <TextareaField
              id={`exp-highlights-${item.id}`}
              label="Key Achievements (one bullet per line)"
              value={item.highlights}
              onChange={(v) => updateItem(item.id, { highlights: v })}
              rows={4}
              placeholder="Architected a real-time canvas serving 85k daily users.&#10;Reduced bundle size by 38% via React Server Components."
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
        <span>Add Experience</span>
      </button>
    </div>
  );
}
