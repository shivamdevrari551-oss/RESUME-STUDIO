import { DEFAULT_SECTION_ORDER, ResumeData } from "@/types/resume";

export const SAMPLE_RESUME: ResumeData = {
  template: "modern-professional",
  accentColor: "#171717",
  customization: {
    accentColor: "#171717",
    fontFamily: "sans",
    fontSize: "standard",
    writingStyle: "impact",
    headingStyle: "uppercase",
    pageSize: "A4",
    layout: "split",
  },
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  hiddenSections: [],
  personal: {
    fullName: "Shivam Devrari",
    jobTitle: "Senior Product Engineer",
    email: "shivam.devrari@example.com",
    phone: "+1 (415) 890-3412",
    location: "San Francisco, CA",
    website: "shivamdevrari.dev",
    linkedin: "linkedin.com/in/shivamdevrari",
    github: "github.com/shivamdevrari",
  },
  summary:
    "Product-minded full-stack engineer with 6+ years of experience designing high-throughput web applications, design systems, and developer tools. Proven track record of cutting page load times by 45% and leading cross-functional launches from zero to 200k+ monthly active users.",
  experience: [
    {
      id: "exp-1",
      role: "Senior Frontend Engineer",
      company: "Linearity Cloud",
      location: "San Francisco, CA",
      startDate: "2023",
      endDate: "Present",
      current: true,
      highlights:
        "Architected a real-time collaborative canvas in Next.js and WebSockets serving 85k daily users.\nReduced bundle size by 38% via route-level code splitting and React Server Components.\nMentored 4 engineers and established accessible UI component standards (WCAG AA).",
    },
    {
      id: "exp-2",
      role: "Software Engineer",
      company: "PulsePay",
      location: "New York, NY",
      startDate: "2020",
      endDate: "2023",
      current: false,
      highlights:
        "Built merchant analytics dashboards processing $120M+ in annual transaction volume.\nDesigned an automated invoice PDF pipeline that cut support tickets by 27%.\nPartnered with product design to ship a unified Tailwind design token library.",
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "B.S. in Computer Science",
      school: "University of California, Berkeley",
      location: "Berkeley, CA",
      startDate: "2016",
      endDate: "2020",
      gpa: "3.85 / 4.0",
      details: "Coursework: Distributed Systems, Human-Computer Interaction, Algorithms.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Veloce UI",
      role: "Creator & Maintainer",
      link: "github.com/shivamdevrari/veloce-ui",
      techStack: "TypeScript, React, Tailwind CSS",
      description:
        "Open-source accessible component primitives with 3.2k GitHub stars and zero runtime CSS overhead.",
    },
    {
      id: "proj-2",
      name: "QueryLens",
      role: "Lead Developer",
      link: "querylens.app",
      techStack: "Next.js, PostgreSQL, WebAssembly",
      description:
        "Interactive SQL execution plan visualizer that helps developers diagnose slow queries in seconds.",
    },
  ],
  skills: [
    {
      id: "skill-1",
      category: "Languages & Frameworks",
      items: "TypeScript, JavaScript, React, Next.js, Node.js, Python, SQL",
    },
    {
      id: "skill-2",
      category: "UI & Styling",
      items: "Tailwind CSS, Design Systems, WCAG Accessibility, Framer Motion, CSS Grid",
    },
    {
      id: "skill-3",
      category: "Infrastructure & Tools",
      items: "PostgreSQL, Redis, Docker, GitHub Actions, Vercel, Playwright",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      year: "2024",
      credentialId: "AWS-SAA-90421",
    },
  ],
  achievements: [
    {
      id: "ach-1",
      title: "Winner, FinTech Systems Hackathon",
      year: "2023",
      description:
        "Led a 3-person team to 1st place among 140 teams by building a sub-50ms ledger reconciliation engine.",
    },
  ],
};

export const EMPTY_RESUME: ResumeData = {
  template: "modern-professional",
  accentColor: "#171717",
  customization: {
    accentColor: "#171717",
    fontFamily: "sans",
    fontSize: "standard",
    writingStyle: "impact",
    headingStyle: "uppercase",
    pageSize: "A4",
    layout: "split",
  },
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  hiddenSections: [],
  personal: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
  },
  summary: "",
  experience: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
  achievements: [],
};
