"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FiArrowLeft,
  FiBookmark,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiCode,
  FiEye,
  FiFileText,
  FiHelpCircle,
  FiLock,
  FiMaximize2,
  FiMinimize2,
  FiPause,
  FiPlay,
  FiRefreshCw,
  FiRotateCcw,
  FiTerminal,
  FiXCircle,
  FiAlignLeft,
  FiExternalLink,
} from "react-icons/fi";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import LeadAuthModal from "@/components/LeadAuthModal";

const CodeMirrorEditor = dynamic(() => import("@/components/CodeMirrorEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[260px] items-center justify-center bg-surface text-xs text-muted">
      Loading code editor...
    </div>
  ),
});
import { useTheme } from "@/components/ThemeProvider";
import { runJsTests } from "@/lib/runners/jsRunner";
import { runPythonTests } from "@/lib/runners/pythonRunner";
import { runJavaTests } from "@/lib/runners/javaRunner";
import { buildPreviewSrcDoc } from "@/lib/runners/previewRunner";
import {
  DEFAULT_PRACTICE_STATE,
  FREE_SOLVED_LIMIT,
  loadPracticeState,
  requiresLoginGate,
  savePracticeState,
  syncCloudProgressIfLoggedIn,
  withSolvedActivity,
} from "@/lib/practiceStore";
import { getContextualCoursePromo, getSimilarProblems } from "@/lib/studyPlans";

const DIFFICULTY_BADGE = {
  Easy: "bg-emerald-500/15 text-emerald-500 border-emerald-500/25",
  Medium: "bg-amber-500/15 text-amber-500 border-amber-500/25",
  Hard: "bg-rose-500/15 text-rose-500 border-rose-500/25",
};

