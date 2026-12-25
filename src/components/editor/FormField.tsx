"use client";

import React from "react";

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  hint?: string;
}

export function InputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  hint,
}: InputFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold tracking-wide text-[#D7E2EA]"
      >
        {label}
        {required && (
          <span className="ml-1 text-[#BBCCD7]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-[#646973]/40 bg-[#0C0C0C]/90 px-3.5 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#646973] shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] transition focus:border-[#BBCCD7] focus:bg-[#0C0C0C] focus:outline-none focus:ring-2 focus:ring-[#BBCCD7]/30"
      />
      {hint && <p className="mt-1 text-xs text-[#646973]">{hint}</p>}
    </div>
  );
}

interface TextareaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  hint?: string;
}

export function TextareaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  hint,
}: TextareaFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-semibold tracking-wide text-[#D7E2EA]"
      >
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#646973]/40 bg-[#0C0C0C]/90 px-3.5 py-2.5 text-sm leading-relaxed text-[#D7E2EA] placeholder:text-[#646973] shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] transition focus:border-[#BBCCD7] focus:bg-[#0C0C0C] focus:outline-none focus:ring-2 focus:ring-[#BBCCD7]/30"
      />
      {hint && <p className="mt-1 text-xs text-[#646973]">{hint}</p>}
    </div>
  );
}
