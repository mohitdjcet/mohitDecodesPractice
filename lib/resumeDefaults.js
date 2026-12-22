import { FRESHER_RESUME_SAMPLES } from "./resumeSamplesFresher.js";
import { EXPERIENCED_RESUME_SAMPLES } from "./resumeSamplesExperienced.js";

export const RESUME_TEMPLATES = [
  {
    id: "novo-tech",
    name: "Novo Tech Split",
    desc: "2-Col · Split Card Header, Gold Node & Skill Card",
    cols: 2,
    badge: "Popular",
    atsTag: "ATS",
  },
  {
    id: "modern-indigo",
    name: "Novo Modern Timeline",
    desc: "2-Col · Monogram Header, Vertical Contact & Timeline Rings",
    cols: 2,
    badge: "Popular",
    atsTag: "ATS",
  },
  {
    id: "teal-header",
    name: "Novo Creative Banner",
    desc: "2-Col · Dark Slate Header, Ice Contact Bar & Skill Pills",
    cols: 2,
    badge: "Popular",
    atsTag: "ATS",
  },
  {
    id: "sidebar-two-col",
    name: "Novo Skill-Based",
    desc: "2-Col · Full-Height Dark Sidebar & Clean Pills",
    cols: 2,
    badge: null,
    atsTag: "ATS",
  },
  {
    id: "novo-functional",
    name: "Novo Functional",
    desc: "2-Col · Contrast Header Card & Sky-Blue Skill Pills",
    cols: 2,
    badge: null,
    atsTag: "ATS",
  },
  {
    id: "classic-serif",
    name: "Novo Executive",
    desc: "1-Col · Authority Bio, Warm Contact Bar & Clean Metrics",
    cols: 1,
    badge: "Popular",
    atsTag: "ATS",
  },
  {
    id: "compact-mono",
    name: "Novo IT & Developer",
    desc: "1-Col · Top Stack Pill Tags & Circular Timeline Nodes",
    cols: 1,
    badge: null,
    atsTag: "ATS",
  },
  {
    id: "minimal-academic",
    name: "Novo College Academic",
    desc: "2-Col · Double-Rule Section Framing & GPA Highlight",
    cols: 2,
    badge: null,
    atsTag: "ATS",
  },
];

export const RESUME_ACCENTS = [
  { id: "slate", name: "Novo Slate", hex: "#263340" },
  { id: "teal", name: "Novo Teal", hex: "#2d8a8a" },
  { id: "navy", name: "Steel Navy", hex: "#1e3a5f" },
  { id: "indigo", name: "Royal Indigo", hex: "#4338ca" },
  { id: "violet", name: "Muted Purple", hex: "#6d28d9" },
  { id: "amber", name: "Executive Bronze", hex: "#9a5b13" },
  { id: "crimson", name: "Crimson", hex: "#9f1239" },
];

export const DEFAULT_SECTION_ORDER = [
  "summary",
  "experience",
  "projects",
  "skills",
  "education",
  "achievements",
];

export const SECTION_LABELS = {
  summary: "Professional Summary",
  experience: "Work Experience",
  projects: "Featured Projects",
  skills: "Technical Skills",
  education: "Education",
  achievements: "Certifications & Achievements",
};

