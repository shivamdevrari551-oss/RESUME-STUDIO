"use client";

import { PersonalInfo } from "@/types/resume";
import { InputField } from "./FormField";

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (updated: PersonalInfo) => void;
}

export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
  const update = (field: keyof PersonalInfo) => (value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <InputField
        id="personal-fullName"
        label="Full Name"
        value={data.fullName}
        onChange={update("fullName")}
        placeholder="Shivam Devrari"
        required
      />
      <InputField
        id="personal-jobTitle"
        label="Target Role / Title"
        value={data.jobTitle}
        onChange={update("jobTitle")}
        placeholder="Senior Product Engineer"
      />
      <InputField
        id="personal-email"
        label="Email Address"
        type="email"
        value={data.email}
        onChange={update("email")}
        placeholder="shivam.devrari@example.com"
      />
      <InputField
        id="personal-phone"
        label="Phone Number"
        type="tel"
        value={data.phone}
        onChange={update("phone")}
        placeholder="+1 (415) 890-3412"
      />
      <InputField
        id="personal-location"
        label="Location"
        value={data.location}
        onChange={update("location")}
        placeholder="San Francisco, CA"
      />
      <InputField
        id="personal-website"
        label="Portfolio / Website"
        value={data.website}
        onChange={update("website")}
        placeholder="shivamdevrari.dev"
      />
      <InputField
        id="personal-linkedin"
        label="LinkedIn"
        value={data.linkedin}
        onChange={update("linkedin")}
        placeholder="linkedin.com/in/shivamdevrari"
      />
      <InputField
        id="personal-github"
        label="GitHub"
        value={data.github}
        onChange={update("github")}
        placeholder="github.com/shivamdevrari"
      />
    </div>
  );
}
