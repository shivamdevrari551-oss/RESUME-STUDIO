"use client";

import { Plus, Trash } from "@phosphor-icons/react";
import { CertificationItem } from "@/types/resume";
import { InputField } from "./FormField";

interface CertificationsFormProps {
  items: CertificationItem[];
  onChange: (items: CertificationItem[]) => void;
}

export function CertificationsForm({
  items,
  onChange,
}: CertificationsFormProps) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: `cert-${Date.now()}`,
        name: "",
        issuer: "",
        year: "",
        credentialId: "",
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<CertificationItem>) => {
    onChange(items.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-[#646973]/40 bg-[#0C0C0C]/60 p-6 text-center text-sm text-[#BBCCD7]">
          No certifications added yet. Click &ldquo;Add Certification&rdquo; below.
        </p>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-[#BBCCD7]/15 bg-[#0C0C0C]/70 p-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#BBCCD7]">
              Certification #{idx + 1}
            </span>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`Remove certification ${idx + 1}`}
              className="rounded-lg p-1.5 text-[#646973] transition hover:bg-[#171717] hover:text-[#D7E2EA]"
            >
              <Trash size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <InputField
              id={`cert-name-${item.id}`}
              label="Certification Name"
              value={item.name}
              onChange={(v) => updateItem(item.id, { name: v })}
              placeholder="AWS Solutions Architect"
            />
            <InputField
              id={`cert-issuer-${item.id}`}
              label="Issuing Organization"
              value={item.issuer}
              onChange={(v) => updateItem(item.id, { issuer: v })}
              placeholder="Amazon Web Services"
            />
            <InputField
              id={`cert-year-${item.id}`}
              label="Year"
              value={item.year}
              onChange={(v) => updateItem(item.id, { year: v })}
              placeholder="2024"
            />
            <InputField
              id={`cert-id-${item.id}`}
              label="Credential ID (optional)"
              value={item.credentialId}
              onChange={(v) => updateItem(item.id, { credentialId: v })}
              placeholder="AWS-SAA-90421"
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
        <span>Add Certification</span>
      </button>
    </div>
  );
}
