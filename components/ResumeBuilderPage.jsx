"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  FiArrowDown,
  FiArrowLeft,
  FiArrowUp,
  FiAward,
  FiCheckCircle,
  FiDownload,
  FiEye,
  FiEyeOff,
  FiFileText,
  FiLayers,
  FiLock,
  FiPlus,
  FiPrinter,
  FiRefreshCw,
  FiSearch,
  FiSliders,
  FiTrash2,
  FiUnlock,
  FiUpload,
  FiUsers,
  FiXCircle,
} from "react-icons/fi";
import Navbar from "@/components/Navbar";
import LeadAuthModal from "@/components/LeadAuthModal";
import ResumePreviewSheet from "@/components/ResumePreviewSheet";
import {
  DEFAULT_PRACTICE_STATE,
  loadPracticeState,
  savePracticeState,
  syncCloudProgressIfLoggedIn,
} from "@/lib/practiceStore";
import {
  DEFAULT_SECTION_ORDER,
  RESUME_ACCENTS,
  RESUME_SAMPLE_LIBRARY,
  RESUME_TEMPLATES,
  SAMPLE_PRESETS,
  SECTION_LABELS,
  createEmptyResume,
  evaluateAtsReadiness,
  isResumeSampleLocked,
} from "@/lib/resumeDefaults";

const STORAGE_KEY = "md_resume_builder_v1";

const DEFAULT_PREFS = {
  templateId: "novo-tech",
  accentId: "teal",
  fontStyle: "sans",
  density: "balanced",
  sectionOrder: DEFAULT_SECTION_ORDER,
  hiddenSections: {},
};

