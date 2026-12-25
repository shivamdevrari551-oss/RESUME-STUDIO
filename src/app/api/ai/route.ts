import { NextRequest, NextResponse } from "next/server";

export type AiTaskMode =
  | "auto"
  | "summary"
  | "project"
  | "experience"
  | "education"
  | "grammar"
  | "improve"
  | "skills";

export interface StructuredAiSuggestion {
  targetSection:
    | "summary"
    | "experience"
    | "education"
    | "projects"
    | "skills";
  reply: string;
  summary?: string;
  experienceItem?: {
    role: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    highlights: string;
  };
  educationItem?: {
    degree: string;
    school: string;
    location: string;
    startDate: string;
    endDate: string;
    gpa: string;
    details: string;
  };
  projectItem?: {
    name: string;
    role: string;
    techStack: string;
    description: string;
  };
  skillsItems?: string;
  skillsCategory?: string;
}

interface AiRequestBody {
  mode: AiTaskMode;
  input: string;
  role?: string;
  structured?: boolean;
}

const PLAIN_SYSTEM_INSTRUCTION = `You are an expert executive resume editor.
The user may write in Hindi, Hinglish (Hindi in Latin script), or English.
Your task:
- Translate and transform ONLY the facts, tools, and experiences provided by the user into crisp, ATS-friendly, professional English resume copy.
- NEVER invent qualifications, degrees, companies, metrics, or achievements that the user did not mention.
- Return plain text only (no markdown code fences).`;

const STRUCTURED_SYSTEM_INSTRUCTION = `You are an expert executive resume architect.
The user may describe themselves, their education, projects, skills, or work experience in Hindi, Hinglish (Hindi in Latin script), or English.
Your job:
1. Convert ONLY the facts, tools, degrees, companies, and experiences explicitly mentioned by the user into crisp, professional, ATS-friendly English.
2. NEVER invent qualifications, degrees, companies, dates, metrics, or achievements. If a detail (like dates or company) is not mentioned, leave that string empty "".
3. Return ONLY valid JSON matching this exact shape (no markdown fences):
{
  "targetSection": "summary" | "experience" | "education" | "projects" | "skills",
  "reply": "Short 1-sentence note explaining what was generated.",
  "summary": "string (only if targetSection is summary)",
  "experienceItem": { "role": "", "company": "", "location": "", "startDate": "", "endDate": "", "highlights": "bullet 1\\nbullet 2" },
  "educationItem": { "degree": "", "school": "", "location": "", "startDate": "", "endDate": "", "gpa": "", "details": "" },
  "projectItem": { "name": "", "role": "", "techStack": "", "description": "" },
  "skillsCategory": "string (only if targetSection is skills)",
  "skillsItems": "comma, separated, skills (only if targetSection is skills)"
}`;

function normalizeHinglish(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  if (!cleaned) return "";
  const normalized = cleaned
    .replace(/\bmaine\b/gi, "I")
    .replace(/\bhumne\b/gi, "We")
    .replace(/\bmera naam\b/gi, "My name")
    .replace(/\bkaam kiya\b/gi, "worked")
    .replace(/\bkaam karta hoon\b/gi, "work")
    .replace(/\bbanaya\b/gi, "built")
    .replace(/\bbanayi\b/gi, "built")
    .replace(/\bseekha\b/gi, "learned")
    .replace(/\bsambhala\b/gi, "managed")
    .replace(/\bsudhara\b/gi, "improved")
    .replace(/\bpadhai ki\b/gi, "studied")
    .replace(/\bke saath\b/gi, "with")
    .replace(/\bpar\b/gi, "on")
    .replace(/\bmein\b/gi, "in")
    .replace(/\bme\b/gi, "in")
    .replace(/\baur\b/gi, "and");
  const cap = normalized.charAt(0).toUpperCase() + normalized.slice(1);
  return /[.!?]$/.test(cap) ? cap : `${cap}.`;
}