export const SAMPLE_PRESETS = {
  fullstack: {
    personal: {
      fullName: "Aarav Sharma",
      headline: "Full-Stack Software Engineer (MERN · Next.js · GenAI)",
      email: "aarav.sharma@example.com",
      phone: "+91 98765 43210",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/aarav-sharma",
      github: "github.com/aarav-dev",
      website: "aarav.dev",
      summary:
        "Full-Stack Engineer with 3+ years of experience building high-throughput React, Next.js, and Node.js applications. Reduced edge API latency by 45% and shipped AI-powered workflows serving 80K+ monthly learners.",
    },
    experience: [
      {
        id: "exp-1",
        company: "Paytm Payments Tech",
        role: "Software Engineer II",
        location: "Noida · Hybrid",
        period: "Jun 2024 – Present",
        tech: "React 19 · Next.js · Node.js · Redis",
        bullets:
          "Architected micro-frontend checkout flows reducing page load LCP by 38% across 1.2M+ monthly mobile sessions.\nBuilt streaming Server-Sent Events (SSE) GenAI support assistant cutting ticket resolution time by 42%.\nMentored 4 junior developers on TypeScript strictness, unit testing, and web vitals optimization.",
      },
      {
        id: "exp-2",
        company: "Flipkart Seller Hub",
        role: "Frontend Engineer",
        location: "Bengaluru",
        period: "Jul 2022 – May 2024",
        tech: "JavaScript · Redux Toolkit · Webpack",
        bullets:
          "Delivered real-time catalog analytics tables handling 50K+ SKUs cleanly via windowed virtualization.\nCut bundle JavaScript payload by 29% through route-level code splitting and tree shaking.",
      },
    ],
    projects: [
      {
        id: "proj-1",
        title: "Browser Coding Practice Lab (10,200+ Challenges)",
        liveUrl: "practice.mohitdecodes.in",
        repoUrl: "github.com/aarav-dev/practice-lab",
        period: "2026",
        tech: "Next.js · CodeMirror · Web Workers · Pyodide WASM",
        bullets:
          "Engineered zero-backend sandboxed JS/React/Python/Java execution using Web Workers, Sucrase & WebAssembly.\nScaled catalog to 10,200 static problem payloads served under 45ms globally on Cloudflare Edge CDN.",
      },
      {
        id: "proj-2",
        title: "DevPulse AI — Streaming Code Review & Docs Copilot",
        liveUrl: "devpulse-ai.vercel.app",
        repoUrl: "github.com/aarav-dev/devpulse-ai",
        period: "2025",
        tech: "Next.js 16 · LangGraph · PostgreSQL pgvector · SSE",
        bullets:
          "Implemented hybrid BM25 + pgvector semantic retrieval improving PR review accuracy by 31% across 40K LOC repos.\nReduced LLM inference cost by 48% using tiered routing and prompt caching.",
      },
    ],
    skills: {
      languages: "JavaScript (ES2024), TypeScript, Python, SQL, HTML5, CSS3",
      frameworks: "React 19, Next.js 16, Node.js, Express, Tailwind CSS, Redux Toolkit",
      databases: "PostgreSQL, Supabase, MongoDB, Redis, Cloudflare D1 / R2",
      tools: "Git, Docker, Playwright, Chrome DevTools, Vercel, Cloudflare Pages",
    },
    education: [
      {
        id: "edu-1",
        degree: "B.Tech in Computer Science & Engineering",
        school: "Delhi Technological University (DTU)",
        location: "New Delhi",
        period: "2018 – 2022",
        score: "CGPA: 8.8 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-1",
        title: "500+ Problems Solved · MohitDecodes Practice Lab",
        date: "2026",
        detail: "Ranked Top 1% across JS Polyfills, React Machine Coding, and DSA.",
      },
      {
        id: "ach-2",
        title: "AWS Certified Developer – Associate",
        date: "2024",
        detail: "Designed serverless APIs, CloudFront CDN rules, and IAM least-privilege policies.",
      },
    ],
  },
  fresher: {
    personal: {
      fullName: "Priya Verma",
      headline: "Aspiring Frontend & React Developer",
      email: "priya.verma@example.com",
      phone: "+91 91234 56789",
      location: "Pune, India",
      linkedin: "linkedin.com/in/priya-verma",
      github: "github.com/priya-codes",
      website: "priyaverma.vercel.app",
      summary:
        "Computer Science graduate passionate about responsive React interfaces, clean JavaScript architecture, and DSA. Built 5 full-stack MERN/Next.js projects and solved 300+ coding interview challenges.",
    },
    experience: [
      {
        id: "exp-f1",
        company: "Zomato Campus Tech Fellowship",
        role: "Frontend Intern",
        location: "Remote",
        period: "Jan 2026 – May 2026",
        tech: "React · Tailwind CSS · REST APIs",
        bullets:
          "Implemented accessible order-tracking timeline UI achieving 100 Lighthouse Accessibility score.\nReduced unnecessary component re-renders by 35% using memoization and debounced search.",
      },
    ],
    projects: [
      {
        id: "proj-f1",
        title: "Real-Time FinTech Expense & Split Dashboard",
        liveUrl: "split-app.vercel.app",
        repoUrl: "github.com/priya-codes/split-app",
        period: "2026",
        tech: "Next.js · Supabase · Tailwind CSS",
        bullets:
          "Built instant bill-splitting, CSV export, and JWT/RLS auth supporting 500+ beta testers.\nAdded dark/light theme persistence and 0px mobile horizontal overflow across 375px screens.",
      },
      {
        id: "proj-f2",
        title: "SyncBoard — Offline-First React Kanban Workspace",
        liveUrl: "syncboard-ui.vercel.app",
        repoUrl: "github.com/priya-codes/syncboard",
        period: "2025",
        tech: "React 19 · TypeScript · IndexedDB · Drag & Drop",
        bullets:
          "Engineered keyboard-accessible drag-and-drop columns syncing smoothly across offline/online reconnects.\nOptimized initial load time under 650ms with 99/100 Lighthouse Performance score.",
      },
    ],
    skills: {
      languages: "JavaScript, TypeScript, C++, SQL, HTML5, CSS3",
      frameworks: "React, Next.js, Node.js, Express, Tailwind CSS",
      databases: "MongoDB, PostgreSQL, Supabase",
      tools: "Git, GitHub, Figma, Postman, VS Code",
    },
    education: [
      {
        id: "edu-f1",
        degree: "B.E. Information Technology",
        school: "Pune Institute of Computer Technology (PICT)",
        location: "Pune",
        period: "2022 – 2026",
        score: "CGPA: 9.1 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f1",
        title: "Winner · Smart India Hackathon Internal Round",
        date: "2025",
        detail: "Built low-bandwidth civic grievance web app in 36 hours.",
      },
      {
        id: "ach-f2",
        title: "300+ Coding Challenges Solved · 99 Lighthouse Score",
        date: "2026",
        detail: "Completed Frontend Machine Coding, JS Polyfills, and React state-management tracks.",
      },
    ],
  },
};