/** Renders a miniature visual wireframe reflecting each NovoResume template layout. */
function TemplateCardThumb({ templateId, accentHex = "#2d8a8a", heightClass = "h-28" }) {
  const darkSlate = "#1e2d3d";
  const softIce = "#e6eef5";

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-lg border border-slate-200/80 bg-white p-1.5 shadow-inner text-left select-none`}
    >
      {/* Novo Tech Split: split header card + tinted right sidebar + gold dot */}
      {templateId === "novo-tech" && (
        <div className="flex h-full flex-col gap-1">
          <div className="flex h-6 gap-1">
            <div
              className="flex-[1.3] rounded p-1 flex flex-col justify-center gap-0.5"
              style={{ backgroundColor: darkSlate }}
            >
              <div className="h-1 w-9 rounded-full bg-white/90" />
              <div className="h-0.5 w-6 rounded-full" style={{ backgroundColor: accentHex }} />
            </div>
            <div className="flex-1 rounded bg-slate-100 p-1 flex flex-col justify-center gap-0.5">
              <div className="h-0.5 w-full rounded-full bg-slate-300" />
              <div className="h-0.5 w-3/4 rounded-full bg-slate-300" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-[1.4fr_1fr] gap-1">
            <div className="space-y-1 p-0.5">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                <div className="h-1 w-10 rounded-full bg-slate-700" />
              </div>
              <div className="h-0.5 w-full rounded-full bg-slate-200" />
              <div className="h-0.5 w-4/5 rounded-full bg-slate-200" />
              <div className="flex items-center gap-1 pt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" />
                <div className="h-1 w-8 rounded-full bg-slate-600" />
              </div>
              <div className="h-0.5 w-full rounded-full bg-slate-200" />
            </div>
            <div className="rounded p-1 space-y-1" style={{ backgroundColor: "#eef2f6" }}>
              <div className="h-1 w-7 rounded-full" style={{ backgroundColor: accentHex }} />
              <div className="flex flex-wrap gap-0.5">
                <span className="h-1.5 w-4 rounded-sm" style={{ backgroundColor: accentHex }} />
                <span className="h-1.5 w-5 rounded-sm" style={{ backgroundColor: accentHex }} />
                <span className="h-1.5 w-4 rounded-sm" style={{ backgroundColor: accentHex }} />
              </div>
              <div className="h-0.5 w-full rounded-full bg-slate-300" />
            </div>
          </div>
        </div>
      )}

      {/* Novo Modern Timeline: clean monogram square + hollow rings */}
      {templateId === "modern-indigo" && (
        <div className="flex h-full flex-col gap-1 p-0.5">
          <div className="flex items-center gap-1.5 border-b border-slate-200 pb-1">
            <div
              className="h-4 w-4 rounded flex items-center justify-center text-[6px] font-bold text-white shrink-0"
              style={{ backgroundColor: accentHex }}
            >
              MK
            </div>
            <div className="flex-1 space-y-0.5">
              <div className="h-1.5 w-12 rounded-full bg-slate-800" />
              <div className="h-0.5 w-16 rounded-full bg-slate-300" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-[1.5fr_1fr] gap-1.5">
            <div className="space-y-1 border-r border-slate-100 pr-1">
              <div className="flex items-center gap-1">
                <span
                  className="h-1.5 w-1.5 rounded-full border shrink-0 bg-white"
                  style={{ borderColor: accentHex }}
                />
                <div className="h-1 w-9 rounded-full bg-slate-700" />
              </div>
              <div className="h-0.5 w-full rounded-full bg-slate-200" />
              <div className="flex items-center gap-1 pt-0.5">
                <span
                  className="h-1.5 w-1.5 rounded-full border shrink-0 bg-white"
                  style={{ borderColor: accentHex }}
                />
                <div className="h-1 w-8 rounded-full bg-slate-600" />
              </div>
              <div className="h-0.5 w-5/6 rounded-full bg-slate-200" />
            </div>
            <div className="space-y-1">
              <div className="h-1 w-6 rounded-full" style={{ backgroundColor: accentHex }} />
              <div className="flex flex-wrap gap-0.5">
                <span className="h-1.5 w-5 rounded-full bg-slate-200" />
                <span className="h-1.5 w-4 rounded-full bg-slate-200" />
                <span className="h-1.5 w-6 rounded-full bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Novo Creative Banner: dark slate full-width banner + ice-blue contact strip */}
      {templateId === "teal-header" && (
        <div className="flex h-full flex-col overflow-hidden rounded">
          <div className="p-1.5 flex items-center gap-1.5" style={{ backgroundColor: darkSlate }}>
            <div
              className="h-3.5 w-3.5 rounded-sm flex items-center justify-center text-[5px] font-bold text-white"
              style={{ backgroundColor: accentHex }}
            >
              MK
            </div>
            <div className="space-y-0.5">
              <div className="h-1.5 w-11 rounded-full bg-white" />
              <div className="h-0.5 w-8 rounded-full bg-slate-300" />
            </div>
          </div>
          <div className="px-1.5 py-0.5 flex gap-1" style={{ backgroundColor: softIce }}>
            <div className="h-0.5 w-6 rounded-full bg-slate-500" />
            <div className="h-0.5 w-6 rounded-full bg-slate-500" />
          </div>
          <div className="grid flex-1 grid-cols-[1.4fr_1fr] gap-1.5 p-1">
            <div className="space-y-1">
              <div className="h-1 w-8 rounded-full" style={{ backgroundColor: accentHex }} />
              <div className="h-0.5 w-full rounded-full bg-slate-200" />
              <div className="h-0.5 w-4/5 rounded-full bg-slate-200" />
            </div>
            <div className="space-y-1">
              <div className="h-1 w-6 rounded-full bg-slate-700" />
              <div className="flex flex-wrap gap-0.5">
                <span className="h-1.5 w-5 rounded" style={{ backgroundColor: darkSlate }} />
                <span className="h-1.5 w-4 rounded" style={{ backgroundColor: darkSlate }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Novo Skill-Based: full-height dark left sidebar + white right content */}
      {templateId === "sidebar-two-col" && (
        <div className="grid h-full grid-cols-[1fr_1.65fr] overflow-hidden rounded">
          <div className="p-1.5 space-y-1.5" style={{ backgroundColor: darkSlate }}>
            <div className="mx-auto h-4 w-4 rounded-full border border-white/40 bg-white/15" />
            <div className="h-1 w-8 mx-auto rounded-full bg-white/85" />
            <div className="space-y-0.5 pt-1">
              <div className="h-1.5 w-full rounded bg-white/90" />
              <div className="h-1.5 w-4/5 rounded bg-white/80" />
              <div className="h-1.5 w-3/4 rounded bg-white/70" />
            </div>
          </div>
          <div className="p-1.5 space-y-1 bg-white">
            <div className="h-1 w-10 rounded-full" style={{ backgroundColor: accentHex }} />
            <div className="h-0.5 w-full rounded-full bg-slate-200" />
            <div className="h-0.5 w-5/6 rounded-full bg-slate-200" />
            <div className="h-1 w-9 rounded-full pt-0.5 bg-slate-700" />
            <div className="h-0.5 w-full rounded-full bg-slate-200" />
          </div>
        </div>
      )}

      {/* Novo Functional: contrast rounded banner + sky-blue pills */}
      {templateId === "novo-functional" && (
        <div className="flex h-full flex-col gap-1 p-0.5">
          <div
            className="rounded-md p-1.5 flex items-center justify-between"
            style={{ backgroundColor: accentHex }}
          >
            <div className="space-y-0.5">
              <div className="h-1.5 w-11 rounded-full bg-white" />
              <div className="h-0.5 w-8 rounded-full bg-white/75" />
            </div>
            <div className="h-3 w-6 rounded bg-white/20" />
          </div>
          <div className="flex flex-wrap gap-0.5 px-0.5">
            <span className="h-1.5 w-6 rounded-full bg-sky-100 border border-sky-300" />
            <span className="h-1.5 w-5 rounded-full bg-sky-100 border border-sky-300" />
            <span className="h-1.5 w-7 rounded-full bg-sky-100 border border-sky-300" />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1 px-0.5 pt-0.5">
            <div className="space-y-0.5">
              <div className="h-1 w-8 rounded-full bg-slate-700" />
              <div className="h-0.5 w-full rounded-full bg-slate-200" />
            </div>
            <div className="space-y-0.5">
              <div className="h-1 w-8 rounded-full bg-slate-700" />
              <div className="h-0.5 w-full rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      )}

      {/* Novo Executive: classic single-col warm strip + rule dividers */}
      {templateId === "classic-serif" && (
        <div className="flex h-full flex-col gap-1 p-0.5">
          <div className="space-y-0.5 text-center">
            <div className="h-1.5 w-14 mx-auto rounded-full bg-slate-800" />
            <div className="h-0.5 w-10 mx-auto rounded-full" style={{ backgroundColor: accentHex }} />
          </div>
          <div className="rounded px-1.5 py-0.5 flex justify-center gap-1" style={{ backgroundColor: "#f7f6f4" }}>
            <div className="h-0.5 w-5 rounded-full bg-slate-400" />
            <div className="h-0.5 w-5 rounded-full bg-slate-400" />
            <div className="h-0.5 w-5 rounded-full bg-slate-400" />
          </div>
          <div className="space-y-1 pt-0.5">
            <div className="border-b border-slate-300 pb-0.5">
              <div className="h-1 w-10 rounded-full bg-slate-700" />
            </div>
            <div className="h-0.5 w-full rounded-full bg-slate-200" />
            <div className="h-0.5 w-11/12 rounded-full bg-slate-200" />
            <div className="h-0.5 w-4/5 rounded-full bg-slate-200" />
          </div>
        </div>
      )}

      {/* Novo IT & Developer: top accent bar + dense bordered skill chips */}
      {templateId === "compact-mono" && (
        <div
          className="flex h-full flex-col gap-1 border-t-[3px] p-1"
          style={{ borderTopColor: accentHex }}
        >
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-12 rounded-full bg-slate-800" />
            <div className="h-1 w-7 rounded bg-slate-200" />
          </div>
          <div className="flex flex-wrap gap-0.5">
            <span className="h-1.5 w-5 rounded-sm border border-slate-300 bg-slate-50" />
            <span className="h-1.5 w-6 rounded-sm border border-slate-300 bg-slate-50" />
            <span className="h-1.5 w-4 rounded-sm border border-slate-300 bg-slate-50" />
          </div>
          <div className="space-y-1 pt-0.5">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accentHex }} />
              <div className="h-1 w-10 rounded-full bg-slate-700" />
            </div>
            <div className="h-0.5 w-full rounded-full bg-slate-200" />
            <div className="h-0.5 w-5/6 rounded-full bg-slate-200" />
          </div>
        </div>
      )}

      {/* Novo College Academic: double-rule centered academic header */}
      {templateId === "minimal-academic" && (
        <div className="flex h-full flex-col gap-1 p-1">
          <div className="border-y border-slate-400 py-1 text-center space-y-0.5">
            <div className="h-1.5 w-12 mx-auto rounded-full bg-slate-800" />
            <div className="h-0.5 w-16 mx-auto rounded-full bg-slate-400" />
          </div>
          <div className="space-y-1 pt-0.5">
            <div className="border-b border-double border-slate-300 pb-0.5">
              <div className="h-1 w-9 rounded-full" style={{ backgroundColor: accentHex }} />
            </div>
            <div className="h-0.5 w-full rounded-full bg-slate-200" />
            <div className="h-0.5 w-11/12 rounded-full bg-slate-200" />
            <div className="h-0.5 w-4/5 rounded-full bg-slate-200" />
          </div>
        </div>
      )}
    </div>
  );
}

const JD_TECH_KEYWORDS = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "Python",
  "Django",
  "FastAPI",
  "Java",
  "Spring Boot",
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Kubernetes",
  "AWS",
  "Cloudflare",
  "GraphQL",
  "REST",
  "Tailwind",
  "Redux",
  "CI/CD",
  "Git",
  "Microservices",
  "System Design",
  "Playwright",
  "GenAI",
  "LLM",
  "RAG",
  "Linux",
];

function evaluateJdKeywordMatch(jdText, resumeObj) {
  const rawJd = String(jdText || "").trim();
  if (!rawJd) return null;
  const jdLower = rawJd.toLowerCase();
  const resumeBlob = JSON.stringify(resumeObj || {}).toLowerCase();
  const detected = JD_TECH_KEYWORDS.filter((kw) => jdLower.includes(kw.toLowerCase()));
  if (detected.length === 0) return { score: 0, matched: [], missing: [] };
  const matched = detected.filter((kw) => resumeBlob.includes(kw.toLowerCase()));
  const missing = detected.filter((kw) => !resumeBlob.includes(kw.toLowerCase()));
  return {
    score: Math.round((matched.length / detected.length) * 100),
    matched,
    missing,
  };
}

export default function ResumeBuilderPage() {
  const [practiceState, setPracticeState] = useState(DEFAULT_PRACTICE_STATE);
  const [resume, setResume] = useState(SAMPLE_PRESETS.fullstack);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [activeTab, setActiveTab] = useState("personal");
  const [mobileView, setMobileView] = useState("edit"); // edit | design | preview
  const [importError, setImportError] = useState("");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingSampleId, setPendingSampleId] = useState(null);
  const [sampleSearch, setSampleSearch] = useState("");
  const [sampleCategory, setSampleCategory] = useState("all"); // all | free | fresher | experienced
  const [sampleTemplateFilter, setSampleTemplateFilter] = useState("all");
  const [activeSampleId, setActiveSampleId] = useState("free-fullstack");
  const [targetJdText, setTargetJdText] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    async function init() {
      const local = loadPracticeState();
      if (!active) return;
      setPracticeState(local);
      let hasLocalResume = false;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.resume) {
            setResume(parsed.resume);
            hasLocalResume = true;
          }
          if (parsed?.prefs) setPrefs({ ...DEFAULT_PREFS, ...parsed.prefs });
        }
      } catch {
        // ignore storage errors
      }
      const synced = await syncCloudProgressIfLoggedIn(local);
      if (!active) return;
      setPracticeState(synced);
      if (!hasLocalResume && Array.isArray(synced?.resumesJson) && synced.resumesJson[0]?.resume) {
        setResume(synced.resumesJson[0].resume);
        if (synced.resumesJson[0].prefs) {
          setPrefs({ ...DEFAULT_PREFS, ...synced.resumesJson[0].prefs });
        }
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  function persist(nextResume, nextPrefs = prefs) {
    setResume(nextResume);
    setPrefs(nextPrefs);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ resume: nextResume, prefs: nextPrefs })
      );
      if (practiceState?.leadProfile) {
        const nextState = {
          ...practiceState,
          resumesJson: [
            {
              id: "primary",
              name: nextResume?.personal?.fullName || "Primary Resume",
              resume: nextResume,
              prefs: nextPrefs,
              updatedAt: new Date().toISOString(),
            },
          ],
        };
        setPracticeState(nextState);
        savePracticeState(nextState);
      }
    } catch {
      // ignore storage quota errors
    }
  }

  function updatePersonal(field, val) {
    persist({ ...resume, personal: { ...resume.personal, [field]: val } });
  }

  function updateSkill(field, val) {
    persist({ ...resume, skills: { ...resume.skills, [field]: val } });
  }

  function addArrayItem(key, blankItem) {
    const nextList = [...(resume[key] || []), { ...blankItem, id: `${key}-${Date.now()}` }];
    persist({ ...resume, [key]: nextList });
  }

  function updateArrayItem(key, idx, field, val) {
    const nextList = (resume[key] || []).map((item, i) =>
      i === idx ? { ...item, [field]: val } : item
    );
    persist({ ...resume, [key]: nextList });
  }

  function removeArrayItem(key, idx) {
    const nextList = (resume[key] || []).filter((_, i) => i !== idx);
    persist({ ...resume, [key]: nextList });
  }

  function moveArrayItem(key, idx, dir) {
    const arr = [...(resume[key] || [])];
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    persist({ ...resume, [key]: arr });
  }

  function moveSection(idx, dir) {
    const order = [...(prefs.sectionOrder || DEFAULT_SECTION_ORDER)];
    const target = idx + dir;
    if (target < 0 || target >= order.length) return;
    [order[idx], order[target]] = [order[target], order[idx]];
    persist(resume, { ...prefs, sectionOrder: order });
  }

  function toggleSectionHidden(secKey) {
    const nextHidden = { ...prefs.hiddenSections, [secKey]: !prefs.hiddenSections?.[secKey] };
    persist(resume, { ...prefs, hiddenSections: nextHidden });
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify({ resume, prefs }, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(resume.personal?.fullName || "resume").toLowerCase().replace(/\s+/g, "-")}-ats-resume.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleImportJson(e) {
    setImportError("");
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        const importedResume = parsed.resume || (parsed.personal ? parsed : null);
        if (!importedResume) throw new Error("Invalid resume JSON structure.");
        persist(importedResume, parsed.prefs ? { ...DEFAULT_PREFS, ...parsed.prefs } : prefs);
      } catch (err) {
        setImportError(err?.message || "Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  const ats = useMemo(() => evaluateAtsReadiness(resume), [resume]);
  const jdMatch = useMemo(() => evaluateJdKeywordMatch(targetJdText, resume), [targetJdText, resume]);
  const isUnlocked = Boolean(practiceState.leadProfile);

  const sampleCounts = useMemo(() => {
    return {
      all: RESUME_SAMPLE_LIBRARY.length,
      free: RESUME_SAMPLE_LIBRARY.filter((s) => s.isFree).length,
      fresher: RESUME_SAMPLE_LIBRARY.filter((s) => s.category === "fresher").length,
      experienced: RESUME_SAMPLE_LIBRARY.filter((s) => s.category === "experienced").length,
    };
  }, []);

  const filteredSamples = useMemo(() => {
    const q = sampleSearch.trim().toLowerCase();
    return RESUME_SAMPLE_LIBRARY.filter((s) => {
      if (sampleCategory === "free" && !s.isFree) return false;
      if (sampleCategory === "fresher" && s.category !== "fresher") return false;
      if (sampleCategory === "experienced" && s.category !== "experienced") return false;
      if (sampleTemplateFilter !== "all" && s.recommendedTemplate !== sampleTemplateFilter) {
        return false;
      }
      if (q) {
        const p = s.resume?.personal || {};
        const skills = Object.values(s.resume?.skills || {}).join(" ");
        const companies = (s.resume?.experience || []).map((e) => e.company).join(" ");
        const haystack = `${s.roleTag} ${s.yoe} ${p.fullName} ${p.headline} ${companies} ${skills}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [sampleSearch, sampleCategory, sampleTemplateFilter]);

  function applySamplePreset(sample) {
    if (!sample) return;
    if (isResumeSampleLocked(sample, practiceState.leadProfile)) {
      setPendingSampleId(sample.id);
      setAuthModalOpen(true);
      return;
    }
    const nextPrefs = {
      ...prefs,
      templateId: sample.recommendedTemplate || prefs.templateId,
      accentId: sample.recommendedAccent || prefs.accentId,
    };
    setActiveSampleId(sample.id);
    persist(sample.resume, nextPrefs);
  }

  function handleAuthComplete(nextState) {
    setPracticeState(nextState);
    setAuthModalOpen(false);
    if (!nextState?.leadProfile) {
      setPendingSampleId(null);
      return;
    }
    if (pendingSampleId) {
      const target = RESUME_SAMPLE_LIBRARY.find((s) => s.id === pendingSampleId);
      if (target) {
        const nextPrefs = {
          ...prefs,
          templateId: target.recommendedTemplate || prefs.templateId,
          accentId: target.recommendedAccent || prefs.accentId,
        };
        setActiveSampleId(target.id);
        persist(target.resume, nextPrefs);
      }
      setPendingSampleId(null);
    }
  }

  const editorTabs = [
    { id: "samples", label: `Samples (${sampleCounts.all})` },
    { id: "personal", label: "Personal" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "achievements", label: "Awards" },
    { id: "design", label: "Templates & Design" },
    { id: "ats", label: `ATS Score (${ats.score}%)` },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background w-full max-w-full overflow-x-clip">
      <div className="no-print">
        <Navbar
          solvedCount={(practiceState.solvedIds || []).length}
          leadProfile={practiceState.leadProfile}
          onOpenAuth={() => setAuthModalOpen(true)}
          totalProblems={10200}
        />
      </div>

      {/* Top Resume Builder Toolbar */}
      <div className="no-print border-b border-border bg-surface px-3 sm:px-6 py-2.5">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover shrink-0"
            >
              <FiArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Catalog</span>
            </Link>

            <div className="flex items-center gap-2">
              <FiFileText className="h-4 w-4 text-violet-500 shrink-0" />
              <h1 className="font-heading text-sm sm:text-base font-bold text-foreground">
                ATS Resume Builder
              </h1>
              <span className="hidden md:inline-block rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-500">
                {isUnlocked ? "All 52 Samples Unlocked" : "2 Free · 50 Login Samples"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab("samples");
                setMobileView("edit");
              }}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                activeTab === "samples"
                  ? "border-violet-500 bg-violet-500/15 text-violet-600 dark:text-violet-300"
                  : "border-violet-500/35 bg-violet-500/10 text-violet-600 dark:text-violet-300 hover:bg-violet-500/20"
              }`}
            >
              <FiUsers className="h-3.5 w-3.5" />
              <span>Samples ({sampleCounts.all})</span>
            </button>
            <button
              type="button"
              onClick={() => applySamplePreset(RESUME_SAMPLE_LIBRARY[0])}
              className="rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover cursor-pointer"
            >
              Full-Stack Sample
            </button>
            <button
              type="button"
              onClick={() => applySamplePreset(RESUME_SAMPLE_LIBRARY[1])}
              className="hidden sm:inline-block rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover cursor-pointer"
            >
              Fresher Sample
            </button>
            <button
              type="button"
              onClick={() => persist(createEmptyResume())}
              title="Reset Blank Resume"
              className="rounded-xl border border-border bg-surface-muted p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-semibold text-muted hover:text-rose-500 cursor-pointer inline-flex items-center gap-1"
            >
              <FiRefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="hidden md:inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground cursor-pointer"
            >
              <FiUpload className="h-3.5 w-3.5" />
              <span>Import JSON</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground cursor-pointer"
            >
              <FiDownload className="h-3.5 w-3.5" />
              <span>JSON</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
            >
              <FiPrinter className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
        {importError && (
          <p className="mx-auto max-w-[1600px] mt-1 text-xs text-rose-500">{importError}</p>
        )}
      </div>

      {/* Mobile Switcher */}
      <div className="no-print lg:hidden flex border-b border-border bg-surface-muted px-3 py-2 gap-1.5">
        {[
          { id: "edit", label: "Edit Content" },
          { id: "design", label: "Templates & ATS" },
          { id: "preview", label: "A4 Preview" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setMobileView(tab.id);
              if (tab.id === "design" && activeTab !== "design" && activeTab !== "ats") {
                setActiveTab("design");
              } else if (tab.id === "edit" && (activeTab === "design" || activeTab === "ats")) {
                setActiveTab("personal");
              }
            }}
            className={`flex-1 rounded-lg py-1.5 text-xs font-semibold cursor-pointer ${
              mobileView === tab.id ? "bg-violet-600 text-white" : "bg-surface text-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 mx-auto w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 min-w-0">
        {/* LEFT PANE: Interactive Form & Design Controls */}
        <section
          className={`no-print lg:col-span-5 border-r border-border bg-surface flex-col min-w-0 ${
            mobileView === "preview" ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Section Navigation Pills */}
          <div className="border-b border-border bg-surface-muted/60 px-3 py-2 flex gap-1.5 overflow-x-auto">
            {editorTabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors shrink-0 ${
                    active
                      ? "bg-violet-600 text-white"
                      : "bg-surface border border-border text-muted hover:text-foreground"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {/* SAMPLE LIBRARY (2 FREE + 20 FRESHER + 30 EXPERIENCED LOGIN-GATED) */}
            {activeTab === "samples" && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-violet-500/35 bg-gradient-to-br from-violet-500/[0.08] via-surface to-emerald-500/[0.06] p-4 space-y-3 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-heading text-base font-bold text-foreground">
                          Premium ATS Resume Library ({sampleCounts.all})
                        </h2>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-600 dark:text-emerald-300">
                          <FiCheckCircle className="h-3 w-3" />
                          52/52 · 100% ATS Verified
                        </span>
                      </div>
                      <p className="text-xs text-muted mt-1">
                        {isUnlocked
                          ? `All ${sampleCounts.fresher} Fresher & ${sampleCounts.experienced} Experienced role samples unlocked with quantified impact bullets & NovoResume layouts.`
                          : `2 rich starter samples free · Sign in once (100% free) to unlock ${sampleCounts.fresher} Fresher + ${sampleCounts.experienced} Experienced recruiter-tested samples.`}
                      </p>
                    </div>
                    {!isUnlocked && (
                      <button
                        type="button"
                        onClick={() => setAuthModalOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
                      >
                        <FiUnlock className="h-3.5 w-3.5" />
                        <span>Unlock 50+ Samples Free</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2">
                    <div className="relative">
                      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted pointer-events-none" />
                      <input
                        type="search"
                        value={sampleSearch}
                        onChange={(e) => setSampleSearch(e.target.value)}
                        placeholder="Search role, company, or skill (GenAI, Paytm, Go, Fresher)..."
                        aria-label="Search resume samples"
                        className="w-full rounded-xl border border-border bg-surface pl-8 pr-3 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                    <select
                      aria-label="Filter samples by NovoResume layout"
                      value={sampleTemplateFilter}
                      onChange={(e) => setSampleTemplateFilter(e.target.value)}
                      className="rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-foreground focus:border-violet-500 focus:outline-none cursor-pointer"
                    >
                      <option value="all">All 8 Layouts</option>
                      {RESUME_TEMPLATES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: "all", label: `All (${sampleCounts.all})` },
                      { id: "free", label: `Free (${sampleCounts.free})` },
                      {
                        id: "fresher",
                        label: `Fresher (${sampleCounts.fresher})${isUnlocked ? "" : " 🔒"}`,
                      },
                      {
                        id: "experienced",
                        label: `Experienced (${sampleCounts.experienced})${isUnlocked ? "" : " 🔒"}`,
                      },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setSampleCategory(pill.id)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold border cursor-pointer transition-colors ${
                          sampleCategory === pill.id
                            ? "border-violet-500 bg-violet-600 text-white"
                            : "border-border bg-surface text-muted hover:text-foreground"
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                  {filteredSamples.length === 0 ? (
                    <div className="rounded-xl border border-border bg-surface-muted/50 p-6 text-center text-xs text-muted">
                      No matching resume samples. Try clearing your search or layout filter.
                    </div>
                  ) : (
                    filteredSamples.map((sample) => {
                      const locked = isResumeSampleLocked(sample, practiceState.leadProfile);
                      const isCurrent = activeSampleId === sample.id;
                      const tplName =
                        RESUME_TEMPLATES.find((t) => t.id === sample.recommendedTemplate)?.name ||
                        "Novo Tech Split";
                      const sampleAccentHex =
                        RESUME_ACCENTS.find((a) => a.id === sample.recommendedAccent)?.hex ||
                        "#2d8a8a";
                      const atsScore = evaluateAtsReadiness(sample.resume).score;
                      const primaryCompany = sample.resume?.experience?.[0]?.company;
                      const expCount = (sample.resume?.experience || []).length;
                      const projCount = (sample.resume?.projects || []).length;
                      const topSkills = [
                        ...(sample.resume?.skills?.languages || "").split(","),
                        ...(sample.resume?.skills?.frameworks || "").split(","),
                      ]
                        .map((s) => s.trim())
                        .filter(Boolean)
                        .slice(0, 4);
                      const impactLine =
                        (sample.resume?.experience?.[0]?.bullets || "")
                          .split("\n")
                          .find((l) => l.trim().length > 0) ||
                        sample.resume?.personal?.summary ||
                        "";

                      return (
                        <div
                          key={sample.id}
                          className={`group rounded-2xl border p-3.5 transition-all ${
                            isCurrent
                              ? "border-violet-500 bg-violet-500/[0.08] ring-2 ring-violet-500/20 shadow-sm"
                              : "border-border bg-surface hover:border-violet-500/45 hover:shadow-sm"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {/* Left Live Visual Mini Resume Card */}
                            <div className="relative w-[76px] sm:w-[84px] shrink-0">
                              <TemplateCardThumb
                                templateId={sample.recommendedTemplate || "novo-tech"}
                                accentHex={sampleAccentHex}
                                heightClass="h-24"
                              />
                              <span className="absolute top-1 left-1 rounded bg-emerald-600 px-1 py-[1px] text-[8px] font-extrabold uppercase text-white shadow-sm">
                                ATS
                              </span>
                              <span className="absolute bottom-1 right-1 rounded bg-slate-900/80 px-1 py-[1px] text-[8px] font-bold text-white">
                                PDF
                              </span>
                            </div>

                            {/* Right Candidate Details, Impact & ATS Badges */}
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <div className="flex flex-wrap items-center gap-1">
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${
                                      sample.category === "fresher"
                                        ? "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300"
                                        : sample.category === "experienced"
                                          ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
                                          : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                                    }`}
                                  >
                                    {sample.yoe}
                                  </span>
                                  <span className="rounded-md border border-border bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold text-foreground/80">
                                    {tplName}
                                  </span>
                                  <span className="inline-flex items-center gap-0.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-600 dark:text-emerald-300">
                                    <FiCheckCircle className="h-2.5 w-2.5" />
                                    {atsScore}% ATS
                                  </span>
                                </div>

                                {locked ? (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-300 shrink-0">
                                    <FiLock className="h-2.5 w-2.5" />
                                    Login Free
                                  </span>
                                ) : sample.isFree ? (
                                  <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-300 shrink-0">
                                    FREE
                                  </span>
                                ) : null}
                              </div>

                              <div>
                                <h3 className="font-heading text-sm font-bold text-foreground truncate">
                                  {sample.roleTag} · {sample.resume.personal.fullName}
                                </h3>
                                <p className="text-[11px] text-muted truncate mt-0.5">
                                  {primaryCompany ? `${primaryCompany} · ` : ""}
                                  {expCount} Role{expCount === 1 ? "" : "s"} · {projCount} Project
                                  {projCount === 1 ? "" : "s"} · {sample.resume.personal.headline}
                                </p>
                              </div>

                              {topSkills.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                  {topSkills.map((sk) => (
                                    <span
                                      key={sk}
                                      className="rounded border border-border bg-surface-muted/80 px-1.5 py-0.5 text-[10px] font-medium text-foreground/85"
                                    >
                                      {sk}
                                    </span>
                                  ))}
                                </div>
                              )}

                              {impactLine && (
                                <p className="text-[11px] text-muted/90 line-clamp-1 italic">
                                  &ldquo;{impactLine}&rdquo;
                                </p>
                              )}

                              <div className="pt-0.5 flex items-center justify-between gap-2">
                                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                                  <FiAward className="h-3 w-3" />
                                  ATS-parsed & quantified
                                </span>
                                <button
                                  type="button"
                                  onClick={() => applySamplePreset(sample)}
                                  className={`ml-auto shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                                    locked
                                      ? "border border-amber-500/35 bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25"
                                      : isCurrent
                                        ? "bg-emerald-600 text-white shadow-sm"
                                        : "bg-violet-600 text-white hover:opacity-95 shadow-sm"
                                  }`}
                                >
                                  {locked
                                    ? "Unlock & Load"
                                    : isCurrent
                                      ? "Loaded ✓"
                                      : "Use Sample"}
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* PERSONAL DETAILS */}
            {activeTab === "personal" && (
              <div className="space-y-3">
                <h2 className="font-heading text-base font-bold text-foreground">
                  Personal & Contact Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">Full Name</label>
                    <input
                      type="text"
                      value={resume.personal.fullName}
                      onChange={(e) => updatePersonal("fullName", e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">Role / Headline</label>
                    <input
                      type="text"
                      value={resume.personal.headline}
                      onChange={(e) => updatePersonal("headline", e.target.value)}
                      placeholder="Full-Stack Software Engineer"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">Email ID</label>
                    <input
                      type="email"
                      value={resume.personal.email}
                      onChange={(e) => updatePersonal("email", e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={resume.personal.phone}
                      onChange={(e) => updatePersonal("phone", e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">Location</label>
                    <input
                      type="text"
                      value={resume.personal.location}
                      onChange={(e) => updatePersonal("location", e.target.value)}
                      placeholder="Bengaluru, India"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">Portfolio / Website</label>
                    <input
                      type="text"
                      value={resume.personal.website}
                      onChange={(e) => updatePersonal("website", e.target.value)}
                      placeholder="mohitdecodes.in"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={resume.personal.linkedin}
                      onChange={(e) => updatePersonal("linkedin", e.target.value)}
                      placeholder="linkedin.com/in/username"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-muted mb-1">GitHub URL</label>
                    <input
                      type="text"
                      value={resume.personal.github}
                      onChange={(e) => updatePersonal("github", e.target.value)}
                      placeholder="github.com/username"
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted mb-1">
                    Career Summary (15–65 words recommended for ATS)
                  </label>
                  <textarea
                    rows={4}
                    value={resume.personal.summary}
                    onChange={(e) => updatePersonal("summary", e.target.value)}
                    placeholder="Highlight years of experience, core stack, and measurable impact..."
                    className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                  />
                </div>
              </div>
            )}

            {/* WORK EXPERIENCE */}
            {activeTab === "experience" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-base font-bold text-foreground">Work Experience</h2>
                  <button
                    type="button"
                    onClick={() =>
                      addArrayItem("experience", {
                        company: "",
                        role: "",
                        location: "",
                        period: "",
                        tech: "",
                        bullets: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <FiPlus className="h-3.5 w-3.5" />
                    <span>Add Role</span>
                  </button>
                </div>

                {(resume.experience || []).map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-border bg-surface-muted/60 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-violet-500">
                        Role #{idx + 1}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveArrayItem("experience", idx, -1)}
                          aria-label="Move role up"
                          className="p-1 text-muted hover:text-foreground cursor-pointer"
                        >
                          <FiArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveArrayItem("experience", idx, 1)}
                          aria-label="Move role down"
                          className="p-1 text-muted hover:text-foreground cursor-pointer"
                        >
                          <FiArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeArrayItem("experience", idx)}
                          aria-label="Delete role"
                          className="p-1 text-muted hover:text-rose-500 cursor-pointer"
                        >
                          <FiTrash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => updateArrayItem("experience", idx, "role", e.target.value)}
                        placeholder="Role Title (e.g. Software Engineer)"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateArrayItem("experience", idx, "company", e.target.value)}
                        placeholder="Company Name"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => updateArrayItem("experience", idx, "location", e.target.value)}
                        placeholder="Location (e.g. Noida · Hybrid)"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) => updateArrayItem("experience", idx, "period", e.target.value)}
                        placeholder="Period (e.g. Jul 2023 – Present)"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                    </div>
                    <input
                      type="text"
                      value={exp.tech}
                      onChange={(e) => updateArrayItem("experience", idx, "tech", e.target.value)}
                      placeholder="Tech Stack (e.g. React · Next.js · Node.js)"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                    />
                    <textarea
                      rows={4}
                      value={exp.bullets}
                      onChange={(e) => updateArrayItem("experience", idx, "bullets", e.target.value)}
                      placeholder="One achievement bullet per line (include numbers like %, ms, users)..."
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* PROJECTS */}
            {activeTab === "projects" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-base font-bold text-foreground">Featured Projects</h2>
                  <button
                    type="button"
                    onClick={() =>
                      addArrayItem("projects", {
                        title: "",
                        liveUrl: "",
                        repoUrl: "",
                        period: "",
                        tech: "",
                        bullets: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <FiPlus className="h-3.5 w-3.5" />
                    <span>Add Project</span>
                  </button>
                </div>

                {(resume.projects || []).map((pr, idx) => (
                  <div
                    key={pr.id}
                    className="rounded-2xl border border-border bg-surface-muted/60 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-violet-500">Project #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeArrayItem("projects", idx)}
                        aria-label="Delete project"
                        className="p-1 text-muted hover:text-rose-500 cursor-pointer"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={pr.title}
                        onChange={(e) => updateArrayItem("projects", idx, "title", e.target.value)}
                        placeholder="Project Title"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={pr.period}
                        onChange={(e) => updateArrayItem("projects", idx, "period", e.target.value)}
                        placeholder="Year / Date"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={pr.liveUrl}
                        onChange={(e) => updateArrayItem("projects", idx, "liveUrl", e.target.value)}
                        placeholder="Live Demo URL"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={pr.repoUrl}
                        onChange={(e) => updateArrayItem("projects", idx, "repoUrl", e.target.value)}
                        placeholder="GitHub Repo URL"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                    </div>
                    <input
                      type="text"
                      value={pr.tech}
                      onChange={(e) => updateArrayItem("projects", idx, "tech", e.target.value)}
                      placeholder="Tech Used (e.g. Next.js · Supabase · Tailwind)"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                    />
                    <textarea
                      rows={3}
                      value={pr.bullets}
                      onChange={(e) => updateArrayItem("projects", idx, "bullets", e.target.value)}
                      placeholder="Key engineering highlights (one line per bullet)..."
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* SKILLS */}
            {activeTab === "skills" && (
              <div className="space-y-3">
                <h2 className="font-heading text-base font-bold text-foreground">
                  Technical Skills (Comma Separated)
                </h2>
                {[
                  ["languages", "Programming Languages", "JavaScript, TypeScript, Python, SQL, C++"],
                  ["frameworks", "Frameworks & Libraries", "React 19, Next.js 16, Node.js, Tailwind CSS"],
                  ["databases", "Databases & Cloud", "PostgreSQL, Supabase, MongoDB, Redis, Cloudflare"],
                  ["tools", "Tools & Methodologies", "Git, Docker, Playwright, Chrome DevTools, CI/CD"],
                ].map(([field, label, ph]) => (
                  <div key={field}>
                    <label className="block text-xs font-semibold text-muted mb-1">{label}</label>
                    <input
                      type="text"
                      value={resume.skills[field] || ""}
                      onChange={(e) => updateSkill(field, e.target.value)}
                      placeholder={ph}
                      className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* EDUCATION */}
            {activeTab === "education" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-base font-bold text-foreground">Education</h2>
                  <button
                    type="button"
                    onClick={() =>
                      addArrayItem("education", {
                        degree: "",
                        school: "",
                        location: "",
                        period: "",
                        score: "",
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <FiPlus className="h-3.5 w-3.5" />
                    <span>Add Degree</span>
                  </button>
                </div>

                {(resume.education || []).map((ed, idx) => (
                  <div
                    key={ed.id}
                    className="rounded-2xl border border-border bg-surface-muted/60 p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-violet-500">Education #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeArrayItem("education", idx)}
                        className="p-1 text-muted hover:text-rose-500 cursor-pointer"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={ed.degree}
                      onChange={(e) => updateArrayItem("education", idx, "degree", e.target.value)}
                      placeholder="Degree (e.g. B.Tech Computer Science)"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                    />
                    <input
                      type="text"
                      value={ed.school}
                      onChange={(e) => updateArrayItem("education", idx, "school", e.target.value)}
                      placeholder="College / University"
                      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={ed.location}
                        onChange={(e) => updateArrayItem("education", idx, "location", e.target.value)}
                        placeholder="City"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={ed.period}
                        onChange={(e) => updateArrayItem("education", idx, "period", e.target.value)}
                        placeholder="2020 – 2024"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                      <input
                        type="text"
                        value={ed.score}
                        onChange={(e) => updateArrayItem("education", idx, "score", e.target.value)}
                        placeholder="CGPA: 8.8"
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CERTIFICATIONS & ACHIEVEMENTS */}
            {activeTab === "achievements" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-base font-bold text-foreground">
                    Certifications & Achievements
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      addArrayItem("achievements", { title: "", date: "", detail: "" })
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    <FiPlus className="h-3.5 w-3.5" />
                    <span>Add Entry</span>
                  </button>
                </div>

                {(resume.achievements || []).length === 0 ? (
                  <p className="text-xs text-muted">
                    Add certifications, hackathon wins, open-source merges, or coding ranks.
                  </p>
                ) : (
                  resume.achievements.map((a, idx) => (
                    <div
                      key={a.id}
                      className="rounded-2xl border border-border bg-surface-muted/60 p-4 space-y-2.5"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-violet-500">Item #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => removeArrayItem("achievements", idx)}
                          className="p-1 text-muted hover:text-rose-500 cursor-pointer"
                        >
                          <FiTrash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={a.title}
                          onChange={(e) => updateArrayItem("achievements", idx, "title", e.target.value)}
                          placeholder="Award or Certificate Title"
                          className="sm:col-span-2 rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                        />
                        <input
                          type="text"
                          value={a.date}
                          onChange={(e) => updateArrayItem("achievements", idx, "date", e.target.value)}
                          placeholder="Year"
                          className="rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                        />
                      </div>
                      <input
                        type="text"
                        value={a.detail}
                        onChange={(e) => updateArrayItem("achievements", idx, "detail", e.target.value)}
                        placeholder="Short one-line impact description"
                        className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs sm:text-sm text-foreground"
                      />
                    </div>
                  ))
                )}
              </div>
            )}

            {/* DESIGN, TEMPLATES & SECTION REORDERING */}
            {activeTab === "design" && (
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="inline-flex items-center gap-1.5 font-heading text-base font-bold text-foreground">
                      <FiLayers className="h-4 w-4 text-violet-500" />
                      <span>Choose NovoResume-Style ATS Template (8 Layouts)</span>
                    </h2>
                    <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-500">
                      ATS + PDF Ready
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {RESUME_TEMPLATES.map((tpl) => {
                      const active = prefs.templateId === tpl.id;
                      const currentAccent =
                        RESUME_ACCENTS.find((a) => a.id === prefs.accentId)?.hex || "#2d8a8a";
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => persist(resume, { ...prefs, templateId: tpl.id })}
                          className={`group relative flex flex-col rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                            active
                              ? "border-violet-500 bg-violet-600/12 ring-2 ring-violet-500/25"
                              : "border-border bg-surface-muted/60 hover:border-violet-500/45 hover:bg-surface-muted"
                          }`}
                        >
                          <div className="relative w-full">
                            <TemplateCardThumb templateId={tpl.id} accentHex={currentAccent} />
                            <span className="absolute top-1.5 left-1.5 rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                              {tpl.atsTag || "ATS"}
                            </span>
                            {tpl.badge && (
                              <span className="absolute top-1.5 right-1.5 rounded bg-violet-600 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-sm">
                                {tpl.badge}
                              </span>
                            )}
                            <span className="absolute bottom-1.5 left-1.5 rounded bg-slate-900/80 px-1.5 py-0.5 text-[9px] font-bold text-white">
                              PDF
                            </span>
                            {active && (
                              <span className="absolute bottom-1.5 right-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-[9px] font-bold text-white shadow">
                                ✓
                              </span>
                            )}
                          </div>
                          <div className="mt-2 font-bold text-xs sm:text-sm text-foreground leading-tight">
                            {tpl.name}
                          </div>
                          <div className="text-[11px] text-muted mt-0.5 line-clamp-2 leading-snug">
                            {tpl.desc}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <FiSliders className="h-3.5 w-3.5" />
                    <span>Accent Color, Typography & Spacing</span>
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {RESUME_ACCENTS.map((ac) => (
                      <button
                        key={ac.id}
                        type="button"
                        onClick={() => persist(resume, { ...prefs, accentId: ac.id })}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer ${
                          prefs.accentId === ac.id
                            ? "border-violet-500 bg-violet-500/10 text-foreground"
                            : "border-border bg-surface-muted text-muted"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: ac.hex }}
                        />
                        <span>{ac.name}</span>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1">
                        Font Family
                      </label>
                      <select
                        value={prefs.fontStyle}
                        onChange={(e) =>
                          persist(resume, { ...prefs, fontStyle: e.target.value })
                        }
                        className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground"
                      >
                        <option value="sans">Modern Sans (Inter)</option>
                        <option value="serif">Executive Serif</option>
                        <option value="mono">Developer Mono Accent</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted mb-1">
                        Page Density
                      </label>
                      <select
                        value={prefs.density}
                        onChange={(e) => persist(resume, { ...prefs, density: e.target.value })}
                        className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground"
                      >
                        <option value="compact">Compact (Fits Dense 1-Page)</option>
                        <option value="balanced">Balanced (Recommended)</option>
                        <option value="spacious">Spacious</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                    Reorder or Hide Sections
                  </h3>
                  <div className="space-y-1.5">
                    {(prefs.sectionOrder || DEFAULT_SECTION_ORDER).map((secKey, idx) => {
                      const isHidden = Boolean(prefs.hiddenSections?.[secKey]);
                      return (
                        <div
                          key={secKey}
                          className="flex items-center justify-between rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs"
                        >
                          <span className={isHidden ? "text-muted line-through" : "font-semibold text-foreground"}>
                            {SECTION_LABELS[secKey]}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => moveSection(idx, -1)}
                              aria-label={`Move ${secKey} up`}
                              className="p-1 text-muted hover:text-foreground cursor-pointer"
                            >
                              <FiArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSection(idx, 1)}
                              aria-label={`Move ${secKey} down`}
                              className="p-1 text-muted hover:text-foreground cursor-pointer"
                            >
                              <FiArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleSectionHidden(secKey)}
                              aria-label={`Toggle visibility for ${secKey}`}
                              className="p-1 text-muted hover:text-violet-500 cursor-pointer"
                            >
                              {isHidden ? (
                                <FiEyeOff className="h-3.5 w-3.5 text-rose-400" />
                              ) : (
                                <FiEye className="h-3.5 w-3.5 text-emerald-500" />
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ATS READINESS CHECKLIST */}
            {activeTab === "ats" && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-violet-500">
                      Live ATS Readiness Score
                    </p>
                    <p className="font-heading text-3xl font-extrabold text-foreground mt-0.5">
                      {ats.score}%
                    </p>
                  </div>
                  <FiAward className="h-10 w-10 text-violet-500" />
                </div>

                <div className="space-y-2">
                  {ats.checks.map((c, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start justify-between gap-2 rounded-xl border p-3 text-xs ${
                        c.passed
                          ? "border-emerald-500/30 bg-emerald-500/10"
                          : "border-amber-500/30 bg-amber-500/10"
                      }`}
                    >
                      <div className="flex items-start gap-2 font-medium text-foreground">
                        {c.passed ? (
                          <FiCheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        ) : (
                          <FiXCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                        )}
                        <span>{c.label}</span>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-muted shrink-0">
                        +{c.pts}
                      </span>
                    </div>
                  ))}
                </div>

                {/* JOB DESCRIPTION KEYWORD MATCHER */}
                <div className="rounded-2xl border border-border bg-surface-muted/60 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-foreground">
                        Job Description (JD) Keyword Matcher
                      </h3>
                      <p className="text-[11px] text-muted">
                        Paste any target role JD to spot missing ATS skills instantly.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setTargetJdText(
                          "Looking for a Full-Stack Engineer proficient in React, Next.js, TypeScript, Node.js, PostgreSQL, Redis, Docker, CI/CD, System Design, and GenAI / LLM integration."
                        )
                      }
                      className="rounded-lg border border-violet-500/35 bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-600 dark:text-violet-300 hover:bg-violet-500/20 cursor-pointer"
                    >
                      Load Sample JD
                    </button>
                  </div>

                  <textarea
                    rows={3}
                    value={targetJdText}
                    onChange={(e) => setTargetJdText(e.target.value)}
                    placeholder="Paste job requirements (e.g. React, TypeScript, Python, AWS, Docker, PostgreSQL, Redis)..."
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                  />

                  {jdMatch && (
                    <div className="space-y-2.5 pt-1">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-muted">JD Keyword Match</span>
                        <span
                          className={
                            jdMatch.score >= 75
                              ? "text-emerald-500"
                              : jdMatch.score >= 45
                                ? "text-amber-500"
                                : "text-rose-500"
                          }
                        >
                          {jdMatch.score}% ({jdMatch.matched.length} /{" "}
                          {jdMatch.matched.length + jdMatch.missing.length})
                        </span>
                      </div>

                      {jdMatch.matched.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {jdMatch.matched.map((kw) => (
                            <span
                              key={kw}
                              className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300"
                            >
                              ✓ {kw}
                            </span>
                          ))}
                        </div>
                      )}

                      {jdMatch.missing.length > 0 && (
                        <div className="space-y-1">
                          <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                            Missing Skills (click to add to Tools/Skills):
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {jdMatch.missing.map((kw) => (
                              <button
                                key={kw}
                                type="button"
                                onClick={() => {
                                  const prevTools = (resume?.skills?.tools || "").trim();
                                  updateSkill("tools", prevTools ? `${prevTools}, ${kw}` : kw);
                                }}
                                className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                              >
                                + {kw}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT PANE: LIVE A4 PRINT PREVIEW */}
        <section
          className={`lg:col-span-7 bg-surface-muted/60 p-3 sm:p-6 overflow-x-auto overflow-y-auto ${
            mobileView === "preview" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="mx-auto max-w-[794px]">
            <div className="no-print mb-3 flex items-center justify-between text-xs text-muted">
              <span>Live A4 Resume Sheet ({RESUME_TEMPLATES.find((t) => t.id === prefs.templateId)?.name})</span>
              <span>ATS Score: <strong className="text-foreground">{ats.score}%</strong></span>
            </div>

            <ResumePreviewSheet
              resume={resume}
              templateId={prefs.templateId}
              accentId={prefs.accentId}
              fontStyle={prefs.fontStyle}
              density={prefs.density}
              sectionOrder={prefs.sectionOrder}
              hiddenSections={prefs.hiddenSections}
            />
          </div>
        </section>
      </div>

      {/* Editorial ATS Resume Optimization Guide (Hidden when printing A4 PDF) */}
      <section className="no-print mx-auto w-full max-w-[1600px] border-t border-border bg-background px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-muted">
          <div className="space-y-2">
            <h2 className="font-heading text-sm font-bold text-foreground">
              How ATS Resume Parsing Works
            </h2>
            <p className="leading-relaxed">
              Applicant Tracking Systems extract plain-text keywords, section headings, job titles,
              and quantified metrics from PDF resumes. Our 8 NovoResume-style layouts maintain clean
              DOM text order without hidden graphics or text boxes.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-sm font-bold text-foreground">
              Writing Quantified Engineering Bullets
            </h2>
            <p className="leading-relaxed">
              Follow the XYZ formula: <em>Accomplished X, measured by Y, by building Z</em>.
              Include concrete numbers like latency reductions (<code className="text-foreground">42%</code>),
              traffic scale (<code className="text-foreground">100K+ users</code>), and test coverage
              instead of vague task summaries.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-sm font-bold text-foreground">
              Match Your Target Job Description
            </h2>
            <p className="leading-relaxed">
              Open the <strong className="text-foreground">ATS Score</strong> tab and paste any job
              description into the JD Keyword Matcher to identify missing technical keywords and add
              relevant tools cleanly before exporting your crisp A4 PDF.
            </p>
          </div>
        </div>
      </section>

      <LeadAuthModal
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingSampleId(null);
        }}
        practiceState={practiceState}
        onAuthComplete={handleAuthComplete}
        solvedCount={practiceState.solvedIds?.length || 0}
        reason="resume-samples"
      />
    </div>
  );
}
