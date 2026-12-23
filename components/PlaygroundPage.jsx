"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  FiAlignLeft,
  FiArrowLeft,
  FiBookOpen,
  FiCheckCircle,
  FiChevronDown,
  FiCode,
  FiDownload,
  FiEye,
  FiFilePlus,
  FiFolder,
  FiMonitor,
  FiPlay,
  FiRefreshCw,
  FiSearch,
  FiShare2,
  FiSliders,
  FiSmartphone,
  FiTerminal,
  FiTrash2,
  FiX,
  FiZap,
} from "react-icons/fi";
import Navbar from "@/components/Navbar";
import { useTheme } from "@/components/ThemeProvider";
import { DEFAULT_PRACTICE_STATE, loadPracticeState } from "@/lib/practiceStore";
import { PLAYGROUND_TEMPLATES, inferEditorLanguage } from "@/lib/playgroundTemplates";
import {
  buildPlaygroundPreviewSrcDoc,
  runLuaInBrowser,
  runPlaygroundWorker,
  runPythonWasm,
  runSqlWasm,
  runWandboxRemote,
} from "@/lib/runners/playgroundRunner";

const CodeMirrorEditor = dynamic(() => import("@/components/CodeMirrorEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[300px] items-center justify-center bg-surface text-xs text-muted">
      Loading multi-language editor...
    </div>
  ),
});

const STORAGE_KEY = "md_playground_saved_v1";

const LANG_ICON_META = {
  react: { short: "JSX", bg: "#0284c7" },
  "react-ts": { short: "TSX", bg: "#2563eb" },
  web: { short: "WEB", bg: "#ea580c" },
  tailwind: { short: "TW", bg: "#06b6d4" },
  vue: { short: "VUE", bg: "#10b981" },
  alpine: { short: "ALP", bg: "#0f766e" },
  javascript: { short: "JS", bg: "#eab308", fg: "#09090b" },
  typescript: { short: "TS", bg: "#2563eb" },
  python: { short: "PY", bg: "#3b82f6" },
  sql: { short: "SQL", bg: "#6366f1" },
  lua: { short: "LUA", bg: "#1d4ed8" },
  cpp: { short: "C++", bg: "#0369a1" },
  c: { short: "C", bg: "#475569" },
  java: { short: "JAVA", bg: "#dc2626" },
  go: { short: "GO", bg: "#0891b2" },
  rust: { short: "RS", bg: "#c2410c" },
  php: { short: "PHP", bg: "#4f46e5" },
};

const WIKI_CHEATSHEET = {
  python: {
    title: "Python 3 (Pyodide WASM) — Syntax & STDIN",
    stdin: "Mohit\n3\n10 20 30",
    snippet: `name = input().strip()\nn = int(input())\nnums = list(map(int, input().split()))\nprint(f"Hello {name}, sum({n}) = {sum(nums)}")`,
    notes: "Use standard input() to read lines from the STDIN box cleanly in browser WebAssembly.",
  },
  javascript: {
    title: "JavaScript (ES2024 Web Worker) — Syntax & STDIN",
    stdin: "Mohit\n4 7 9",
    snippet: `const name = readline();\nconst nums = readline().split(" ").map(Number);\nconst total = nums.reduce((a, b) => a + b, 0);\nconsole.log(\`Hi \${name}, Sum = \${total}\`);`,
    notes: "Use readline() or prompt() inside the Worker to read STDIN line-by-line cleanly.",
  },
  typescript: {
    title: "TypeScript 5 (Sucrase + Worker) — Syntax & STDIN",
    stdin: "Mohit\n5",
    snippet: `const user: string = readline() || "Dev";\nconst count: number = Number(readline() || 3);\nconsole.log({ user, squares: Array.from({ length: count }, (_, i) => (i + 1) ** 2) });`,
    notes: "Strips TypeScript types instantly with Sucrase and executes safely in an isolated Web Worker.",
  },
  java: {
    title: "Java 22 (JDK) — Scanner STDIN & Collections",
    stdin: "Mohit\n4 9 12",
    snippet: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String name = sc.hasNextLine() ? sc.nextLine() : "Dev";\n        System.out.println("Hello " + name + " from Java 22!");\n    }\n}`,
    notes: "Define public class Main with main(String[] args); Scanner(System.in) reads STDIN lines.",
  },
  cpp: {
    title: "C++ 20 (GCC 13) — Fast I/O & STL",
    stdin: "5\n10 20 30 40 50",
    snippet: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n; cin >> n;\n    long long sum = 0;\n    for (int i = 0, x; i < n && (cin >> x); i++) sum += x;\n    cout << "C++ Sum = " << sum << "\\n";\n    return 0;\n}`,
    notes: "Standard STL headers (<vector>, <algorithm>, <unordered_map>) and STDIN work cleanly.",
  },
  sql: {
    title: "SQLite 3 WASM — Tables & Analytics Queries",
    stdin: "",
    snippet: `CREATE TABLE cohort (id INTEGER, track TEXT, fee INTEGER);\nINSERT INTO cohort VALUES (1, 'MERN + GenAI', 199), (2, 'System Design', 199);\nSELECT track, COUNT(*) AS students, SUM(fee) AS total_inr FROM cohort GROUP BY track;`,
    notes: "Renders interactive result tables directly below OUTPUT cleanly in WebAssembly.",
  },
};

