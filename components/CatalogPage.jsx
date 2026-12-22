"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiSearch,
  FiCheckCircle,
  FiCircle,
  FiBookmark,
  FiLock,
  FiClock,
  FiShuffle,
  FiPlay,
  FiCode,
  FiCpu,
  FiLayers,
  FiLayout,
  FiHelpCircle,
  FiTerminal,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiFilter,
  FiAward,
  FiCalendar,
  FiTrendingUp,
} from "react-icons/fi";
import Navbar from "@/components/Navbar";
import LeadAuthModal from "@/components/LeadAuthModal";
import {
  MonthlyStreakCalendar,
  TrendingCompaniesCard,
} from "@/components/LeetCalendarSidebar";
import {
  DEFAULT_PRACTICE_STATE,
  FREE_SOLVED_LIMIT,
  computeStreakStats,
  loadPracticeState,
  requiresLoginGate,
  savePracticeState,
  syncCloudProgressIfLoggedIn,
  updateWhatsAppForLead,
} from "@/lib/practiceStore";
import {
  STUDY_PLANS,
  buildTrackRankMap,
  getDailyChallengeProblem,
  getStudyPlanStats,
  matchesStudyPlan,
} from "@/lib/studyPlans";

const TRACK_META = [
  { id: "all", label: "All Problems", icon: FiLayers },
  { id: "js", label: "JavaScript", icon: FiCode },
  { id: "dsa", label: "DSA", icon: FiCpu },
  { id: "python", label: "Python", icon: FiTerminal },
  { id: "java", label: "Java", icon: FiCode },
  { id: "react", label: "React UI", icon: FiLayout },
  { id: "html-css", label: "HTML / CSS", icon: FiLayout },
  { id: "mcq", label: "Output & MCQs", icon: FiHelpCircle },
];

const DIFFICULTY_STYLES = {
  Easy: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/25",
  Medium: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/25",
  Hard: "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/25",
};

const TRACK_BADGE_LABELS = {
  js: "JavaScript",
  dsa: "DSA",
  python: "Python",
  java: "Java",
  react: "React UI",
  "html-css": "HTML/CSS",
  mcq: "Output & MCQ",
};

const PAGE_SIZE = 25;