function localPlainFallback(mode: AiTaskMode, raw: string, role?: string): string {
  const sentence = normalizeHinglish(raw);
  if (!sentence) return "";
  switch (mode) {
    case "summary":
      return `${role ? `${role} with hands-on experience. ` : ""}${sentence}`;
    case "project":
      return `Designed and implemented ${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}`;
    case "skills":
      return Array.from(
        new Set(
          raw
            .split(/[,;\n]+/)
            .map((t) => t.trim())
            .filter(Boolean)
        )
      ).join(", ");
    case "improve":
      return sentence
        .replace(/^I built /i, "Engineered ")
        .replace(/^I worked on /i, "Delivered ")
        .replace(/^I managed /i, "Led ")
        .replace(/^We built /i, "Collaborated to build ");
    default:
      return sentence;
  }
}

function localStructuredFallback(
  mode: AiTaskMode,
  raw: string,
  role?: string
): StructuredAiSuggestion {
  const lower = raw.toLowerCase();
  let target: StructuredAiSuggestion["targetSection"] = "summary";
  if (mode === "experience") target = "experience";
  else if (mode === "education") target = "education";
  else if (mode === "project") target = "projects";
  else if (mode === "skills") target = "skills";
  else if (mode === "summary" || mode === "grammar" || mode === "improve")
    target = "summary";
  else {
    if (/(b\.tech|b\.s|b\.e|m\.tech|university|college|degree|cgpa|gpa|school)/i.test(lower)) {
      target = "education";
    } else if (/(project|app|website|built|banaya|github|prototype)/i.test(lower)) {
      target = "projects";
    } else if (/(company|intern|engineer|worked|experience|kaam kiya|job)/i.test(lower)) {
      target = "experience";
    } else if (/(skills|react|python|java|node|typescript|sql|docker)/i.test(lower) && raw.split(",").length >= 2) {
      target = "skills";
    }
  }

  const polished = localPlainFallback(mode === "auto" ? "improve" : mode, raw, role);

  if (target === "experience") {
    return {
      targetSection: "experience",
      reply: "Formatted your experience into professional resume bullets.",
      experienceItem: {
        role: role || "Software Engineer",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        highlights: polished,
      },
    };
  }
  if (target === "education") {
    return {
      targetSection: "education",
      reply: "Structured your education details into a clean resume entry.",
      educationItem: {
        degree: polished.replace(/\.$/, ""),
        school: "",
        location: "",
        startDate: "",
        endDate: "",
        gpa: "",
        details: "",
      },
    };
  }
  if (target === "projects") {
    return {
      targetSection: "projects",
      reply: "Generated a concise project description from your input.",
      projectItem: {
        name: "Featured Project",
        role: "Developer",
        techStack: "",
        description: polished,
      },
    };
  }
  if (target === "skills") {
    return {
      targetSection: "skills",
      reply: "Organized your skills into a clean comma-separated group.",
      skillsCategory: "Core Skills",
      skillsItems: localPlainFallback("skills", raw),
    };
  }

  return {
    targetSection: "summary",
    reply: "Polished your input into a professional English summary.",
    summary: polished,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AiRequestBody;
    const { mode = "auto", input, role, structured = false } = body;

    if (!input || !input.trim()) {
      return NextResponse.json(
        { error: "Please enter a description before generating." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const userPrompt = `Requested Section/Mode: ${mode}\nTarget Role: ${role || "Not specified"}\nUser Input:\n${input.trim()}`;

    if (geminiKey && geminiKey !== "your_gemini_api_key_here") {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: structured
                    ? STRUCTURED_SYSTEM_INSTRUCTION
                    : PLAIN_SYSTEM_INSTRUCTION,
                },
              ],
            },
            contents: [{ parts: [{ text: userPrompt }] }],
            generationConfig: {
              temperature: 0.25,
              maxOutputTokens: 600,
              ...(structured ? { responseMimeType: "application/json" } : {}),
            },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";

        if (text && structured) {
          try {
            const parsed = JSON.parse(text) as StructuredAiSuggestion;
            return NextResponse.json({
              structured: parsed,
              provider: "gemini",
            });
          } catch {
            // Fall through to local structured fallback if JSON parse fails
          }
        } else if (text) {
          return NextResponse.json({ suggestion: text, provider: "gemini" });
        }
      }
    }

    if (structured) {
      return NextResponse.json({
        structured: localStructuredFallback(mode, input, role),
        provider: "studio-local",
      });
    }

    return NextResponse.json({
      suggestion: localPlainFallback(mode, input, role),
      provider: "studio-local",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process AI request right now." },
      { status: 500 }
    );
  }
}