function loadSavedTemplates() {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function PlaygroundPage() {
  const { theme } = useTheme();
  const [practiceState, setPracticeState] = useState(DEFAULT_PRACTICE_STATE);

  const [templateId, setTemplateId] = useState("react");
  const [savedByTemplate, setSavedByTemplate] = useState({});
  const [activeFile, setActiveFile] = useState("App.jsx");
  const [newFileName, setNewFileName] = useState("");
  const [showAddFile, setShowAddFile] = useState(false);

  // IDE preferences & UI controls
  const [showSettings, setShowSettings] = useState(false);
  const [langModalOpen, setLangModalOpen] = useState(false);
  const [langSearch, setLangSearch] = useState("");
  const [fontSize, setFontSize] = useState(14);
  const [wordWrap, setWordWrap] = useState(true);
  const [mobileSection, setMobileSection] = useState("editor"); // files | editor | output
  const [previewTab, setPreviewTab] = useState("preview"); // preview | console | wiki
  const [previewDevice, setPreviewDevice] = useState("desktop"); // desktop | mobile
  const [shareToast, setShareToast] = useState("");

  // Execution states
  const [running, setRunning] = useState(false);
  const [runOk, setRunOk] = useState(null);
  const [runMs, setRunMs] = useState(null);
  const [logs, setLogs] = useState([]);
  const [sqlTables, setSqlTables] = useState([]);
  const [stdinText, setStdinText] = useState("");
  const [previewSrcDoc, setPreviewSrcDoc] = useState("");
  const activeRunTokenRef = useRef("pg-init");

  const template = useMemo(
    () => PLAYGROUND_TEMPLATES.find((t) => t.id === templateId) || PLAYGROUND_TEMPLATES[0],
    [templateId]
  );

  const currentFiles = useMemo(
    () => savedByTemplate[template.id] || template.files,
    [savedByTemplate, template]
  );

  const fileNames = useMemo(() => Object.keys(currentFiles), [currentFiles]);
  const safeActiveFile = currentFiles[activeFile] !== undefined ? activeFile : template.entryFile;

  // Hydrate saved drafts + optional shared link hash on mount
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setPracticeState(loadPracticeState());
      const stored = loadSavedTemplates();
      let initialTpl = "react";
      let initialEntry = "App.jsx";

      if (window.location.hash.startsWith("#share=")) {
        try {
          const decoded = JSON.parse(
            decodeURIComponent(escape(atob(window.location.hash.slice(7))))
          );
          if (decoded?.tpl && decoded?.files) {
            stored[decoded.tpl] = decoded.files;
            initialTpl = decoded.tpl;
            const foundTpl = PLAYGROUND_TEMPLATES.find((t) => t.id === decoded.tpl);
            if (foundTpl) initialEntry = foundTpl.entryFile;
          }
        } catch {
          // ignore malformed share hash
        }
      }
      setSavedByTemplate(stored);
      setTemplateId(initialTpl);
      setActiveFile(initialEntry);
    });
    return () => {
      active = false;
    };
  }, []);

  // Listen for iframe sandbox logs
  useEffect(() => {
    function onMsg(event) {
      const d = event.data;
      if (!d || d.source !== "md-playground-sandbox") return;
      if (d.runToken !== activeRunTokenRef.current) return;
      if (d.type === "log") {
        setLogs((prev) => [...prev.slice(-100), { level: d.level, text: d.text }]);
      }
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  // Live auto-refresh preview for frontend UI templates
  useEffect(() => {
    if (template.runtime !== "preview") return;
    const t = setTimeout(() => {
      const tok = `pg-${Date.now()}`;
      activeRunTokenRef.current = tok;
      setLogs([]);
      setPreviewSrcDoc(
        buildPlaygroundPreviewSrcDoc({
          templateId: template.id,
          files: currentFiles,
          runtimeScriptUrl: `${window.location.origin}/vendor/react-runtime.js`,
          runToken: tok,
        })
      );
    }, 300);
    return () => clearTimeout(t);
  }, [template, currentFiles]);

  function persistTemplates(nextMap) {
    setSavedByTemplate(nextMap);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore storage quota errors
    }
  }

  function handleSelectTemplate(nextId) {
    const nextTpl = PLAYGROUND_TEMPLATES.find((t) => t.id === nextId);
    if (!nextTpl) return;
    setTemplateId(nextId);
    setActiveFile(nextTpl.entryFile);
    setLogs([]);
    setSqlTables([]);
    setRunMs(null);
    setRunOk(null);
    setLangModalOpen(false);
    setPreviewTab(nextTpl.runtime === "preview" ? "preview" : "console");
  }

  function updateActiveFileCode(val) {
    const updatedFiles = { ...currentFiles, [safeActiveFile]: val };
    persistTemplates({ ...savedByTemplate, [template.id]: updatedFiles });
  }

  function handleResetTemplate() {
    const nextMap = { ...savedByTemplate };
    delete nextMap[template.id];
    persistTemplates(nextMap);
    setActiveFile(template.entryFile);
    setLogs([]);
    setSqlTables([]);
    setRunMs(null);
  }

  function handleAddFile(e) {
    e.preventDefault();
    const clean = newFileName.trim().replace(/[^a-zA-Z0-9._-]/g, "");
    if (!clean || currentFiles[clean] !== undefined) return;
    const updatedFiles = { ...currentFiles, [clean]: `// ${clean}\n` };
    persistTemplates({ ...savedByTemplate, [template.id]: updatedFiles });
    setActiveFile(clean);
    setNewFileName("");
    setShowAddFile(false);
  }

  function handleDeleteFile(fname) {
    if (fname === template.entryFile || fileNames.length <= 1) return;
    const updated = { ...currentFiles };
    delete updated[fname];
    persistTemplates({ ...savedByTemplate, [template.id]: updated });
    if (safeActiveFile === fname) setActiveFile(template.entryFile);
  }

  function handleFormatCode() {
    const raw = currentFiles[safeActiveFile] || "";
    const lang = inferEditorLanguage(safeActiveFile);
    const lines = raw.replace(/\r\n/g, "\n").split("\n");
    let indent = 0;
    const formatted = lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      if (/^[}\])]/.test(trimmed) || trimmed.startsWith("</")) {
        indent = Math.max(0, indent - 1);
      }
      const out = "  ".repeat(indent) + trimmed;
      const opens = (trimmed.match(/[{([]/g) || []).length;
      const closes = (trimmed.match(/[}\])]/g) || []).length;
      const tagOpen =
        lang === "html" &&
        /<[a-zA-Z][^>]*>[^<]*$/.test(trimmed) &&
        !trimmed.startsWith("</") &&
        !trimmed.endsWith("/>");
      if (opens > closes || tagOpen) indent++;
      return out;
    });
    updateActiveFileCode(formatted.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd());
  }

  function handleShareSnippet() {
    try {
      const encoded = btoa(
        unescape(encodeURIComponent(JSON.stringify({ tpl: template.id, files: currentFiles })))
      );
      const url = `${window.location.origin}/playground#share=${encoded}`;
      navigator.clipboard?.writeText(url);
      setShareToast("Share URL copied!");
      setTimeout(() => setShareToast(""), 2500);
    } catch {
      setShareToast("Could not copy share link.");
    }
  }

  function handleDownloadBundle() {
    const payload = JSON.stringify({ template: template.name, files: currentFiles }, null, 2);
    const blob = new Blob([payload], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mohitdecodes-${template.id}-playground.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function handleRunCode() {
    setLogs([]);
    setSqlTables([]);
    setRunMs(null);
    setMobileSection("output");

    if (template.runtime === "preview") {
      setPreviewTab("preview");
      const tok = `pg-run-${Date.now()}`;
      activeRunTokenRef.current = tok;
      setPreviewSrcDoc(
        buildPlaygroundPreviewSrcDoc({
          templateId: template.id,
          files: currentFiles,
          runtimeScriptUrl: `${window.location.origin}/vendor/react-runtime.js`,
          runToken: tok,
        })
      );
      return;
    }

    setPreviewTab("console");
    setRunning(true);
    const code = currentFiles[safeActiveFile] || currentFiles[template.entryFile] || "";

    let res;
    if (template.runtime === "worker") {
      res = await runPlaygroundWorker({
        code,
        isTypeScript: template.id === "typescript",
        stdin: stdinText,
      });
    } else if (template.runtime === "pyodide") {
      res = await runPythonWasm(code, stdinText);
    } else if (template.runtime === "sql") {
      res = await runSqlWasm(code);
      setSqlTables(res.tables || []);
    } else if (template.runtime === "lua") {
      res = await runLuaInBrowser(code);
    } else if (template.runtime === "wandbox") {
      res = await runWandboxRemote({
        compiler: template.compiler,
        code,
        stdin: stdinText,
      });
    }

    setLogs(res?.logs || []);
    setRunMs(res?.ms ?? null);
    setRunOk(typeof res?.ok === "boolean" ? res.ok : true);
    setRunning(false);
  }

  const runRef = useRef(null);
  useEffect(() => {
    runRef.current = handleRunCode;
  });

  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        runRef.current?.();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const groupedTemplates = useMemo(() => {
    const map = {};
    const q = langSearch.trim().toLowerCase();
    for (const t of PLAYGROUND_TEMPLATES) {
      if (q && !`${t.name} ${t.category} ${t.badge}`.toLowerCase().includes(q)) {
        continue;
      }
      (map[t.category] ||= []).push(t);
    }
    return map;
  }, [langSearch]);

  const activeLangIcon = LANG_ICON_META[template.id] || {
    short: template.id.slice(0, 3).toUpperCase(),
    bg: "#6d28d9",
  };
  const wikiDoc = WIKI_CHEATSHEET[template.id] || {
    title: `${template.name} — Quick Reference`,
    stdin: "",
    snippet: Object.values(template.files || {})[0] || "",
    notes: template.description,
  };
  const activeLineCount = (currentFiles[safeActiveFile] || "").split("\n").length;

  function handleLoadWikiSnippet() {
    if (wikiDoc.snippet) {
      updateActiveFileCode(wikiDoc.snippet);
    }
    if (wikiDoc.stdin !== undefined) {
      setStdinText(wikiDoc.stdin);
    }
    setPreviewTab(template.runtime === "preview" ? "preview" : "console");
    setMobileSection("editor");
  }

  function handleLoadSqlInterviewDb() {
    const sqlInterviewScript = `-- Pre-seeded Interview Database (Departments, Employees & Orders)
CREATE TABLE departments (dept_id INTEGER PRIMARY KEY, dept_name TEXT, budget INTEGER);
CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER, salary INTEGER, joined_year INTEGER);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, emp_id INTEGER, amount INTEGER, status TEXT);

INSERT INTO departments VALUES (1, 'Platform Engineering', 900000), (2, 'AI & Data', 1200000), (3, 'Product Growth', 650000);
INSERT INTO employees VALUES
  (101, 'Aarav', 1, 2400000, 2023),
  (102, 'Diya', 1, 3100000, 2021),
  (103, 'Kabir', 2, 3600000, 2022),
  (104, 'Meera', 2, 2800000, 2024),
  (105, 'Rohan', 3, 1900000, 2023);
INSERT INTO orders VALUES (1, 101, 45000, 'paid'), (2, 102, 82000, 'paid'), (3, 103, 96000, 'paid'), (4, 104, 31000, 'refund');

-- Sample Interview Query: Top earner & paid revenue per department
SELECT d.dept_name, COUNT(e.emp_id) AS headcount, MAX(e.salary) AS top_salary, COALESCE(SUM(CASE WHEN o.status = 'paid' THEN o.amount END), 0) AS paid_revenue
FROM departments d
LEFT JOIN employees e ON e.dept_id = d.dept_id
LEFT JOIN orders o ON o.emp_id = e.emp_id
GROUP BY d.dept_id, d.dept_name
ORDER BY top_salary DESC;`;
    updateActiveFileCode(sqlInterviewScript);
    setPreviewTab("console");
    setMobileSection("editor");
  }

  return (
    <div className="min-h-screen flex flex-col bg-background w-full max-w-full overflow-x-clip">
      <Navbar
        solvedCount={(practiceState.solvedIds || []).length}
        leadProfile={practiceState.leadProfile}
        totalProblems={10200}
      />

      {/* Playground Top Toolbar */}
      <div className="border-b border-border bg-surface px-3 sm:px-6 py-2.5">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover shrink-0"
            >
              <FiArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">10,200+ Problems</span>
            </Link>

            <button
              type="button"
              onClick={() => setLangModalOpen(true)}
              aria-label="Open Language Picker Modal"
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/45 bg-violet-600/12 px-3 py-1.5 text-xs sm:text-sm font-bold text-foreground hover:bg-violet-600/20 transition-colors cursor-pointer"
            >
              <span
                className="rounded px-1.5 py-0.5 text-[10px] font-extrabold text-white"
                style={{
                  backgroundColor: activeLangIcon.bg,
                  color: activeLangIcon.fg || "#ffffff",
                }}
              >
                {activeLangIcon.short}
              </span>
              <span>{template.name}</span>
              <FiChevronDown className="h-3.5 w-3.5 text-muted" />
            </button>

            <span className="hidden md:inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
              {template.badge}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {shareToast && (
              <span className="text-xs font-semibold text-emerald-500">{shareToast}</span>
            )}

            <button
              type="button"
              onClick={() => {
                setPreviewTab("wiki");
                setMobileSection("output");
              }}
              title="Syntax & STDIN Cheat Sheet (Wiki)"
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                previewTab === "wiki"
                  ? "border-violet-500 bg-violet-500/15 text-foreground"
                  : "border-border bg-surface-muted text-muted hover:text-foreground"
              }`}
            >
              <FiBookOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Wiki</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSettings((s) => !s)}
              title="Editor Settings (Font size & Word wrap)"
              aria-label="Editor Settings"
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                showSettings
                  ? "border-violet-500 bg-violet-500/15 text-foreground"
                  : "border-border bg-surface-muted text-muted hover:text-foreground"
              }`}
            >
              <FiSliders className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Settings</span>
            </button>

            <button
              type="button"
              onClick={handleShareSnippet}
              title="Copy Shareable Playground URL"
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground cursor-pointer"
            >
              <FiShare2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{shareToast ? "Copied!" : "Share"}</span>
            </button>

            {template.id === "sql" && (
              <button
                type="button"
                onClick={handleLoadSqlInterviewDb}
                title="Load pre-seeded Departments, Employees & Orders SQL Interview Schema"
                className="inline-flex items-center gap-1 rounded-xl border border-sky-500/35 bg-sky-500/10 px-2.5 py-1.5 text-xs font-semibold text-sky-600 dark:text-sky-300 hover:bg-sky-500/20 cursor-pointer"
              >
                <FiZap className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Interview DB</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadBundle}
              title="Export Project Files JSON"
              className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-muted hover:text-foreground cursor-pointer"
            >
              <FiDownload className="h-3.5 w-3.5" />
              <span>Export</span>
            </button>

            <button
              type="button"
              disabled={running}
              onClick={handleRunCode}
              title="Run Code (Cmd/Ctrl + Enter)"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <FiPlay className="h-3.5 w-3.5" />
              <span>{running ? "Running..." : "Run Code"}</span>
            </button>
          </div>
        </div>

        {/* Inline Settings Bar */}
        {showSettings && (
          <div className="mx-auto mt-2.5 flex max-w-[1600px] flex-wrap items-center gap-4 rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs">
            <label className="flex items-center gap-2 font-medium text-foreground">
              <span>Font Size:</span>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="rounded-lg border border-border bg-surface px-2 py-1 text-xs"
              >
                {[12, 13, 14, 16, 18, 20].map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}px
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 font-medium text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={wordWrap}
                onChange={(e) => setWordWrap(e.target.checked)}
                className="accent-violet-600"
              />
              <span>Word Wrap</span>
            </label>

            <span className="text-muted hidden sm:inline">{template.description}</span>
          </div>
        )}
      </div>

      {/* Quick Popular Languages Strip */}
      <div className="border-b border-border bg-surface-muted/50 px-3 sm:px-6 py-1.5 overflow-x-auto">
        <div className="mx-auto flex max-w-[1600px] items-center gap-1.5">
          {[
            "react",
            "react-ts",
            "web",
            "tailwind",
            "vue",
            "javascript",
            "typescript",
            "python",
            "sql",
            "cpp",
            "java",
            "go",
            "rust",
          ].map((id) => {
            const item = PLAYGROUND_TEMPLATES.find((t) => t.id === id);
            if (!item) return null;
            const active = templateId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTemplate(id)}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer shrink-0 ${
                  active
                    ? "bg-violet-600 text-white"
                    : "bg-surface border border-border text-muted hover:text-foreground"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-border bg-surface-muted px-3 py-2 gap-1.5">
        {[
          { id: "files", label: "Files" },
          { id: "editor", label: "Code Editor" },
          { id: "output", label: template.runtime === "preview" ? "Preview / Console" : "Output" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobileSection(tab.id)}
            className={`flex-1 rounded-lg py-1.5 text-xs font-semibold cursor-pointer ${
              mobileSection === tab.id ? "bg-violet-600 text-white" : "bg-surface text-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main 3-Pane IDE */}
      <div className="flex-1 mx-auto w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-170px)] min-w-0">
        {/* 1. LEFT FILE EXPLORER */}
        <aside
          className={`lg:col-span-2 border-r border-border bg-surface flex-col min-w-0 ${
            mobileSection === "files" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
              <FiFolder className="h-3.5 w-3.5 text-violet-500" />
              <span>Files</span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowAddFile((v) => !v)}
                aria-label="New file"
                title="Add new file"
                className="rounded-lg p-1 text-muted hover:text-foreground hover:bg-surface-muted cursor-pointer"
              >
                <FiFilePlus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleResetTemplate}
                aria-label="Reset template files"
                title="Reset starter files"
                className="rounded-lg p-1 text-muted hover:text-rose-500 hover:bg-surface-muted cursor-pointer"
              >
                <FiRefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {showAddFile && (
            <form onSubmit={handleAddFile} className="p-2 border-b border-border space-y-1.5">
              <input
                type="text"
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                placeholder="e.g. helper.js"
                className="w-full rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs text-foreground"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-violet-600 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                Create File
              </button>
            </form>
          )}

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {fileNames.map((fname) => {
              const active = safeActiveFile === fname;
              const isEntry = fname === template.entryFile;
              return (
                <div
                  key={fname}
                  className={`flex items-center justify-between gap-1 rounded-lg px-2.5 py-1.5 text-xs font-mono ${
                    active
                      ? "bg-violet-500/15 text-violet-600 dark:text-violet-300 font-bold"
                      : "text-muted hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFile(fname);
                      setMobileSection("editor");
                    }}
                    className="flex-1 text-left truncate cursor-pointer"
                  >
                    {fname}
                  </button>
                  {isEntry ? (
                    <span className="rounded bg-surface-muted px-1 py-0.5 text-[9px] uppercase text-muted border border-border shrink-0">
                      entry
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleDeleteFile(fname)}
                      aria-label={`Delete ${fname}`}
                      className="text-muted hover:text-rose-500 cursor-pointer shrink-0"
                    >
                      <FiTrash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* 2. CENTER CODE EDITOR */}
        <section
          className={`lg:col-span-5 border-r border-border bg-surface flex-col min-w-0 overflow-hidden ${
            mobileSection === "editor" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="flex items-center justify-between border-b border-border bg-surface-muted/60 px-3 py-1.5 gap-2">
            <div className="flex items-center gap-1 overflow-x-auto">
              {fileNames.map((fname) => (
                <button
                  key={fname}
                  type="button"
                  onClick={() => setActiveFile(fname)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    safeActiveFile === fname
                      ? "bg-surface text-foreground border border-border"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {fname}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleFormatCode}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2 py-1 text-xs font-medium text-muted hover:text-foreground cursor-pointer shrink-0"
            >
              <FiAlignLeft className="h-3 w-3" />
              <span>Format</span>
            </button>
          </div>

          <div className="flex-1 min-h-[340px]">
            <CodeMirrorEditor
              value={currentFiles[safeActiveFile] || ""}
              onChange={updateActiveFileCode}
              language={inferEditorLanguage(safeActiveFile)}
              theme={theme}
              fontSize={fontSize}
              wordWrap={wordWrap}
              minHeight="420px"
            />
          </div>
        </section>

        {/* 3. RIGHT LIVE PREVIEW & ONECOMPILER I/O (STDIN/OUTPUT) & WIKI */}
        <section
          className={`lg:col-span-5 bg-surface flex-col min-w-0 overflow-hidden ${
            mobileSection === "output" ? "flex" : "hidden lg:flex"
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-3 py-1.5">
            <div className="flex items-center gap-1 overflow-x-auto">
              {template.runtime === "preview" && (
                <button
                  type="button"
                  onClick={() => setPreviewTab("preview")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer shrink-0 ${
                    previewTab === "preview"
                      ? "bg-surface text-foreground border border-border"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  <FiEye className="h-3.5 w-3.5 text-violet-500" />
                  <span>Preview</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setPreviewTab("console")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer shrink-0 ${
                  previewTab === "console" || (template.runtime !== "preview" && previewTab !== "wiki")
                    ? "bg-surface text-foreground border border-border"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <FiTerminal className="h-3.5 w-3.5 text-emerald-500" />
                <span>
                  {template.runtime === "preview" ? `Console (${logs.length})` : `I/O & Output`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewTab("wiki")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer shrink-0 ${
                  previewTab === "wiki"
                    ? "bg-surface text-foreground border border-border"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <FiBookOpen className="h-3.5 w-3.5 text-sky-500" />
                <span>Wiki</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {template.runtime === "preview" && previewTab === "preview" && (
                <div className="flex items-center rounded-lg border border-border bg-surface p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("desktop")}
                    aria-label="Desktop preview"
                    className={`rounded-md p-1 cursor-pointer ${
                      previewDevice === "desktop" ? "bg-violet-600 text-white" : "text-muted"
                    }`}
                  >
                    <FiMonitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice("mobile")}
                    aria-label="Mobile 375px preview"
                    className={`rounded-md p-1 cursor-pointer ${
                      previewDevice === "mobile" ? "bg-violet-600 text-white" : "text-muted"
                    }`}
                  >
                    <FiSmartphone className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {runMs !== null && (
                <span
                  className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold ${
                    runOk === false ? "text-rose-500" : "text-emerald-500"
                  }`}
                >
                  {runOk !== false && <FiCheckCircle className="h-3 w-3" />}
                  <span>{runMs} ms</span>
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  setLogs([]);
                  setSqlTables([]);
                  setRunMs(null);
                  setRunOk(null);
                }}
                className="rounded-lg border border-border bg-surface px-2 py-1 text-[11px] font-medium text-muted hover:text-foreground cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col overflow-y-auto p-3 space-y-3">
            {previewTab === "wiki" && (
              <div className="space-y-3 rounded-xl border border-border bg-surface-muted/50 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-xs sm:text-sm font-bold text-foreground">
                    {wikiDoc.title}
                  </h3>
                  <button
                    type="button"
                    onClick={handleLoadWikiSnippet}
                    className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer hover:opacity-95"
                  >
                    <FiZap className="h-3 w-3" />
                    <span>Load Example</span>
                  </button>
                </div>
                <p className="text-xs text-muted leading-relaxed">{wikiDoc.notes}</p>
                {wikiDoc.stdin && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                      Sample STDIN Input
                    </span>
                    <pre className="rounded-lg border border-border bg-background p-2 font-mono text-[11px] text-foreground overflow-x-auto">
                      {wikiDoc.stdin}
                    </pre>
                  </div>
                )}
                {wikiDoc.snippet && (
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                      Starter Syntax Snippet
                    </span>
                    <pre className="rounded-lg border border-border bg-background p-2.5 font-mono text-[11px] text-foreground overflow-x-auto whitespace-pre-wrap">
                      {wikiDoc.snippet}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {previewTab !== "wiki" && template.runtime !== "preview" && template.runtime !== "sql" && (
              <div className="rounded-xl border border-border bg-surface-muted/50 p-2.5 space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-muted">
                    STDIN · Program Input (Optional)
                  </label>
                  {stdinText && (
                    <button
                      type="button"
                      onClick={() => setStdinText("")}
                      className="text-[10px] font-semibold text-muted hover:text-rose-500 cursor-pointer"
                    >
                      Clear Input
                    </button>
                  )}
                </div>
                <textarea
                  rows={3}
                  value={stdinText}
                  onChange={(e) => setStdinText(e.target.value)}
                  placeholder="Enter STDIN lines (read by input(), readline(), cin, Scanner)..."
                  className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-foreground focus:border-violet-500 focus:outline-none"
                />
              </div>
            )}

            {previewTab !== "wiki" && template.runtime === "preview" && (
              <div
                className={`flex-1 flex justify-center ${
                  previewTab === "preview" ? "block" : "hidden"
                }`}
              >
                <iframe
                  title="Playground Live Preview"
                  srcDoc={previewSrcDoc}
                  sandbox="allow-scripts"
                  style={{
                    width: previewDevice === "mobile" ? "375px" : "100%",
                  }}
                  className="h-full min-h-[380px] max-w-full rounded-xl border border-border bg-[#0c0c14] transition-all"
                />
              </div>
            )}

            {previewTab !== "wiki" && (previewTab === "console" || template.runtime !== "preview") && (
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between px-0.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted font-sans">
                    OUTPUT
                  </span>
                  {runMs !== null && (
                    <span className="text-[10px] text-muted font-sans">
                      Completed in {runMs}ms
                    </span>
                  )}
                </div>

                {running && (
                  <p className="text-violet-500 font-sans font-medium">
                    Running {template.name}... (first WASM load may take 1–2s)
                  </p>
                )}

                {!running && logs.length === 0 && sqlTables.length === 0 && (
                  <div className="rounded-xl border border-dashed border-border p-8 text-center font-sans text-muted space-y-2">
                    <FiCode className="h-6 w-6 mx-auto text-violet-500" />
                    <p>
                      Click <strong className="text-foreground">Run Code (⌘/Ctrl + Enter)</strong>{" "}
                      to see output for {template.name}.
                    </p>
                  </div>
                )}

                {logs.map((l, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border px-3 py-2 whitespace-pre-wrap break-words ${
                      l.level === "error"
                        ? "border-rose-500/30 bg-rose-500/10 text-rose-400"
                        : l.level === "warn"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                        : "border-border bg-surface-muted text-foreground"
                    }`}
                  >
                    {l.text}
                  </div>
                ))}

                {sqlTables.map((tbl, tIdx) => (
                  <div
                    key={tIdx}
                    className="overflow-x-auto rounded-xl border border-border bg-surface-muted"
                  >
                    <table className="w-full text-left text-xs">
                      <thead className="bg-surface text-muted border-b border-border">
                        <tr>
                          {tbl.columns.map((c) => (
                            <th key={c} className="px-3 py-2 font-bold">
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {tbl.values.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3 py-2 text-foreground">
                                {String(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* OneCompiler-Style Micro IDE Status Bar */}
      <div
        role="status"
        className="border-t border-border bg-surface px-3 sm:px-6 py-1.5 text-[11px] text-muted flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
            <FiCheckCircle className="h-3 w-3" />
            <span>{running ? "Executing..." : "Ready"}</span>
          </span>
          <span className="font-mono">{safeActiveFile}</span>
          <span className="hidden sm:inline">{activeLineCount} lines</span>
          <span className="hidden md:inline">Runtime: {template.badge}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">⌘/Ctrl + Enter to Run</span>
          <button
            type="button"
            onClick={() => {
              setPreviewTab("wiki");
              setMobileSection("output");
            }}
            className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-violet-500 cursor-pointer"
          >
            <FiBookOpen className="h-3 w-3" />
            <span>Wiki</span>
          </button>
        </div>
      </div>

      {/* Educational Reference & Runtimes Overview */}
      <section className="mx-auto w-full max-w-[1600px] border-t border-border bg-background px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-muted">
          <div className="space-y-2">
            <h2 className="font-heading text-sm font-bold text-foreground">
              17 Browser &amp; Cloud Languages
            </h2>
            <p className="leading-relaxed">
              Prototype full React 19, TypeScript, Tailwind CSS, Vue 3, and Alpine.js UIs with live
              mobile/desktop preview, or run JavaScript, Python 3 (Pyodide WASM), SQLite 3 (SQL.js),
              Lua, C, C++, Java 22, Go, Rust, and PHP with standard input support.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-sm font-bold text-foreground">
              Multi-File Components &amp; SQL Interview DB
            </h2>
            <p className="leading-relaxed">
              Create helper files like <code className="text-foreground">Card.jsx</code> in the file
              panel and import them directly inside React/TSX projects, or switch to SQL and load
              the pre-seeded Departments, Employees &amp; Orders interview schema in one click.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-sm font-bold text-foreground">
              Keyboard Shortcuts &amp; Instant Sharing
            </h2>
            <p className="leading-relaxed">
              Press <strong className="text-foreground">Cmd/Ctrl + Enter</strong> anytime to execute
              your active script, auto-format code with one click, and copy a self-contained share
              link to collaborate with peers or mentors.
            </p>
          </div>
        </div>
      </section>

      {/* OneCompiler-Style Categorized Language Picker Modal */}
      {langModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setLangModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Choose a Language or Framework"
            className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div>
                <h2 className="font-heading text-base font-bold text-foreground">
                  Choose a Language to Get Started ({PLAYGROUND_TEMPLATES.length})
                </h2>
                <p className="text-xs text-muted">
                  In-browser WASM/Workers run offline · Compiled languages execute with optional STDIN
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLangModalOpen(false)}
                aria-label="Close language modal"
                className="rounded-lg border border-border bg-surface-muted p-1.5 text-muted hover:text-foreground cursor-pointer"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-border px-4 py-2.5 bg-surface-muted/40">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
                <input
                  type="search"
                  autoFocus
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  placeholder="Search language or framework (Python, React, Java, SQL, Go, Rust...)"
                  className="w-full rounded-xl border border-border bg-surface pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {Object.keys(groupedTemplates).length === 0 ? (
                <p className="text-center text-sm text-muted py-8">
                  No matching language found.
                </p>
              ) : (
                Object.entries(groupedTemplates).map(([cat, list]) => (
                  <div key={cat} className="space-y-2">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-muted">
                      {cat} ({list.length})
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {list.map((t) => {
                        const iconMeta = LANG_ICON_META[t.id] || {
                          short: t.id.slice(0, 3).toUpperCase(),
                          bg: "#6d28d9",
                        };
                        const isActive = t.id === templateId;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => handleSelectTemplate(t.id)}
                            className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                              isActive
                                ? "border-violet-500 bg-violet-500/12 ring-1 ring-violet-500/30"
                                : "border-border bg-surface-muted/40 hover:border-violet-500/45 hover:bg-surface-muted"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                                {t.name}
                              </div>
                              <div className="text-[10px] text-muted truncate">{t.badge}</div>
                            </div>
                            <span
                              className="shrink-0 rounded-lg px-2 py-1 text-[10px] font-extrabold shadow-xs"
                              style={{
                                backgroundColor: iconMeta.bg,
                                color: iconMeta.fg || "#ffffff",
                              }}
                            >
                              {iconMeta.short}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