export const RESUME_SAMPLE_LIBRARY = [
  {
    id: "free-fullstack",
    category: "free",
    isFree: true,
    roleTag: "Full-Stack MERN + GenAI",
    yoe: "3+ YOE · Free Starter",
    recommendedTemplate: "novo-tech",
    recommendedAccent: "teal",
    resume: SAMPLE_PRESETS.fullstack,
  },
  {
    id: "free-fresher",
    category: "free",
    isFree: true,
    roleTag: "Frontend React Fresher",
    yoe: "Fresher · Free Starter",
    recommendedTemplate: "teal-header",
    recommendedAccent: "teal",
    resume: SAMPLE_PRESETS.fresher,
  },
  ...FRESHER_RESUME_SAMPLES,
  ...EXPERIENCED_RESUME_SAMPLES,
];

export function isResumeSampleLocked(sample, leadProfile) {
  if (!sample || sample.isFree || leadProfile) return false;
  return true;
}

export function createEmptyResume() {
  return {
    personal: {
      fullName: "",
      headline: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      website: "",
      summary: "",
    },
    experience: [
      {
        id: "exp-1",
        company: "",
        role: "",
        location: "",
        period: "",
        tech: "",
        bullets: "",
      },
    ],
    projects: [
      {
        id: "proj-1",
        title: "",
        liveUrl: "",
        repoUrl: "",
        period: "",
        tech: "",
        bullets: "",
      },
    ],
    skills: {
      languages: "",
      frameworks: "",
      databases: "",
      tools: "",
    },
    education: [
      {
        id: "edu-1",
        degree: "",
        school: "",
        location: "",
        period: "",
        score: "",
      },
    ],
    achievements: [],
  };
}

export function evaluateAtsReadiness(resume) {
  const checks = [];
  const p = resume?.personal || {};

  const hasContact = Boolean(p.fullName?.trim() && p.email?.trim() && p.phone?.trim());
  checks.push({
    label: "Complete contact details (Name, Email, Phone)",
    passed: hasContact,
    pts: 15,
  });

  const hasLinks = Boolean(p.github?.trim() || p.linkedin?.trim() || p.website?.trim());
  checks.push({
    label: "Developer links included (GitHub / LinkedIn / Portfolio)",
    passed: hasLinks,
    pts: 10,
  });

  const sumWords = (p.summary || "").trim().split(/\s+/).filter(Boolean).length;
  checks.push({
    label: "Concise Summary (15–65 words recommended)",
    passed: sumWords >= 15 && sumWords <= 75,
    pts: 15,
  });

  const expBullets = (resume?.experience || [])
    .map((e) => e.bullets || "")
    .join("\n")
    .split("\n")
    .filter((l) => l.trim().length > 5);
  const projBullets = (resume?.projects || [])
    .map((pr) => pr.bullets || "")
    .join("\n")
    .split("\n")
    .filter((l) => l.trim().length > 5);
  const allBullets = [...expBullets, ...projBullets];

  checks.push({
    label: "At least 3 detailed Experience/Project bullet points",
    passed: allBullets.length >= 3,
    pts: 20,
  });

  const hasMetrics = allBullets.some((b) => /\d+[%+KMBmsx]?|\₹|\$/i.test(b));
  checks.push({
    label: "Quantified impact metrics used (%, ms, K+, users)",
    passed: hasMetrics,
    pts: 20,
  });

  const actionVerbs =
    /\b(built|architected|designed|led|reduced|increased|optimized|implemented|shipped|scaled|automated|engineered|delivered|mentored|created|cut|launched|managed|spearheaded|authored|pioneered|streamlined|migrated|integrated|established|trained)\b/i;
  const hasActionVerbs = allBullets.some((b) => actionVerbs.test(b));
  checks.push({
    label: "Strong engineering action verbs (Built, Reduced, Scaled...)",
    passed: hasActionVerbs,
    pts: 10,
  });

  const skillText = Object.values(resume?.skills || {}).join(" ").trim();
  const skillTokens = skillText.split(/[,|·\n]+/).filter((s) => s.trim().length > 0);
  checks.push({
    label: "Categorized skills (at least 6 technical keywords)",
    passed: skillTokens.length >= 6,
    pts: 10,
  });

  const score = checks.reduce((acc, c) => acc + (c.passed ? c.pts : 0), 0);
  return { score, checks };
}