function formatTimer(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export default function WorkspacePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { theme } = useTheme();
  const requestedSlug = searchParams.get("slug");

  const [indexList, setIndexList] = useState([]);
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [practiceState, setPracticeState] = useState(DEFAULT_PRACTICE_STATE);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Workspace tabs
  const [leftTab, setLeftTab] = useState("problem"); // problem | hints | solution | notes
  const [rightBottomTab, setRightBottomTab] = useState("tests"); // preview | tests | console
  const [mobileSection, setMobileSection] = useState("problem"); // problem | code | output
  const [focusMode, setFocusMode] = useState(false);
  const [interviewMode, setInterviewMode] = useState(false);

  // Editable code states
  const [jsCode, setJsCode] = useState("");
  const [webFiles, setWebFiles] = useState({});
  const [activeFileTab, setActiveFileTab] = useState("App.jsx");
  const [selectedMcq, setSelectedMcq] = useState(null);
  const [mcqChecked, setMcqChecked] = useState(false);

  // Test execution & preview states
  const [running, setRunning] = useState(false);
  const [testOutcome, setTestOutcome] = useState(null); // { ok, compileError, results }
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [submitBanner, setSubmitBanner] = useState(null);
  const [previewSrcDoc, setPreviewSrcDoc] = useState("");
  const activeRunTokenRef = useRef("init");
  const pendingSubmitResolveRef = useRef(null);

  // Stopwatch timer
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  // Listen to preview iframe messages
  useEffect(() => {
    function onMsg(event) {
      const data = event.data;
      if (!data || data.source !== "md-preview-sandbox") return;
      if (data.runToken !== activeRunTokenRef.current) return;

      if (data.type === "log") {
        setConsoleLogs((prev) => [...prev.slice(-80), { level: data.level, text: data.text }]);
      } else if (data.type === "error") {
        setConsoleLogs((prev) => [...prev.slice(-80), { level: "error", text: data.message }]);
      } else if (data.type === "test-results") {
        const outcome = {
          ok: Boolean(data.ok),
          compileError: data.compileError || null,
          results: data.results || [],
        };
        setTestOutcome(outcome);
        setRunning(false);
        if (pendingSubmitResolveRef.current) {
          pendingSubmitResolveRef.current(outcome);
          pendingSubmitResolveRef.current = null;
        }
      }
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  // Load index + problem JSON whenever slug changes
  useEffect(() => {
    let cancelled = false;
    async function loadAll() {
      setLoading(true);
      setLoadError("");
      setTestOutcome(null);
      setConsoleLogs([]);
      setSubmitBanner(null);
      setMcqChecked(false);
      setElapsedSec(0);
      setTimerRunning(true);
      setLeftTab("problem");

      const currentLocal = loadPracticeState();
      setPracticeState(currentLocal);

      try {
        let list = indexList;
        if (list.length === 0) {
          const idxRes = await fetch("/data/problems-index.json");
          list = await idxRes.json();
          if (!cancelled) setIndexList(list);
        }
        const targetSlug = requestedSlug || list?.[0]?.slug || "implement-debounce";
        const pRes = await fetch(`/data/problems/${encodeURIComponent(targetSlug)}.json`);
        if (!pRes.ok) {
          throw new Error(`Problem "${targetSlug}" not found.`);
        }
        const loaded = await pRes.json();
        if (cancelled) return;

        setProblem(loaded);

        const savedDraft = currentLocal.codesBySlug?.[loaded.slug];
        if (
          loaded.type === "js" ||
          loaded.type === "dsa" ||
          loaded.type === "python" ||
          loaded.type === "java"
        ) {
          setJsCode(typeof savedDraft === "string" ? savedDraft : loaded.starterCode || "");
          setRightBottomTab("tests");
        } else if (loaded.type === "react" || loaded.type === "html-css") {
          const defaultFiles = loaded.starterFiles || {};
          const initialFiles =
            savedDraft && typeof savedDraft === "object"
              ? { ...defaultFiles, ...savedDraft }
              : { ...defaultFiles };
          setWebFiles(initialFiles);
          setActiveFileTab(loaded.type === "react" ? "App.jsx" : "index.html");
          setRightBottomTab("preview");

          const tok = `preview-${Date.now()}`;
          activeRunTokenRef.current = tok;
          setPreviewSrcDoc(
            buildPreviewSrcDoc({
              problem: loaded,
              files: initialFiles,
              runTests: false,
              runtimeScriptUrl: `${window.location.origin}/vendor/react-runtime.js`,
              runToken: tok,
            })
          );
        } else if (loaded.type === "mcq") {
          const prevChoice = currentLocal.selectedMcqBySlug?.[loaded.slug];
          setSelectedMcq(typeof prevChoice === "number" ? prevChoice : null);
          setRightBottomTab("tests");
        }

        const synced = await syncCloudProgressIfLoggedIn(currentLocal);
        if (!cancelled) setPracticeState(synced);
      } catch (err) {
        if (!cancelled) setLoadError(err?.message || "Failed to load problem.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadAll();
    return () => {
      cancelled = true;
    };
    // Intentionally re-run when requestedSlug changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedSlug]);

  useEffect(() => {
    document.title = problem
      ? `#${problem.id} ${problem.title} | Mohit Decodes Practice Lab`
      : "Mohit Decodes Practice Lab — 10,200+ JS, Python, Java, React, DSA & UI Problems";
  }, [problem]);

  // Debounced live preview update when editing React / HTML-CSS files
  useEffect(() => {
    if (!problem || (problem.type !== "react" && problem.type !== "html-css")) return;
    const t = setTimeout(() => {
      const tok = `live-${Date.now()}`;
      activeRunTokenRef.current = tok;
      setConsoleLogs([]);
      setPreviewSrcDoc(
        buildPreviewSrcDoc({
          problem,
          files: webFiles,
          runTests: false,
          runtimeScriptUrl: `${window.location.origin}/vendor/react-runtime.js`,
          runToken: tok,
        })
      );
    }, 320);
    return () => clearTimeout(t);
  }, [problem, webFiles]);

  const isSolved = problem ? (practiceState.solvedIds || []).includes(problem.id) : false;
  const isBookmarked = problem
    ? (practiceState.bookmarkedIds || []).includes(problem.id)
    : false;
  const isGated = problem ? requiresLoginGate(problem, practiceState) : false;

  const { prevProblem, nextProblem } = useMemo(() => {
    if (!problem || indexList.length === 0) return { prevProblem: null, nextProblem: null };
    const idx = indexList.findIndex((p) => p.slug === problem.slug);
    return {
      prevProblem: idx > 0 ? indexList[idx - 1] : null,
      nextProblem: idx >= 0 && idx < indexList.length - 1 ? indexList[idx + 1] : null,
    };
  }, [problem, indexList]);

  const updateDraftCode = useCallback(
    (nextVal) => {
      if (!problem) return;
      if (
        problem.type === "js" ||
        problem.type === "dsa" ||
        problem.type === "python" ||
        problem.type === "java"
      ) {
        setJsCode(nextVal);
        const nextState = {
          ...practiceState,
          codesBySlug: { ...(practiceState.codesBySlug || {}), [problem.slug]: nextVal },
        };
        setPracticeState(nextState);
        savePracticeState(nextState);
      } else if (problem.type === "react" || problem.type === "html-css") {
        const updated = { ...webFiles, [activeFileTab]: nextVal };
        setWebFiles(updated);
        const nextState = {
          ...practiceState,
          codesBySlug: { ...(practiceState.codesBySlug || {}), [problem.slug]: updated },
        };
        setPracticeState(nextState);
        savePracticeState(nextState);
      }
    },
    [problem, practiceState, webFiles, activeFileTab]
  );

  function updateNotes(noteVal) {
    if (!problem) return;
    const nextState = {
      ...practiceState,
      notesBySlug: { ...(practiceState.notesBySlug || {}), [problem.slug]: noteVal },
    };
    setPracticeState(nextState);
    savePracticeState(nextState);
  }

  function toggleBookmark() {
    if (!problem) return;
    const cur = practiceState.bookmarkedIds || [];
    const nextIds = cur.includes(problem.id)
      ? cur.filter((x) => x !== problem.id)
      : [...cur, problem.id];
    const nextState = { ...practiceState, bookmarkedIds: nextIds };
    setPracticeState(nextState);
    savePracticeState(nextState);
  }

  function resetStarterCode() {
    if (!problem) return;
    setTestOutcome(null);
    setSubmitBanner(null);
    if (
      problem.type === "js" ||
      problem.type === "dsa" ||
      problem.type === "python" ||
      problem.type === "java"
    ) {
      updateDraftCode(problem.starterCode || "");
    } else if (problem.type === "react" || problem.type === "html-css") {
      const reset = { ...(problem.starterFiles || {}) };
      setWebFiles(reset);
      const nextState = {
        ...practiceState,
        codesBySlug: { ...(practiceState.codesBySlug || {}), [problem.slug]: reset },
      };
      setPracticeState(nextState);
      savePracticeState(nextState);
    } else if (problem.type === "mcq") {
      setSelectedMcq(null);
      setMcqChecked(false);
    }
  }

  function loadSolutionIntoEditor() {
    if (!problem) return;
    if (
      problem.type === "js" ||
      problem.type === "dsa" ||
      problem.type === "python" ||
      problem.type === "java"
    ) {
      updateDraftCode(problem.solutionCode || "");
    } else if (problem.type === "react" || problem.type === "html-css") {
      const sol = { ...(problem.solutionFiles || {}) };
      setWebFiles(sol);
      const nextState = {
        ...practiceState,
        codesBySlug: { ...(practiceState.codesBySlug || {}), [problem.slug]: sol },
      };
      setPracticeState(nextState);
      savePracticeState(nextState);
    }
  }

  async function executeCurrentTests() {
    if (!problem) return null;
    setSubmitBanner(null);
    setConsoleLogs([]);

    if (
      problem.type === "js" ||
      problem.type === "dsa" ||
      problem.type === "python" ||
      problem.type === "java"
    ) {
      setRunning(true);
      setRightBottomTab("tests");
      setMobileSection("output");
      const runner =
        problem.type === "python"
          ? runPythonTests
          : problem.type === "java"
            ? runJavaTests
            : runJsTests;
      const out = await runner({
        userCode: jsCode,
        entryFn: problem.entryFn,
        tests: problem.tests || [],
      });
      setConsoleLogs(out.logs || []);
      setTestOutcome({
        ok: out.ok,
        compileError: out.compileError,
        results: out.results || [],
      });
      setRunning(false);
      return out;
    }

    if (problem.type === "react" || problem.type === "html-css") {
      setRunning(true);
      setRightBottomTab("tests");
      setMobileSection("output");
      const tok = `test-${Date.now()}`;
      activeRunTokenRef.current = tok;

      const outcome = await new Promise((resolve) => {
        pendingSubmitResolveRef.current = resolve;
        setPreviewSrcDoc(
          buildPreviewSrcDoc({
            problem,
            files: webFiles,
            runTests: true,
            runtimeScriptUrl: `${window.location.origin}/vendor/react-runtime.js`,
            runToken: tok,
          })
        );
        setTimeout(() => {
          if (pendingSubmitResolveRef.current === resolve) {
            pendingSubmitResolveRef.current = null;
            setRunning(false);
            const fallback = {
              ok: false,
              compileError: "Sandbox preview timed out while running DOM assertions.",
              results: [],
            };
            setTestOutcome(fallback);
            resolve(fallback);
          }
        }, 4500);
      });
      return outcome;
    }

    if (problem.type === "mcq") {
      setMcqChecked(true);
      const passed = selectedMcq === problem.correctIndex;
      const out = {
        ok: passed,
        compileError: null,
        results: [
          {
            index: 1,
            label: "Selected answer verification",
            passed,
            expected: `Option ${String.fromCharCode(65 + problem.correctIndex)}`,
            actual:
              selectedMcq !== null
                ? `Option ${String.fromCharCode(65 + selectedMcq)}`
                : "No option selected",
            ms: 1,
          },
        ],
      };
      setTestOutcome(out);
      return out;
    }

    return null;
  }

  async function handleSubmitSolution() {
    if (!problem) return;
    if (isGated) {
      setAuthModalOpen(true);
      return;
    }

    const out = await executeCurrentTests();
    if (!out) return;

    const attempts = {
      ...(practiceState.attemptsBySlug || {}),
      [problem.slug]: ((practiceState.attemptsBySlug || {})[problem.slug] || 0) + 1,
    };

    if (out.ok) {
      const updatedActivityState = withSolvedActivity(practiceState, problem.id);
      const nextSolved = updatedActivityState.solvedIds;
      const nextState = {
        ...updatedActivityState,
        attemptsBySlug: attempts,
        selectedMcqBySlug:
          problem.type === "mcq" && selectedMcq !== null
            ? { ...(practiceState.selectedMcqBySlug || {}), [problem.slug]: selectedMcq }
            : practiceState.selectedMcqBySlug,
      };
      setPracticeState(nextState);
      savePracticeState(nextState);
      syncCloudProgressIfLoggedIn(nextState);

      setSubmitBanner({
        ok: true,
        text: `Accepted! All ${out.results.length}/${out.results.length} checks passed in ${formatTimer(
          elapsedSec
        )}.`,
      });

      if (!nextState.leadProfile && nextSolved.length >= FREE_SOLVED_LIMIT) {
        setTimeout(() => setAuthModalOpen(true), 450);
      }
    } else {
      const nextState = { ...practiceState, attemptsBySlug: attempts };
      setPracticeState(nextState);
      savePracticeState(nextState);
      const passedCnt = (out.results || []).filter((r) => r.passed).length;
      setSubmitBanner({
        ok: false,
        text: out.compileError
          ? `Build/Runtime Error: ${out.compileError}`
          : `${passedCnt}/${(out.results || []).length} test cases passed. Review failing checks below.`,
      });
    }
  }

  function handleAuthComplete(nextState) {
    setPracticeState(nextState);
    setAuthModalOpen(false);
  }

  const fileTabs =
    problem?.type === "react"
      ? ["App.jsx", "styles.css"]
      : problem?.type === "html-css"
      ? ["index.html", "styles.css"]
      : problem?.type === "python"
      ? ["solution.py"]
      : problem?.type === "java"
      ? ["Solution.java"]
      : ["solution.js"];

  const activeEditorLang =
    activeFileTab === "styles.css"
      ? "css"
      : activeFileTab === "index.html"
      ? "html"
      : problem?.type === "react"
      ? "jsx"
      : problem?.type === "python"
      ? "python"
      : problem?.type === "java"
      ? "java"
      : "js";

  const activeEditorCode =
    problem?.type === "react" || problem?.type === "html-css"
      ? webFiles[activeFileTab] ?? ""
      : jsCode;

  const similarProblems = useMemo(
    () => getSimilarProblems(problem, indexList, 4),
    [problem, indexList]
  );
  const solvedSet = useMemo(
    () => new Set(practiceState.solvedIds || []),
    [practiceState.solvedIds]
  );
  const promo = useMemo(() => getContextualCoursePromo(problem), [problem]);

  function formatCurrentCode() {
    const raw = activeEditorCode || "";
    const lines = raw.replace(/\r\n/g, "\n").split("\n");
    if (activeEditorLang === "python") {
      // Preserve Python indentation strictly; only normalize tabs and trailing whitespace
      const cleaned = lines
        .map((l) => l.replace(/\t/g, "    ").replace(/[ \t]+$/g, ""))
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trimEnd();
      updateDraftCode(cleaned);
      return;
    }
    let indent = 0;
    const formatted = lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      if (/^[}\])]/.test(trimmed) || trimmed.startsWith("</")) {
        indent = Math.max(0, indent - 1);
      }
      const outLine = "  ".repeat(indent) + trimmed;
      const opens = (trimmed.match(/[{([]/g) || []).length;
      const closes = (trimmed.match(/[}\])]/g) || []).length;
      const tagOpen =
        activeEditorLang === "html" &&
        /<[a-zA-Z][^>]*>[^<]*$/.test(trimmed) &&
        !trimmed.startsWith("</") &&
        !trimmed.endsWith("/>");
      if (opens > closes || tagOpen) {
        indent++;
      }
      return outLine;
    });
    updateDraftCode(formatted.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd());
  }

  const actionsRef = useRef({ run: null, submit: null });

  useEffect(() => {
    actionsRef.current = { run: executeCurrentTests, submit: handleSubmitSolution };
  });

  useEffect(() => {
    function handleShortcut(e) {
      if (!(e.metaKey || e.ctrlKey) || e.key !== "Enter") return;
      e.preventDefault();
      if (e.shiftKey) {
        actionsRef.current.submit?.();
      } else {
        actionsRef.current.run?.();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background w-full max-w-full overflow-x-clip">
      <Navbar
        solvedCount={(practiceState.solvedIds || []).length}
        leadProfile={practiceState.leadProfile}
        onOpenAuth={() => setAuthModalOpen(true)}
        totalProblems={indexList.length || 10200}
      />

      {/* Workspace Sub-Header */}
      <div className="border-b border-border bg-surface px-3 sm:px-6 py-2.5 w-full max-w-full">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2 sm:px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover shrink-0"
            >
              <FiArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden xs:inline sm:inline">Catalog</span>
            </Link>

              <button
                type="button"
                onClick={() => {
                  setInterviewMode((prev) => {
                    const next = !prev;
                    if (next && (leftTab === "hints" || leftTab === "solution")) {
                      setLeftTab("problem");
                    }
                    if (next) {
                      setElapsedSec(0);
                      setTimerRunning(true);
                    }
                    return next;
                  });
                }}
                title="Toggle Mock Interview Mode (locks Hints & Reference Solution)"
                className={`hidden sm:inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  interviewMode
                    ? "border-rose-500/45 bg-rose-500/15 text-rose-500"
                    : "border-border bg-surface-muted text-muted hover:text-foreground"
                }`}
              >
                <FiLock className="h-3 w-3" />
                <span>{interviewMode ? "Mock Mode ON" : "Mock Mode"}</span>
              </button>

            {problem && (
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-xs font-bold text-muted shrink-0">
                  #{problem.id}
                </span>
                <h1 className="font-heading text-sm sm:text-base font-bold text-foreground truncate">
                  {problem.title}
                </h1>
                <span
                  className={`hidden sm:inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold shrink-0 ${
                    DIFFICULTY_BADGE[problem.difficulty] || ""
                  }`}
                >
                  {problem.difficulty}
                </span>
                {isSolved && (
                  <FiCheckCircle
                    className="h-4 w-4 text-emerald-500 shrink-0"
                    title="Solved"
                  />
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Stopwatch */}
            <div className="flex items-center gap-1 sm:gap-1.5 rounded-lg border border-border bg-surface-muted px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-mono text-foreground">
              <FiClock className="h-3 sm:h-3.5 w-3 sm:w-3.5 text-violet-500 shrink-0" />
              <span>{formatTimer(elapsedSec)}</span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? "Pause timer" : "Resume timer"}
                className="ml-0.5 text-muted hover:text-foreground cursor-pointer p-0.5"
              >
                {timerRunning ? <FiPause className="h-3 w-3" /> : <FiPlay className="h-3 w-3" />}
              </button>
              <button
                type="button"
                onClick={() => setElapsedSec(0)}
                aria-label="Reset timer"
                className="hidden sm:inline-block text-muted hover:text-foreground cursor-pointer p-0.5"
              >
                <FiRotateCcw className="h-3 w-3" />
              </button>
            </div>

              <button
                type="button"
                onClick={() => {
                  setInterviewMode((prev) => {
                    const next = !prev;
                    if (next && (leftTab === "hints" || leftTab === "solution")) {
                      setLeftTab("problem");
                    }
                    if (next) {
                      setElapsedSec(0);
                      setTimerRunning(true);
                    }
                    return next;
                  });
                }}
                title="Toggle Mock Interview Mode (locks Hints & Reference Solution)"
                className={`hidden sm:inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  interviewMode
                    ? "border-rose-500/45 bg-rose-500/15 text-rose-500"
                    : "border-border bg-surface-muted text-muted hover:text-foreground"
                }`}
              >
                <FiLock className="h-3 w-3" />
                <span>{interviewMode ? "Mock Mode ON" : "Mock Mode"}</span>
              </button>

            {problem && (
              <button
                type="button"
                onClick={toggleBookmark}
                aria-label="Bookmark problem"
                className={`rounded-lg border p-1.5 text-xs transition-colors cursor-pointer ${
                  isBookmarked
                    ? "border-amber-500/40 bg-amber-500/15 text-amber-500"
                    : "border-border bg-surface-muted text-muted hover:text-foreground"
                }`}
              >
                <FiBookmark className="h-4 w-4" />
              </button>
            )}

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={!prevProblem}
                onClick={() =>
                  prevProblem &&
                  router.push(`/problem?slug=${encodeURIComponent(prevProblem.slug)}`)
                }
                aria-label="Previous problem"
                className="rounded-lg border border-border bg-surface-muted p-1.5 text-foreground hover:bg-surface-hover disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={!nextProblem}
                onClick={() =>
                  nextProblem &&
                  router.push(`/problem?slug=${encodeURIComponent(nextProblem.slug)}`)
                }
                aria-label="Next problem"
                className="rounded-lg border border-border bg-surface-muted p-1.5 text-foreground hover:bg-surface-hover disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="flex-1 flex items-center justify-center p-10 text-sm text-muted">
          Loading interactive workspace...
        </div>
      ) : loadError || !problem ? (
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-3">
          <p className="text-base font-semibold text-foreground">
            {loadError || "Problem unavailable."}
          </p>
          <Link
            href="/"
            className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Return to Catalog
          </Link>
        </div>
      ) : isGated ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-3xl border border-border bg-surface p-8 text-center space-y-4 shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-500">
              <FiLock className="h-7 w-7" />
            </div>
            <h2 className="font-heading text-xl font-bold text-foreground">
              Free 20-Problem Limit Reached
            </h2>
            <p className="text-sm text-muted">
              You&apos;ve solved{" "}
              <strong className="text-foreground">
                {(practiceState.solvedIds || []).length}
              </strong>{" "}
              problems free without login! Sign in once for free to unlock Problem #{problem.id} and
              all remaining {Math.max(1, (indexList.length || 10200) - FREE_SOLVED_LIMIT).toLocaleString()} challenges.
            </p>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 cursor-pointer"
            >
              Unlock All {(indexList.length || 10200).toLocaleString()} Free Now
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col mx-auto w-full max-w-[1600px] min-w-0 overflow-x-clip">
          {/* Mobile Section Switcher */}
          <div className="lg:hidden flex border-b border-border bg-surface-muted px-3 py-2 gap-1.5 w-full min-w-0">
            {[
              { id: "problem", label: "Problem & Hints" },
              { id: "code", label: problem.type === "mcq" ? "Options" : "Code Editor" },
              { id: "output", label: "Preview & Tests" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMobileSection(tab.id)}
                className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  mobileSection === tab.id
                    ? "bg-violet-600 text-white"
                    : "bg-surface text-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-175px)] min-w-0 w-full">
            {/* LEFT PANE: Problem Description, Hints, Solution, Notes */}
            <aside
              className={`lg:col-span-5 border-r border-border bg-surface flex flex-col min-w-0 w-full overflow-x-hidden ${
                focusMode
                  ? "hidden"
                  : mobileSection === "problem"
                  ? "flex"
                  : "hidden lg:flex"
              }`}
            >
              <div className="flex border-b border-border bg-surface-muted/60 px-3 pt-2 gap-1 overflow-x-auto">
                {[
                  { id: "problem", label: "Description", icon: FiFileText },
                  { id: "hints", label: "Hints", icon: FiHelpCircle },
                  { id: "solution", label: "Solution", icon: FiCode },
                  { id: "notes", label: "My Notes", icon: FiBookmark },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = leftTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setLeftTab(t.id)}
                      className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? "border-violet-500 text-foreground"
                          : "border-transparent text-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                {leftTab === "problem" && (
                  <>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(problem.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                      {(problem.companies || []).map((c) => (
                        <span
                          key={c}
                          className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-500 dark:text-indigo-300"
                        >
                          {c}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-3 text-sm leading-relaxed text-foreground">
                      <p className="whitespace-pre-line">{problem.prompt}</p>
                    </div>

                    {problem.examples?.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                          Examples
                        </h3>
                        {problem.examples.map((ex, i) => (
                          <div
                            key={i}
                            className="rounded-xl border border-border bg-surface-muted p-3.5 font-mono text-xs space-y-1.5"
                          >
                            <div>
                              <span className="text-muted">Input: </span>
                              <span className="text-foreground break-all">{ex.input}</span>
                            </div>
                            <div>
                              <span className="text-muted">Expected: </span>
                              <span className="text-emerald-500 break-all">{ex.output}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {problem.constraints?.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                          Requirements
                        </h3>
                        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted">
                          {problem.constraints.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {similarProblems.length > 0 && (
                      <div className="space-y-2.5 pt-2 border-t border-border">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                          Similar Practice Questions
                        </h3>
                        <div className="space-y-2">
                          {similarProblems.map((sim) => {
                            const simSolved = solvedSet.has(sim.id);
                            return (
                              <Link
                                key={sim.slug}
                                href={`/problem?slug=${encodeURIComponent(sim.slug)}`}
                                className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs hover:border-violet-500/40 transition-colors"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  {simSolved ? (
                                    <FiCheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                                  ) : (
                                    <span className="font-mono text-[11px] text-muted shrink-0">
                                      #{sim.id}
                                    </span>
                                  )}
                                  <span className="font-semibold text-foreground truncate">
                                    {sim.title}
                                  </span>
                                </div>
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold shrink-0 ${
                                    DIFFICULTY_BADGE[sim.difficulty] || ""
                                  }`}
                                >
                                  {sim.difficulty}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Contextual Course & E-Book Resource Card */}
                    <div className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/10 to-indigo-500/5 p-4 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-violet-500 dark:text-violet-300">
                        {promo.eyebrow}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                        {promo.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <a
                          href={promo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:opacity-95"
                        >
                          <span>{promo.ctaLabel}</span>
                          <FiExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href={promo.secondaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover"
                        >
                          <span>{promo.secondaryLabel}</span>
                        </a>
                      </div>
                    </div>
                  </>
                )}

                {leftTab === "hints" && (
                  interviewMode ? (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs sm:text-sm text-foreground space-y-2">
                      <p className="font-bold text-rose-500">Mock Interview Mode Active</p>
                      <p className="text-muted">
                        Hints are locked while practicing in timed Mock Mode. Switch off Mock Mode above if you want guidance.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-foreground">Step-by-Step Hints</h3>
                      {(problem.hints || []).map((hint, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-border bg-surface-muted p-3.5 text-sm text-foreground"
                        >
                          <span className="font-bold text-violet-500 mr-2">
                            Hint {idx + 1}:
                          </span>
                          {hint}
                        </div>
                      ))}
                    </div>
                  )
                )}

                {leftTab === "solution" && (
                  interviewMode ? (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs sm:text-sm text-foreground space-y-2">
                      <p className="font-bold text-rose-500">Reference Solution Locked</p>
                      <p className="text-muted">
                        Disable Mock Mode in the top bar once you finish attempting this challenge.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-foreground">
                          Reference Solution
                        </h3>
                        {problem.type !== "mcq" && (
                          <button
                            type="button"
                            onClick={loadSolutionIntoEditor}
                            className="rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                          >
                            Load Into Editor
                          </button>
                        )}
                      </div>

                      {problem.type === "mcq" ? (
                        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2 text-sm">
                          <p className="font-bold text-emerald-500">
                            Correct Answer: Option{" "}
                            {String.fromCharCode(65 + problem.correctIndex)}
                          </p>
                          <p className="text-foreground">{problem.explanation}</p>
                        </div>
                      ) : problem.type === "react" || problem.type === "html-css" ? (
                        Object.entries(problem.solutionFiles || {}).map(([fname, code]) => (
                          <div key={fname} className="space-y-1.5">
                            <p className="font-mono text-xs font-semibold text-muted">
                              {fname}
                            </p>
                            <pre className="overflow-x-auto rounded-xl border border-border bg-surface-muted p-3 font-mono text-xs text-foreground">
                              {code}
                            </pre>
                          </div>
                        ))
                      ) : (
                        <pre className="overflow-x-auto rounded-xl border border-border bg-surface-muted p-4 font-mono text-xs text-foreground">
                          {problem.solutionCode}
                        </pre>
                      )}
                    </div>
                  )
                )}

                {leftTab === "notes" && (
                  <div className="space-y-2.5 h-full flex flex-col">
                    <p className="text-xs text-muted">
                      Personal interview revision notes (auto-saved in your browser):
                    </p>
                    <textarea
                      value={practiceState.notesBySlug?.[problem.slug] || ""}
                      onChange={(e) => updateNotes(e.target.value)}
                      placeholder="Write time complexity, edge cases, or approach notes..."
                      rows={12}
                      className="w-full flex-1 rounded-xl border border-border bg-surface-muted p-3 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </aside>

            {/* RIGHT PANE: Editor / MCQ + Live Preview / Tests / Console */}
            <section
              className={`${
                focusMode ? "lg:col-span-12" : "lg:col-span-7"
              } flex flex-col bg-background min-w-0 w-full overflow-x-hidden`}
            >
              {problem.type === "mcq" ? (
                <div
                  className={`flex-1 overflow-y-auto p-5 sm:p-6 space-y-5 ${
                    mobileSection === "problem" ? "hidden lg:block" : "block"
                  }`}
                >
                  {problem.codeSnippet && (
                    <div className="rounded-2xl border border-border bg-surface overflow-hidden">
                      <div className="border-b border-border bg-surface-muted px-4 py-2 font-mono text-xs font-semibold text-muted">
                        snippet.js
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm text-foreground">
                        {problem.codeSnippet}
                      </pre>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      Choose the Correct Option
                    </p>
                    {(problem.options || []).map((opt, idx) => {
                      const picked = selectedMcq === idx;
                      const isRight = idx === problem.correctIndex;
                      let stateStyle = "border-border bg-surface hover:border-violet-500/50";
                      if (mcqChecked) {
                        if (isRight) {
                          stateStyle = "border-emerald-500 bg-emerald-500/10";
                        } else if (picked && !isRight) {
                          stateStyle = "border-rose-500 bg-rose-500/10";
                        }
                      } else if (picked) {
                        stateStyle = "border-violet-500 bg-violet-500/10";
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSelectedMcq(idx);
                            setMcqChecked(false);
                          }}
                          className={`w-full flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${stateStyle}`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-surface-muted font-mono text-xs font-bold text-foreground">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-sm font-medium text-foreground">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {mcqChecked && (
                    <div
                      className={`rounded-2xl border p-4 text-sm space-y-1.5 ${
                        selectedMcq === problem.correctIndex
                          ? "border-emerald-500/30 bg-emerald-500/10 text-foreground"
                          : "border-rose-500/30 bg-rose-500/10 text-foreground"
                      }`}
                    >
                      <p className="font-bold">
                        {selectedMcq === problem.correctIndex
                          ? "Spot On! Correct Answer."
                          : "Not quite right — check the explanation:"}
                      </p>
                      <p className="text-muted">{problem.explanation}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-1 flex flex-col min-h-0">
                  {/* Top Editor Area */}
                  <div
                    className={`flex flex-col border-b border-border bg-surface ${
                      mobileSection === "code" ? "flex flex-1" : "hidden lg:flex lg:h-[52%]"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-border bg-surface-muted/70 px-3 py-1.5">
                      <div className="flex items-center gap-1">
                        {fileTabs.map((fname) => (
                          <button
                            key={fname}
                            type="button"
                            onClick={() => setActiveFileTab(fname)}
                            className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                              activeFileTab === fname || fileTabs.length === 1
                                ? "bg-surface text-foreground border border-border"
                                : "text-muted hover:text-foreground"
                            }`}
                          >
                            {fname}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={formatCurrentCode}
                          title="Format code cleanly"
                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted hover:text-foreground cursor-pointer"
                        >
                          <FiAlignLeft className="h-3 w-3" />
                          <span className="hidden sm:inline">Format</span>
                        </button>

                        <button
                          type="button"
                          onClick={resetStarterCode}
                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted hover:text-foreground cursor-pointer"
                        >
                          <FiRefreshCw className="h-3 w-3" />
                          <span>Reset</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setFocusMode((f) => !f)}
                          title={focusMode ? "Exit Focus Mode" : "Expand Workspace"}
                          className="hidden lg:inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted hover:text-foreground cursor-pointer"
                        >
                          {focusMode ? (
                            <FiMinimize2 className="h-3.5 w-3.5" />
                          ) : (
                            <FiMaximize2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 min-h-[260px]">
                      <CodeMirrorEditor
                        value={activeEditorCode}
                        onChange={updateDraftCode}
                        language={activeEditorLang}
                        theme={theme}
                      />
                    </div>
                  </div>

                  {/* Bottom Preview / Test Results / Console Area */}
                  <div
                    className={`flex flex-col bg-surface min-h-[260px] ${
                      mobileSection === "output" ? "flex flex-1" : "hidden lg:flex lg:h-[48%]"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-border bg-surface-muted/70 px-3 py-1.5">
                      <div className="flex items-center gap-1.5">
                        {(problem.type === "react" || problem.type === "html-css") && (
                          <button
                            type="button"
                            onClick={() => setRightBottomTab("preview")}
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                              rightBottomTab === "preview"
                                ? "bg-surface text-foreground border border-border"
                                : "text-muted hover:text-foreground"
                            }`}
                          >
                            <FiEye className="h-3.5 w-3.5 text-violet-500" />
                            <span>Live Preview</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setRightBottomTab("tests")}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                            rightBottomTab === "tests"
                              ? "bg-surface text-foreground border border-border"
                              : "text-muted hover:text-foreground"
                          }`}
                        >
                          <FiCheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                          <span>
                            Test Results
                            {testOutcome?.results?.length
                              ? ` (${testOutcome.results.filter((r) => r.passed).length}/${
                                  testOutcome.results.length
                                })`
                              : ""}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setRightBottomTab("console")}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                            rightBottomTab === "console"
                              ? "bg-surface text-foreground border border-border"
                              : "text-muted hover:text-foreground"
                          }`}
                        >
                          <FiTerminal className="h-3.5 w-3.5" />
                          <span>Console ({consoleLogs.length})</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-3.5">
                      {/* Keep iframe mounted cleanly when preview active or React/HTML testing */}
                      {(problem.type === "react" || problem.type === "html-css") && (
                        <iframe
                          title="Interactive Component Preview"
                          srcDoc={previewSrcDoc}
                          sandbox="allow-scripts"
                          className={`w-full h-full min-h-[220px] rounded-xl border border-border bg-[#0c0c14] ${
                            rightBottomTab === "preview" ? "block" : "hidden"
                          }`}
                        />
                      )}

                      {rightBottomTab === "tests" && (
                        <div className="space-y-2.5">
                          {running && (
                            <p className="text-xs font-medium text-violet-500">
                              Executing automated test assertions...
                            </p>
                          )}

                          {testOutcome?.compileError && (
                            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 font-mono text-xs text-rose-500 whitespace-pre-wrap">
                              {testOutcome.compileError}
                            </div>
                          )}

                          {!running && !testOutcome && (
                            <p className="text-xs sm:text-sm text-muted py-4 text-center">
                              Click <strong className="text-foreground">Run Tests</strong> below to
                              validate your implementation against automated checks.
                            </p>
                          )}

                          {(testOutcome?.results || []).map((r) => (
                            <div
                              key={r.index}
                              className={`rounded-xl border p-3 text-xs space-y-1 ${
                                r.passed
                                  ? "border-emerald-500/30 bg-emerald-500/10"
                                  : "border-rose-500/30 bg-rose-500/10"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 font-semibold text-foreground">
                                  {r.passed ? (
                                    <FiCheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                                  ) : (
                                    <FiXCircle className="h-4 w-4 text-rose-500 shrink-0" />
                                  )}
                                  <span>
                                    Case #{r.index}: {r.label}
                                  </span>
                                </div>
                                <span className="font-mono text-[11px] text-muted">
                                  {r.ms}ms
                                </span>
                              </div>

                              {!r.passed && (
                                <div className="pl-6 font-mono text-[11px] space-y-0.5 text-muted">
                                  <div>Expected: {r.expected}</div>
                                  <div className="text-rose-500">Actual: {r.actual}</div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {rightBottomTab === "console" && (
                        <div className="space-y-1.5 font-mono text-xs">
                          {consoleLogs.length === 0 ? (
                            <p className="text-muted py-4 text-center font-sans">
                              Use `console.log(...)` in your code to inspect values here.
                            </p>
                          ) : (
                            consoleLogs.map((l, idx) => (
                              <div
                                key={idx}
                                className={`rounded-lg px-2.5 py-1.5 border ${
                                  l.level === "error"
                                    ? "border-rose-500/30 bg-rose-500/10 text-rose-400"
                                    : l.level === "warn"
                                    ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                                    : "border-border bg-surface-muted text-foreground"
                                }`}
                              >
                                {l.text}
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Sticky Action Footer */}
              <div className="sticky bottom-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md px-3 sm:px-4 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-xs font-medium min-w-0 truncate">
                  {submitBanner ? (
                    <span
                      className={
                        submitBanner.ok
                          ? "text-emerald-500 font-semibold"
                          : "text-rose-500 font-semibold"
                      }
                    >
                      {submitBanner.text}
                    </span>
                  ) : (
                    <span className="text-muted">
                      {(practiceState.solvedIds || []).length} / {FREE_SOLVED_LIMIT} Free
                      Milestone {!practiceState.leadProfile ? "Unlocked" : "Completed"}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                  <button
                    type="button"
                    disabled={running || (problem.type === "mcq" && selectedMcq === null)}
                    onClick={executeCurrentTests}
                    title="Shortcut: Cmd/Ctrl + Enter"
                    className="flex-1 sm:flex-initial min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-muted px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-foreground hover:bg-surface-hover disabled:opacity-50 cursor-pointer"
                  >
                    <FiPlay className="h-3.5 w-3.5 text-violet-500" />
                    <span>{problem.type === "mcq" ? "Check Answer" : "Run Tests"}</span>
                    <kbd className="hidden md:inline-block rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted border border-border">
                      ⌘↵
                    </kbd>
                  </button>

                  <button
                    type="button"
                    disabled={running || (problem.type === "mcq" && selectedMcq === null)}
                    onClick={handleSubmitSolution}
                    title="Shortcut: Cmd/Ctrl + Shift + Enter"
                    className="flex-1 sm:flex-initial min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
                  >
                    <FiCheckCircle className="h-4 w-4" />
                    <span>{running ? "Running..." : "Submit Solution"}</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      <LeadAuthModal
        isOpen={authModalOpen}
        onClose={() => {
          if (!isGated) setAuthModalOpen(false);
        }}
        practiceState={practiceState}
        onAuthComplete={handleAuthComplete}
        solvedCount={(practiceState.solvedIds || []).length}
        reason={isGated ? "hard-lock" : "gate"}
      />
    </div>
  );
}