export default function CatalogPage() {
  const router = useRouter();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [practiceState, setPracticeState] = useState(DEFAULT_PRACTICE_STATE);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [quickWhatsapp, setQuickWhatsapp] = useState("");
  const [savingWhatsapp, setSavingWhatsapp] = useState(false);
  const [whatsappDismissed, setWhatsappDismissed] = useState(false);
  const [whatsappError, setWhatsappError] = useState("");

  const [track, setTrack] = useState("all");
  const [studyPlan, setStudyPlan] = useState("all");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const [companyFilter, setCompanyFilter] = useState("All");
  const [tagFilter, setTagFilter] = useState("All");
  const [topicsExpanded, setTopicsExpanded] = useState(false);
  const [sortBy, setSortBy] = useState("id");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        const res = await fetch("/data/problems-index.json");
        const data = await res.json();
        if (!cancelled && Array.isArray(data)) {
          setProblems(data);
        }
      } catch {
        // ignore offline fallback
      } finally {
        if (!cancelled) setLoading(false);
      }

      const local = loadPracticeState();
      setPracticeState(local);
      const synced = await syncCloudProgressIfLoggedIn(local);
      if (!cancelled) setPracticeState(synced);
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const solvedSet = useMemo(
    () => new Set(practiceState.solvedIds || []),
    [practiceState.solvedIds]
  );
  const bookmarkedSet = useMemo(
    () => new Set(practiceState.bookmarkedIds || []),
    [practiceState.bookmarkedIds]
  );

  const trackCounts = useMemo(() => {
    const counts = {
      all: problems.length,
      js: 0,
      dsa: 0,
      python: 0,
      java: 0,
      react: 0,
      "html-css": 0,
      mcq: 0,
    };
    for (const p of problems) {
      if (counts[p.track] !== undefined) counts[p.track]++;
    }
    return counts;
  }, [problems]);

  const { allCompanies, allTags, topTopicCounts, difficultyTotals, solvedByDiff } = useMemo(() => {
    const compSet = new Set();
    const tagCounts = {};
    const totals = { Easy: 0, Medium: 0, Hard: 0 };
    const solvedD = { Easy: 0, Medium: 0, Hard: 0 };
    for (const p of problems) {
      if (totals[p.difficulty] !== undefined) totals[p.difficulty]++;
      if (solvedSet.has(p.id) && solvedD[p.difficulty] !== undefined) {
        solvedD[p.difficulty]++;
      }
      for (const c of p.companies || []) compSet.add(c);
      for (const t of p.tags || []) {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      }
    }
    const sortedTopics = Object.entries(tagCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    return {
      allCompanies: ["All", ...Array.from(compSet).sort()],
      allTags: ["All", ...Object.keys(tagCounts).sort()],
      topTopicCounts: sortedTopics.slice(0, 18),
      difficultyTotals: totals,
      solvedByDiff: solvedD,
    };
  }, [problems, solvedSet]);

  const trackRankMap = useMemo(() => buildTrackRankMap(problems), [problems]);
  const dailyChallenge = useMemo(() => getDailyChallengeProblem(problems), [problems]);
  const streakStats = useMemo(
    () => computeStreakStats(practiceState.activityDates),
    [practiceState.activityDates]
  );

  const deferredSearch = useDeferredValue(search);

  const filteredProblems = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    const diffRank = { Easy: 1, Medium: 2, Hard: 3 };

    const list = problems.filter((p) => {
      if (!matchesStudyPlan(p, studyPlan, trackRankMap)) return false;
      if (track !== "all" && p.track !== track) return false;
      if (difficulty !== "All" && p.difficulty !== difficulty) return false;
      if (companyFilter !== "All" && !(p.companies || []).includes(companyFilter)) {
        return false;
      }
      if (tagFilter !== "All" && !(p.tags || []).includes(tagFilter)) return false;

      if (statusFilter === "solved" && !solvedSet.has(p.id)) return false;
      if (statusFilter === "unsolved" && solvedSet.has(p.id)) return false;
      if (statusFilter === "bookmarked" && !bookmarkedSet.has(p.id)) return false;

      if (q) {
        const hay = `${p.id} ${p.title} ${p.summary} ${(p.tags || []).join(" ")} ${(
          p.companies || []
        ).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "difficulty") {
      list.sort((a, b) => (diffRank[a.difficulty] || 9) - (diffRank[b.difficulty] || 9));
    } else if (sortBy === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list.sort((a, b) => a.id - b.id);
    }
    return list;
  }, [
    problems,
    studyPlan,
    trackRankMap,
    track,
    difficulty,
    companyFilter,
    tagFilter,
    statusFilter,
    deferredSearch,
    sortBy,
    solvedSet,
    bookmarkedSet,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredProblems.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function resetAllFilters() {
    setTrack("all");
    setStudyPlan("all");
    setSearch("");
    setDifficulty("All");
    setStatusFilter("all");
    setCompanyFilter("All");
    setTagFilter("All");
    setSortBy("id");
    setPage(1);
  }

  function toggleBookmark(id, e) {
    e.preventDefault();
    e.stopPropagation();
    const cur = practiceState.bookmarkedIds || [];
    const nextIds = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    const nextState = { ...practiceState, bookmarkedIds: nextIds };
    setPracticeState(nextState);
    savePracticeState(nextState);
  }

  function handleContinueSolving() {
    const nextUnsolved =
      problems.find((p) => !solvedSet.has(p.id) && !requiresLoginGate(p, practiceState)) ||
      problems[0];
    if (nextUnsolved) {
      router.push(`/problem?slug=${encodeURIComponent(nextUnsolved.slug)}`);
    }
  }

  function handleRandomProblem() {
    const pool = filteredProblems.filter((p) => !requiresLoginGate(p, practiceState));
    const source = pool.length > 0 ? pool : problems;
    if (source.length === 0) return;
    const pick = source[Math.floor(Math.random() * source.length)];
    router.push(`/problem?slug=${encodeURIComponent(pick.slug)}`);
  }

  function handleAuthComplete(nextState) {
    setPracticeState(nextState);
    setAuthModalOpen(false);
  }

  const solvedCount = solvedSet.size;
  const freeProgressPct = Math.min(100, Math.round((solvedCount / FREE_SOLVED_LIMIT) * 100));

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-background">
      <Navbar
        solvedCount={solvedCount}
        leadProfile={practiceState.leadProfile}
        onOpenAuth={() => setAuthModalOpen(true)}
        totalProblems={problems.length || 10200}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-3 sm:px-6 py-6 sm:py-8">
        {/* Hero & Progress Overview */}
        <section className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                <FiAward className="h-3.5 w-3.5" />
                <span>In-Browser IDE · First {FREE_SOLVED_LIMIT} Problems 100% Login-Free</span>
              </div>

              <h1 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                Master{" "}
                <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                  {(problems.length || 10200).toLocaleString()}+ Interview Challenges
                </span>{" "}
                Directly in Your Browser
              </h1>

              <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                Write real JavaScript polyfills, Python &amp; Java algorithms, FAANG/Indian product-company DSA problems, live interactive React UI components, HTML/CSS layouts, and tricky output rounds.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleContinueSolving}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <FiPlay className="h-4 w-4" />
                  <span>{solvedCount > 0 ? "Continue Solving" : "Start Problem #1 Free"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleRandomProblem}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
                >
                  <FiShuffle className="h-4 w-4 text-violet-500" />
                  <span>Surprise Me</span>
                </button>

                <Link
                  href="/playground"
                  className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-600 dark:text-violet-300 hover:bg-violet-500/20 transition-colors"
                >
                  <FiCode className="h-4 w-4" />
                  <span>Playground (17 Langs)</span>
                </Link>

                <Link
                  href="/resume-builder"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  <FiAward className="h-4 w-4" />
                  <span>ATS Resume Builder</span>
                </Link>

                <Link
                  href="/project-ideas"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-colors"
                >
                  <FiCpu className="h-4 w-4" />
                  <span>Project Ideas (108)</span>
                </Link>
              </div>
            </div>

            {/* KPI & Difficulty Panel */}
            <div className="lg:col-span-5 rounded-2xl border border-border bg-surface-muted/70 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-muted">Overall Solved</p>
                  <p className="font-heading text-2xl font-bold text-foreground">
                    {solvedCount}{" "}
                    <span className="text-sm font-normal text-muted">/ {problems.length || 10200}</span>
                  </p>
                </div>
                <div className="text-right">
                  {practiceState.leadProfile ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                      All {(problems.length || 10200).toLocaleString()} Unlocked
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAuthModalOpen(true)}
                      className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300 hover:bg-violet-500/25 cursor-pointer"
                    >
                      {Math.max(0, FREE_SOLVED_LIMIT - solvedCount)} Free Left
                    </button>
                  )}
                </div>
              </div>

              {/* Free 20 milestone bar */}
              {!practiceState.leadProfile && (
                <div>
                  <div className="flex justify-between text-[11px] font-medium text-muted mb-1">
                    <span>No-Login Free Pass</span>
                    <span>
                      {Math.min(solvedCount, FREE_SOLVED_LIMIT)} / {FREE_SOLVED_LIMIT}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500"
                      style={{ width: `${freeProgressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Difficulty Breakdown */}
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {[
                  { label: "Easy", color: "text-emerald-500", bar: "bg-emerald-500" },
                  { label: "Medium", color: "text-amber-500", bar: "bg-amber-500" },
                  { label: "Hard", color: "text-rose-500", bar: "bg-rose-500" },
                ].map((d) => {
                  const tot = difficultyTotals[d.label] || 1;
                  const done = solvedByDiff[d.label] || 0;
                  const pct = Math.round((done / tot) * 100);
                  return (
                    <div
                      key={d.label}
                      className="rounded-xl border border-border bg-surface p-2.5"
                    >
                      <p className={`text-[11px] font-semibold ${d.color}`}>{d.label}</p>
                      <p className="text-sm font-bold text-foreground mt-0.5">
                        {done}
                        <span className="text-[11px] font-normal text-muted">/{tot}</span>
                      </p>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                        <div className={`h-full ${d.bar}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Streak Summary + LinkedIn Milestone Share */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-muted font-medium">
                  <FiTrendingUp className="h-3.5 w-3.5 text-amber-500" />
                  <span>
                    Streak: <strong className="text-foreground">{streakStats.currentStreak}d</strong> ·
                    Best: <strong className="text-foreground">{streakStats.longestStreak}d</strong>
                  </span>
                </span>
                <a
                  href={`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(
                    `Practicing engineering interviews on MohitDecodes Practice Lab — ${solvedCount} problems solved with a ${streakStats.currentStreak}-day streak! Try free at https://practice.mohitdecodes.in`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-violet-500 hover:underline"
                >
                  Share on LinkedIn →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Optional 1-Tap WhatsApp Completion Strip for Google OAuth users */}
        {practiceState.leadProfile &&
          !practiceState.leadProfile.whatsapp &&
          !whatsappDismissed && (
            <section className="mt-4 rounded-2xl border border-violet-500/35 bg-gradient-to-r from-violet-500/10 via-surface to-indigo-500/10 p-3.5 sm:p-4">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setWhatsappError("");
                  setSavingWhatsapp(true);
                  try {
                    const updated = await updateWhatsAppForLead({
                      whatsapp: quickWhatsapp,
                      state: practiceState,
                    });
                    setPracticeState(updated);
                    setQuickWhatsapp("");
                  } catch (err) {
                    setWhatsappError(err?.message || "Invalid WhatsApp number.");
                  } finally {
                    setSavingWhatsapp(false);
                  }
                }}
                className="flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-foreground">
                    Welcome, {practiceState.leadProfile.fullName}! Add WhatsApp for Free Interview Sheets &amp; Cohort Alerts
                  </p>
                  {whatsappError && (
                    <p className="text-[11px] font-medium text-rose-500 mt-0.5">{whatsappError}</p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="tel"
                    required
                    value={quickWhatsapp}
                    onChange={(e) => setQuickWhatsapp(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="rounded-xl border border-border bg-surface px-3 py-1.5 text-xs text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={savingWhatsapp}
                    className="rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-violet-500 disabled:opacity-50 cursor-pointer"
                  >
                    {savingWhatsapp ? "Saving..." : "Save WhatsApp"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setWhatsappDismissed(true)}
                    className="text-xs font-semibold text-muted hover:text-foreground px-2 py-1 cursor-pointer"
                  >
                    Skip
                  </button>
                </div>
              </form>
            </section>
          )}

        {/* Daily Challenge & Curated Interview Study Sheets */}
        <section className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {dailyChallenge && (
            <Link
              href={`/problem?slug=${encodeURIComponent(dailyChallenge.slug)}`}
              className="lg:col-span-4 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-600/15 via-surface to-indigo-600/10 p-4 flex flex-col justify-between gap-3 hover:border-violet-500 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-bold text-violet-600 dark:text-violet-300">
                    <FiCalendar className="h-3 w-3" />
                    <span>Daily Interview Pick</span>
                  </span>
                  <span className="font-mono text-xs text-muted">#{dailyChallenge.id}</span>
                </div>
                <h2 className="font-heading text-base font-bold text-foreground">
                  {dailyChallenge.title}
                </h2>
                <p className="text-xs text-muted line-clamp-2">{dailyChallenge.summary}</p>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-violet-500 dark:text-violet-300 pt-1">
                <span>
                  {TRACK_BADGE_LABELS[dailyChallenge.track] || dailyChallenge.track} ·{" "}
                  {dailyChallenge.difficulty}
                </span>
                <span>Solve Today →</span>
              </div>
            </Link>
          )}

          <div className="lg:col-span-8 flex gap-3 overflow-x-auto pb-1">
            {STUDY_PLANS.map((plan) => {
              const stats = getStudyPlanStats(plan, problems, solvedSet, trackRankMap);
              const active = studyPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    const next = active ? "all" : plan.id;
                    setStudyPlan(next);
                    setTrack(next === "all" ? "all" : plan.track);
                    setPage(1);
                  }}
                  className={`min-w-[215px] max-w-[240px] shrink-0 rounded-2xl border p-4 text-left flex flex-col justify-between gap-2.5 transition-all cursor-pointer ${
                    active
                      ? "border-violet-500 bg-violet-600/10 shadow-sm"
                      : "border-border bg-surface hover:border-violet-500/40"
                  }`}
                >
                  <div className="space-y-1">
                    <span className="inline-block rounded-md bg-surface-muted border border-border px-2 py-0.5 text-[10px] font-bold text-muted">
                      {plan.badge}
                    </span>
                    <h3 className="font-heading text-sm font-bold text-foreground leading-snug">
                      {plan.title}
                    </h3>
                    <p className="text-[11px] text-muted line-clamp-2">{plan.subtitle}</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-semibold">
                      <span className="text-muted">Progress</span>
                      <span className="text-foreground">
                        {stats.solved}/{stats.total}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
                        style={{ width: `${stats.pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Two-Column Problemset Workspace (Main Problem Feed + LeetCode Right Sidebar) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Topic Pills, Track Tabs, Search, Problem List */}
          <div className="lg:col-span-8 min-w-0 space-y-4">
            {/* LeetCode-Style Topic Tags Bar with Counts */}
            {topTopicCounts.length > 0 && (
              <section className="flex flex-wrap items-center gap-1.5">
                {(topicsExpanded ? topTopicCounts : topTopicCounts.slice(0, 7)).map((tp) => {
                  const active = tagFilter === tp.name;
                  return (
                    <button
                      key={tp.name}
                      type="button"
                      onClick={() => {
                        setTagFilter(active ? "All" : tp.name);
                        setPage(1);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-violet-500 bg-violet-600 text-white"
                          : "border-border bg-surface text-foreground hover:bg-surface-hover"
                      }`}
                    >
                      <span>{tp.name}</span>
                      <span
                        className={`rounded-full px-1.5 py-[1px] text-[10px] font-bold ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-surface-muted text-muted"
                        }`}
                      >
                        {tp.count}
                      </span>
                    </button>
                  );
                })}
                {topTopicCounts.length > 7 && (
                  <button
                    type="button"
                    onClick={() => setTopicsExpanded((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-muted hover:text-foreground cursor-pointer"
                  >
                    <span>{topicsExpanded ? "Collapse" : "Expand"}</span>
                    {topicsExpanded ? (
                      <FiChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <FiChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
              </section>
            )}

            {/* Track Tabs */}
            <section className="flex items-center gap-2 overflow-x-auto pb-1">
              {TRACK_META.map((t) => {
                const Icon = t.icon;
                const active = track === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTrack(t.id);
                      setStudyPlan("all");
                      setPage(1);
                    }}
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0 ${
                      active
                        ? "border-violet-500 bg-violet-600 text-white shadow-sm"
                        : "border-border bg-surface text-muted hover:bg-surface-hover hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{t.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? "bg-white/20 text-white" : "bg-surface-muted text-muted"
                      }`}
                    >
                      {trackCounts[t.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </section>

            {/* Search & Filter Toolbar */}
            <section className="rounded-2xl border border-border bg-surface p-3.5 sm:p-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                <div className="md:col-span-5 relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search title, tag, #id or company..."
                    className="w-full rounded-xl border border-border bg-surface-muted pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                  <select
                    aria-label="Filter by difficulty"
                    value={difficulty}
                    onChange={(e) => {
                      setDifficulty(e.target.value);
                      setPage(1);
                    }}
                    className="w-full sm:w-auto min-h-[40px] rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none"
                  >
                    <option value="All">All Difficulty</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>

                  <select
                    aria-label="Filter by status"
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full sm:w-auto min-h-[40px] rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none"
                  >
                    <option value="all">All Status</option>
                    <option value="unsolved">Unsolved</option>
                    <option value="solved">Solved</option>
                    <option value="bookmarked">Bookmarked</option>
                  </select>

                  <select
                    aria-label="Filter by company"
                    value={companyFilter}
                    onChange={(e) => {
                      setCompanyFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full sm:w-auto min-h-[40px] rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none"
                  >
                    {allCompanies.map((c) => (
                      <option key={c} value={c}>
                        {c === "All" ? "All Companies" : c}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by topic tag"
                    value={tagFilter}
                    onChange={(e) => {
                      setTagFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full sm:w-auto min-h-[40px] rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none sm:max-w-[160px]"
                  >
                    {allTags.map((t) => (
                      <option key={t} value={t}>
                        {t === "All" ? "All Topics" : t}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Sort problems"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full sm:w-auto min-h-[40px] rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none"
                  >
                    <option value="id">Sort: Curated #</option>
                    <option value="difficulty">Sort: Difficulty</option>
                    <option value="title">Sort: A → Z</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleRandomProblem}
                    title="Pick One Random Problem"
                    aria-label="Pick One Random Problem"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-hover cursor-pointer"
                  >
                    <FiShuffle className="h-3.5 w-3.5 text-violet-500" />
                    <span className="sm:hidden">Pick 1</span>
                  </button>

                  {(track !== "all" ||
                    studyPlan !== "all" ||
                    search ||
                    difficulty !== "All" ||
                    statusFilter !== "all" ||
                    companyFilter !== "All" ||
                    tagFilter !== "All") && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="inline-flex items-center gap-1 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-foreground hover:bg-surface-hover cursor-pointer"
                    >
                      <FiFilter className="h-3.5 w-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted border-t border-border/70 pt-2.5">
                <span>
                  Showing <strong className="text-foreground">{filteredProblems.length}</strong> of{" "}
                  {problems.length} problems
                  {companyFilter !== "All" && (
                    <span className="ml-2 inline-flex items-center rounded-md bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-bold text-violet-600 dark:text-violet-300">
                      Company: {companyFilter}
                    </span>
                  )}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                    <FiCheckCircle className="h-3.5 w-3.5" />
                    <span>
                      {solvedCount}/{problems.length || 10200} Solved
                    </span>
                  </span>
                  <span>
                    Page {safePage} / {totalPages}
                  </span>
                </div>
              </div>
            </section>

            {/* Pinned LeetCode-Style Daily Problem Row */}
            {dailyChallenge &&
              safePage === 1 &&
              !search &&
              track === "all" &&
              companyFilter === "All" &&
              tagFilter === "All" && (
                <Link
                  href={`/problem?slug=${encodeURIComponent(dailyChallenge.slug)}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-sky-500/35 bg-gradient-to-r from-sky-500/10 via-surface to-violet-500/10 px-4 py-3 hover:border-sky-500 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FiCalendar className="h-4 w-4 text-sky-500 shrink-0" />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-sky-600 dark:text-sky-300">
                          Today&apos;s Daily
                        </span>
                        <span className="font-heading text-xs sm:text-sm font-bold text-foreground truncate">
                          #{dailyChallenge.id}. {dailyChallenge.title}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                        DIFFICULTY_STYLES[dailyChallenge.difficulty] || ""
                      }`}
                    >
                      {dailyChallenge.difficulty}
                    </span>
                    <span className="text-xs font-bold text-sky-600 dark:text-sky-300">
                      Solve →
                    </span>
                  </div>
                </Link>
              )}

            {/* Problem List */}
            <section className="space-y-2.5">
          {loading ? (
            <div className="rounded-2xl border border-border bg-surface p-10 text-center text-sm text-muted">
              Loading 10,200+ interactive interview challenges...
            </div>
          ) : pageItems.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface p-10 text-center space-y-3">
              <p className="text-base font-semibold text-foreground">
                No problems match your current filters.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            pageItems.map((p) => {
              const isSolved = solvedSet.has(p.id);
              const isBookmarked = bookmarkedSet.has(p.id);
              const gated = requiresLoginGate(p, practiceState);

              return (
                <Link
                  key={p.slug}
                  href={`/problem?slug=${encodeURIComponent(p.slug)}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 hover:border-violet-500/50 hover:bg-surface-hover/50 transition-all"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="mt-0.5 shrink-0">
                      {isSolved ? (
                        <FiCheckCircle
                          className="h-5 w-5 text-emerald-500"
                          title="Completed"
                        />
                      ) : gated ? (
                        <FiLock
                          className="h-5 w-5 text-amber-500"
                          title="Sign in free after 20 solved problems"
                        />
                      ) : (
                        <FiCircle className="h-5 w-5 text-muted/60 group-hover:text-violet-400" />
                      )}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-muted">
                          #{p.id}
                        </span>
                        <h2 className="font-heading text-sm sm:text-base font-bold text-foreground group-hover:text-violet-500 dark:group-hover:text-violet-300 transition-colors">
                          {p.title}
                        </h2>
                        {p.freeStarter && (
                          <span className="rounded-md bg-emerald-500/10 border border-emerald-500/25 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-300">
                            FREE STARTER
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-muted line-clamp-1">{p.summary}</p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="rounded-md bg-surface-muted border border-border px-2 py-0.5 text-[11px] font-medium text-foreground">
                          {TRACK_BADGE_LABELS[p.track] || p.track}
                        </span>
                        {(p.tags || []).slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                        {(p.companies || []).slice(0, 2).map((comp) => (
                          <span
                            key={comp}
                            className="hidden sm:inline-block rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-300"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-2.5 pl-8 sm:pl-0 shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <FiClock className="h-3.5 w-3.5" />
                      {p.timeMins}m
                    </span>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        DIFFICULTY_STYLES[p.difficulty] || ""
                      }`}
                    >
                      {p.difficulty}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(p.id, e)}
                      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark problem"}
                      className={`rounded-lg p-1.5 border transition-colors cursor-pointer ${
                        isBookmarked
                          ? "border-amber-500/40 bg-amber-500/15 text-amber-500"
                          : "border-border bg-surface-muted text-muted hover:text-foreground"
                      }`}
                    >
                      <FiBookmark className="h-3.5 w-3.5" />
                    </button>

                    <span className="rounded-xl bg-surface-muted border border-border px-3 py-1.5 text-xs font-semibold text-foreground group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600 transition-colors">
                      {gated ? "Unlock" : isSolved ? "Review" : "Solve"}
                    </span>
                  </div>
                </Link>
              );
            })
          )}
        </section>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Catalog pagination"
            className="mt-6 flex items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setPage(safePage - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-3 py-1.5 text-xs sm:text-sm font-semibold text-foreground disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <FiChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <span className="text-xs sm:text-sm font-medium text-muted">
              Page <strong className="text-foreground">{safePage}</strong> of{" "}
              <strong className="text-foreground">{totalPages}</strong>
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setPage(safePage + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface-muted px-3 py-1.5 text-xs sm:text-sm font-semibold text-foreground disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <FiChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}
          </div>

          {/* RIGHT SIDEBAR: LeetCode-Style Monthly Challenge Calendar + Trending Companies */}
          <aside className="lg:col-span-4 space-y-5">
            <MonthlyStreakCalendar
              problems={problems}
              activityDates={practiceState.activityDates}
              streakStats={streakStats}
            />
            <TrendingCompaniesCard
              problems={problems}
              selectedCompany={companyFilter}
              onSelectCompany={(comp) => {
                setCompanyFilter(comp);
                setPage(1);
              }}
            />
          </aside>
        </div>

        <footer className="mt-10 rounded-3xl border border-border bg-surface p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-heading text-base font-bold text-foreground">
              Want Live Mentorship + Production MERN, Next.js & Agentic AI Projects?
            </p>
            <p className="text-xs sm:text-sm text-muted">
              Join Mohit Kumar (Engineering Manager · 13+ Yrs Exp) in the 72-Day Cohort or grab ₹59 Interview Handbooks.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://mohitdecodes.in/premium-course"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95"
            >
              Join Cohort (₹199/mo)
            </a>
            <a
              href="https://mohitdecodes.in/ebooks"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-border bg-surface-muted px-4 py-2 text-xs sm:text-sm font-semibold text-foreground hover:bg-surface-hover"
            >
              Interview E-Books (₹59)
            </a>
          </div>
        </footer>
      </main>

      <LeadAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        practiceState={practiceState}
        onAuthComplete={handleAuthComplete}
        solvedCount={solvedCount}
        reason="optional"
      />
    </div>
  );
}
