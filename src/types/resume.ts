export type TemplateId =
  | "ats-classic"
  | "modern-professional"
  | "minimalist"
  | "executive"
  | "creative-designer"
  | "student-fresher"
  | "software-engineer"
  | "corporate"
  | "academic"
  | "elegant"
  | "two-column"
  | "premium-dark";

export type SectionId =
  | "summary"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "certifications"
  | "achievements";

export type FontFamilyOption = "sans" | "serif" | "mono" | "display";
export type FontSizeOption = "compact" | "standard" | "comfortable";
export type WritingStyleOption = "concise" | "impact" | "executive";
export type HeadingStyleOption = "uppercase" | "underline" | "pill" | "minimal";
export type PageSizeOption = "A4" | "Letter";
export type LayoutOption = "single" | "split" | "compact";

export interface ResumeCustomization {
  accentColor: string;
  fontFamily: FontFamilyOption;
  fontSize: FontSizeOption;
  writingStyle: WritingStyleOption;
  headingStyle: HeadingStyleOption;
  pageSize: PageSizeOption;
  layout: LayoutOption;
}

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  link: string;
  techStack: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  credentialId: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  year: string;
  description: string;
}

export interface ResumeData {
  template: TemplateId;
  /** Kept in sync with customization.accentColor for backwards compatibility */
  accentColor: string;
  customization: ResumeCustomization;
  sectionOrder: SectionId[];
  hiddenSections: SectionId[];
  personal: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}

export const DEFAULT_SECTION_ORDER: SectionId[] = [
  "summary",
  "experience",
  "projects",
  "education",
  "skills",
  "certifications",
  "achievements",
];

export const TEMPLATE_OPTIONS: {
  id: TemplateId;
  name: string;
  category: string;
  tagline: string;
}[] = [
  {
    id: "ats-classic",
    name: "ATS Classic",
    category: "ATS-First",
    tagline: "Single-column parser-proof structure with crisp rules",
  },
  {
    id: "modern-professional",
    name: "Modern Professional",
    category: "Balanced",
    tagline: "Clean architectural header with structured dual-zone body",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    category: "Editorial",
    tagline: "Generous negative space and quiet typographic precision",
  },
  {
    id: "executive",
    name: "Executive",
    category: "Leadership",
    tagline: "Commanding serif nameplate and board-ready hierarchy",
  },
  {
    id: "creative-designer",
    name: "Creative Designer",
    category: "Portfolio",
    tagline: "Asymmetric studio grid with bold typographic contrast",
  },
  {
    id: "student-fresher",
    name: "Student / Fresher",
    category: "Early Career",
    tagline: "Education, projects, and technical skills prioritized up top",
  },
  {
    id: "software-engineer",
    name: "Software Engineer",
    category: "Technical",
    tagline: "Monospace stack tags, GitHub links, and impact bullets",
  },
  {
    id: "corporate",
    name: "Corporate",
    category: "Enterprise",
    tagline: "Formal left-rail accent and conservative section cadence",
  },
  {
    id: "academic",
    name: "Academic",
    category: "Research",
    tagline: "CV-inspired layout for publications, honors, and degrees",
  },
  {
    id: "elegant",
    name: "Elegant",
    category: "Refined",
    tagline: "Centered hairline dividers and classic proportions",
  },
  {
    id: "two-column",
    name: "Two Column",
    category: "Compact",
    tagline: "High-density sidebar for skills, education, and credentials",
  },
  {
    id: "premium-dark",
    name: "Premium Dark",
    category: "Signature",
    tagline: "Deep obsidian #0C0C0C sheet with ice-blue & silver ink",
  },
];

/** Strictly monochromatic Steel Grey / Charcoal / Ice Blue / Silver swatches */
export const ACCENT_SWATCHES = [
  { name: "Deep Charcoal", hex: "#171717" },
  { name: "Obsidian Black", hex: "#0C0C0C" },
  { name: "Steel Slate", hex: "#454B54" },
  { name: "Steel Grey", hex: "#646973" },
  { name: "Arctic Steel", hex: "#4E5F6E" },
  { name: "Ice Slate", hex: "#5C7182" },
  { name: "Frost Blue", hex: "#7E94A6" },
  { name: "Ice Blue", hex: "#BBCCD7" },
  { name: "Soft Silver", hex: "#D7E2EA" },
];
