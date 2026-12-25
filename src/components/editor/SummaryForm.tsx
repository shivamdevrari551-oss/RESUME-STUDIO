"use client";

import { TextareaField } from "./FormField";

interface SummaryFormProps {
  value: string;
  onChange: (value: string) => void;
}

export function SummaryForm({ value, onChange }: SummaryFormProps) {
  return (
    <div className="space-y-3">
      <TextareaField
        id="resume-summary"
        label="Professional Summary"
        value={value}
        onChange={onChange}
        rows={5}
        placeholder="Summarize your years of experience, core strengths, and measurable impact..."
        hint="Aim for 2–4 concise sentences highlighting your scope, specialty, and key outcomes."
      />
    </div>
  );
}
