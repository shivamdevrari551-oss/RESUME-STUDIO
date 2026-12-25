"use client";

import { Plus, Trash } from "@phosphor-icons/react";
import { EducationItem } from "@/types/resume";
import { InputField, TextareaField } from "./FormField";

interface EducationFormProps {
  items: EducationItem[];
  onChange: (items: EducationItem[]) => void;
}

export function EducationForm({ items, onChange }: EducationFormProps) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: `edu-${Date.now()}`,
        degree: "",
        school: "",
        location: "",
        startDate: "",
        endDate: "",
        gpa: "",
        details: "",
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<EducationItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-[#BBCCD7]/20 bg-[#0C0C0C]/60 p-6 text-center text-sm text-[#D7E2EA]">
          No education entries yet. Click &ldquo;Add Education&rdquo; below.
        </p>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/65 p-4 shadow-inner"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#BBCCD7]">
              Education #{idx + 1}
              {item.school ? ` — ${item.school}` : ""}
            </span>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`Remove education ${idx + 1}`}
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <Trash size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <InputField
              id={`edu-degree-${item.id}`}
              label="Degree / Program"
              value={item.degree}
              onChange={(v) => updateItem(item.id, { degree: v })}
              placeholder="B.S. in Computer Science"
            />
            <InputField
              id={`edu-school-${item.id}`}
              label="Institution"
              value={item.school}
              onChange={(v) => updateItem(item.id, { school: v })}
              placeholder="UC Berkeley"
            />
            <InputField
              id={`edu-location-${item.id}`}
              label="Location"
              value={item.location}
              onChange={(v) => updateItem(item.id, { location: v })}
              placeholder="Berkeley, CA"
            />
            <div className="grid grid-cols-3 gap-2">
              <InputField
                id={`edu-start-${item.id}`}
                label="Start"
                value={item.startDate}
                onChange={(v) => updateItem(item.id, { startDate: v })}
                placeholder="2016"
              />
              <InputField
                id={`edu-end-${item.id}`}
                label="End"
                value={item.endDate}
                onChange={(v) => updateItem(item.id, { endDate: v })}
                placeholder="2020"
              />
              <InputField
                id={`edu-gpa-${item.id}`}
                label="GPA"
                value={item.gpa}
                onChange={(v) => updateItem(item.id, { gpa: v })}
                placeholder="3.85"
              />
            </div>
          </div>

          <div className="mt-3.5">
            <TextareaField
              id={`edu-details-${item.id}`}
              label="Coursework / Honors (optional)"
              value={item.details}
              onChange={(v) => updateItem(item.id, { details: v })}
              rows={2}
              placeholder="Coursework: Distributed Systems, Algorithms, HCI."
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
        <span>Add Education</span>
      </button>
    </div>
  );
}
