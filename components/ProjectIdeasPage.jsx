"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FiArrowLeft,
  FiBookmark,
  FiCheck,
  FiCheckCircle,
  FiCircle,
  FiClock,
  FiCopy,
  FiCpu,
  FiExternalLink,
  FiFilter,
  FiLayers,
  FiLock,
  FiSearch,
  FiShare2,
  FiTerminal,
  FiTrendingUp,
  FiUnlock,
  FiZap,
} from "react-icons/fi";
import Navbar from "@/components/Navbar";
import LeadAuthModal from "@/components/LeadAuthModal";
import {
  DEFAULT_PRACTICE_STATE,
  loadPracticeState,
  savePracticeState,
  syncCloudProgressIfLoggedIn,
} from "@/lib/practiceStore";
import {
  FREE_PROJECT_IDEAS_LIMIT,
  PROJECT_DIFFICULTIES,
  PROJECT_DOMAINS,
  PROJECT_IDEAS,
  buildStarterPrompt,
  isAiProject,
  isProjectLocked,
} from "@/lib/projectIdeasData";

const DIFF_STYLES = {
  Easy: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/25",
  Medium: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/25",
  Hard: "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/25",
};

export default function ProjectIdeasPage() {
  const [practiceState, setPracticeState] = useState(DEFAULT_PRACTICE_STATE);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingUnlockId, setPendingUnlockId] = useState(null);

  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("All Domains");
  const [difficulty, setDifficulty] = useState("All");
  const [accessFilter, setAccessFilter] = useState("all"); // all | free | pro | saved
  const [typeFilter, setTypeFilter] = useState("all"); // all | ai | core

  const [selectedId, setSelectedId] = useState(PROJECT_IDEAS[0].id);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");
  const [proofRepoInput, setProofRepoInput] = useState("");
  const [proofDemoInput, setProofDemoInput] = useState("");
  const [proofSavedMsg, setProofSavedMsg] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function init() {
      const local = loadPracticeState();
      if (!cancelled) setPracticeState(local);
      const synced = await syncCloudProgressIfLoggedIn(local);
      if (!cancelled) setPracticeState(synced);

      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const slugParam = params.get("project");
        if (slugParam) {
          const found = PROJECT_IDEAS.find((p) => p.slug === slugParam);
          if (found) {
            const locked = isProjectLocked(found, synced?.leadProfile);
            if (locked) {
              setPendingUnlockId(found.id);
              setAuthModalOpen(true);
            } else {
              setSelectedId(found.id);
              setMobileDetailOpen(true);
            }
          }
        }
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const isUnlocked = Boolean(practiceState.leadProfile);

  const bookmarkedSet = useMemo(
    () => new Set(practiceState.bookmarkedProjectIds || []),
    [practiceState.bookmarkedProjectIds]
  );

  const aiCount = useMemo(() => PROJECT_IDEAS.filter((p) => isAiProject(p)).length, []);
  const coreCount = useMemo(() => PROJECT_IDEAS.filter((p) => !isAiProject(p)).length, []);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROJECT_IDEAS.filter((p) => {
      if (domain !== "All Domains" && p.domain !== domain) return false;
      if (difficulty !== "All" && p.difficulty !== difficulty) return false;
      if (accessFilter === "free" && p.id > FREE_PROJECT_IDEAS_LIMIT) return false;
      if (accessFilter === "pro" && p.id <= FREE_PROJECT_IDEAS_LIMIT) return false;
      if (accessFilter === "saved" && !bookmarkedSet.has(p.id)) return false;
      if (typeFilter === "ai" && !isAiProject(p)) return false;
      if (typeFilter === "core" && isAiProject(p)) return false;

      if (q) {
        const haystack = [
          p.title,
          p.tagline,
          p.domain,
          p.aiPattern,
          p.aiModels,
          p.problemSolved,
          ...(p.techTags || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [search, domain, difficulty, accessFilter, typeFilter, bookmarkedSet]);

  const activeProject = useMemo(() => {
    const exact = PROJECT_IDEAS.find((p) => p.id === selectedId);
    if (exact && !isProjectLocked(exact, practiceState.leadProfile)) {
      return exact;
    }
    return PROJECT_IDEAS[0];
  }, [selectedId, practiceState.leadProfile]);

  const activePrompt = useMemo(() => buildStarterPrompt(activeProject), [activeProject]);

  const activeMilestonesChecked = useMemo(() => {
    const map = practiceState.projectMilestonesBySlug || {};
    return Array.isArray(map[activeProject.slug]) ? map[activeProject.slug] : [];
  }, [practiceState.projectMilestonesBySlug, activeProject.slug]);

  const savedActiveProof = useMemo(
    () => (practiceState.projectProofsBySlug || {})[activeProject.slug] || null,
    [practiceState.projectProofsBySlug, activeProject.slug]
  );

  useEffect(() => {
    Promise.resolve().then(() => {
      setProofRepoInput(savedActiveProof?.repoUrl || "");
      setProofDemoInput(savedActiveProof?.demoUrl || "");
      setProofSavedMsg("");
    });
  }, [activeProject.slug, savedActiveProof]);

  function handleSaveProjectProof(e) {
    e.preventDefault();
    const repoUrl = proofRepoInput.trim();
    const demoUrl = proofDemoInput.trim();
    const nextState = {
      ...practiceState,
      projectProofsBySlug: {
        ...(practiceState.projectProofsBySlug || {}),
        [activeProject.slug]: {
          repoUrl,
          demoUrl,
          updatedAt: new Date().toISOString(),
        },
      },
    };
    setPracticeState(nextState);
    savePracticeState(nextState);
    if (practiceState?.leadProfile) {
      syncCloudProgressIfLoggedIn(nextState);
    }
    setProofSavedMsg("Build proof saved to your profile!");
    setTimeout(() => setProofSavedMsg(""), 2500);
  }

  const totalMilestonesCompleted = useMemo(() => {
    const map = practiceState.projectMilestonesBySlug || {};
    return Object.values(map).reduce(
      (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
      0
    );
  }, [practiceState.projectMilestonesBySlug]);

  function handleSelectProject(project) {
    if (isProjectLocked(project, practiceState.leadProfile)) {
      setPendingUnlockId(project.id);
      setAuthModalOpen(true);
      return;
    }
    setSelectedId(project.id);
    setMobileDetailOpen(true);
    if (typeof window !== "undefined") {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set("project", project.slug);
      window.history.replaceState({}, "", nextUrl.toString());
    }
  }

  function handleToggleBookmark(e, projectId) {
    e?.stopPropagation();
    const prev = practiceState.bookmarkedProjectIds || [];
    const nextBookmarks = prev.includes(projectId)
      ? prev.filter((id) => id !== projectId)
      : [...prev, projectId];
    const nextState = {
      ...practiceState,
      bookmarkedProjectIds: nextBookmarks,
    };
    setPracticeState(nextState);
    savePracticeState(nextState);
  }

  function handleToggleMilestone(index) {
    const prevMap = practiceState.projectMilestonesBySlug || {};
    const prevList = Array.isArray(prevMap[activeProject.slug]) ? prevMap[activeProject.slug] : [];
    const nextList = prevList.includes(index)
      ? prevList.filter((i) => i !== index)
      : [...prevList, index].sort((a, b) => a - b);
    const nextState = {
      ...practiceState,
      projectMilestonesBySlug: {
        ...prevMap,
        [activeProject.slug]: nextList,
      },
    };
    setPracticeState(nextState);
    savePracticeState(nextState);
  }

  async function handleCopy(key, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2200);
    } catch {
      // ignore clipboard blocks
    }
  }

  async function handleShareProject(project) {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/project-ideas?project=${encodeURIComponent(project.slug)}`
        : "";
    if (url) {
      await handleCopy("share", url);
    }
  }

  function handleAuthComplete(nextState) {
    setPracticeState(nextState);
    setAuthModalOpen(false);
    if (!nextState?.leadProfile) {
      setPendingUnlockId(null);
      if (selectedId > FREE_PROJECT_IDEAS_LIMIT) {
        setSelectedId(PROJECT_IDEAS[0].id);
        setMobileDetailOpen(false);
      }
      return;
    }
    if (pendingUnlockId) {
      setSelectedId(pendingUnlockId);
      setMobileDetailOpen(true);
      setPendingUnlockId(null);
    }
  }

  function handleResetFilters() {
    setSearch("");
    setDomain("All Domains");
    setDifficulty("All");
    setAccessFilter("all");
    setTypeFilter("all");
  }

  const hasActiveFilters =
    Boolean(search.trim()) ||
    domain !== "All Domains" ||
    difficulty !== "All" ||
    accessFilter !== "all" ||
    typeFilter !== "all";

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-background text-foreground flex flex-col">
      <Navbar
        solvedCount={practiceState.solvedIds?.length || 0}
        leadProfile={practiceState.leadProfile}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-3 sm:px-6 py-5 sm:py-6 space-y-5">
        {/* Compact Hero */}
        <section className="rounded-2xl border border-border bg-surface p-4 sm:p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                <FiZap className="h-3.5 w-3.5" />
                <span>
                  {PROJECT_IDEAS.length} Unique AI &amp; Core Engineering Blueprints · First{" "}
                  {FREE_PROJECT_IDEAS_LIMIT} Free
                </span>
              </div>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Build{" "}
                <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                  {PROJECT_IDEAS.length}+ Unique AI &amp; Systems Projects
                </span>{" "}
                That Stand Out in Interviews
              </h1>
              <p className="text-sm text-muted leading-relaxed">
                Zero cliché Todo apps or clones. Explore {aiCount} AI-native RAG/Agent apps plus{" "}
                {coreCount} pure systems, FinTech, WebRTC, and full-stack builds (without AI) with architecture flows, milestones, and ready starter prompts.
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 shrink-0">
              <div className="rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-xs">
                <p className="text-muted font-medium">Access Tier</p>
                {isUnlocked ? (
                  <p className="mt-0.5 font-heading text-sm font-bold text-emerald-500 flex items-center gap-1">
                    <FiUnlock className="h-3.5 w-3.5" />
                    All {PROJECT_IDEAS.length} Unlocked
                  </p>
                ) : (
                  <p className="mt-0.5 font-heading text-sm font-bold text-foreground">
                    {FREE_PROJECT_IDEAS_LIMIT} Free{" "}
                    <span className="text-muted font-normal">/ {PROJECT_IDEAS.length} Total</span>
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-xs">
                <p className="text-muted font-medium">Milestones Built</p>
                <p className="mt-0.5 font-heading text-sm font-bold text-foreground flex items-center gap-1">
                  <FiTrendingUp className="h-3.5 w-3.5 text-violet-500" />
                  {totalMilestonesCompleted} Steps · {bookmarkedSet.size} Saved
                </p>
              </div>

              {!isUnlocked && (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <FiUnlock className="h-4 w-4" />
                  <span>
                    Unlock #{FREE_PROJECT_IDEAS_LIMIT + 1}–#{PROJECT_IDEAS.length} Free
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="rounded-2xl border border-border bg-surface p-3.5 sm:p-4 shadow-sm space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div className="md:col-span-5 relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search AI pattern, stack (MCP, RAG, WebGPU, Postgres)..."
                aria-label="Search AI project ideas"
                className="w-full rounded-xl border border-border bg-surface-muted pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 md:col-span-4 gap-2">
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                aria-label="Filter by domain"
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none"
              >
                {PROJECT_DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                aria-label="Filter by difficulty"
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none"
              >
                {PROJECT_DIFFICULTIES.map((diff) => (
                  <option key={diff} value={diff}>
                    {diff === "All" ? "All Difficulties" : diff}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-2">
              <span className="text-xs font-medium text-muted">
                Showing <strong className="text-foreground">{filteredProjects.length}</strong> of{" "}
                {PROJECT_IDEAS.length}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover cursor-pointer"
                >
                  <FiFilter className="h-3 w-3" />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: `All (${PROJECT_IDEAS.length})` },
                { id: "free", label: `Free #01–#${FREE_PROJECT_IDEAS_LIMIT} (${FREE_PROJECT_IDEAS_LIMIT})` },
                {
                  id: "pro",
                  label: isUnlocked
                    ? `Pro #${FREE_PROJECT_IDEAS_LIMIT + 1}–#${PROJECT_IDEAS.length} (${PROJECT_IDEAS.length - FREE_PROJECT_IDEAS_LIMIT})`
                    : `Login #${FREE_PROJECT_IDEAS_LIMIT + 1}–#${PROJECT_IDEAS.length} (${PROJECT_IDEAS.length - FREE_PROJECT_IDEAS_LIMIT})`,
                },
                { id: "saved", label: `Saved (${bookmarkedSet.size})` },
              ].map((pill) => {
                const active = accessFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setAccessFilter(pill.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? "border-violet-500 bg-violet-500/15 text-violet-600 dark:text-violet-300"
                        : "border-border bg-surface-muted text-muted hover:text-foreground"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All Types" },
                { id: "ai", label: `AI-Native (${aiCount})` },
                { id: "core", label: `Core · No AI (${coreCount})` },
              ].map((tp) => {
                const active = typeFilter === tp.id;
                return (
                  <button
                    key={tp.id}
                    type="button"
                    onClick={() => setTypeFilter(tp.id)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold border transition-colors cursor-pointer ${
                      active
                        ? tp.id === "core"
                          ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                          : "border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                        : "border-border bg-surface-muted text-muted hover:text-foreground"
                    }`}
                  >
                    {tp.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Master-Detail Split Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT PANE: Project Cards */}
          <div
            className={`lg:col-span-5 space-y-3 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto lg:pr-1 ${
              mobileDetailOpen ? "hidden lg:block" : "block"
            }`}
          >
            {filteredProjects.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface p-8 text-center space-y-3">
                <p className="font-heading text-base font-bold text-foreground">
                  No project ideas match your filters
                </p>
                <p className="text-xs text-muted">
                  Try clearing search keywords or switching back to All Domains.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredProjects.map((project, idx) => {
                const locked = isProjectLocked(project, practiceState.leadProfile);
                const selected = !locked && activeProject.id === project.id;
                const saved = bookmarkedSet.has(project.id);
                const checkedCount =
                  practiceState.projectMilestonesBySlug?.[project.slug]?.length || 0;
                const showBoundaryCard =
                  !isUnlocked &&
                  project.id === FREE_PROJECT_IDEAS_LIMIT &&
                  idx < filteredProjects.length - 1;

                return (
                  <div key={project.id} className="space-y-3">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleSelectProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectProject(project);
                        }
                      }}
                      className={`group rounded-2xl border p-4 transition-all cursor-pointer ${
                        selected
                          ? "border-violet-500 bg-violet-500/[0.06] shadow-sm ring-1 ring-violet-500/30"
                          : "border-border bg-surface hover:border-violet-500/40 hover:bg-surface-muted/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-xs font-bold text-muted">
                            #{String(project.id).padStart(2, "0")}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                              DIFF_STYLES[project.difficulty] || ""
                            }`}
                          >
                            {project.difficulty}
                          </span>
                          {locked ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-300">
                              <FiLock className="h-2.5 w-2.5" />
                              Login Free
                            </span>
                          ) : project.id <= FREE_PROJECT_IDEAS_LIMIT && !isUnlocked ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-300">
                              FREE
                            </span>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => handleToggleBookmark(e, project.id)}
                          aria-label={saved ? "Remove bookmark" : "Save project idea"}
                          className={`rounded-lg p-1.5 border transition-colors cursor-pointer shrink-0 ${
                            saved
                              ? "border-violet-500/40 bg-violet-500/15 text-violet-500"
                              : "border-transparent text-muted hover:bg-surface-muted hover:text-foreground"
                          }`}
                        >
                          <FiBookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
                        </button>
                      </div>

                      <h2 className="mt-2 font-heading text-sm sm:text-base font-bold text-foreground group-hover:text-violet-500 transition-colors">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-xs text-muted line-clamp-2 leading-relaxed">
                        {project.tagline}
                      </p>

                      <div
                        className={`mt-2.5 flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium border border-border/70 ${
                          isAiProject(project)
                            ? "bg-surface-muted/80 text-violet-600 dark:text-violet-300"
                            : "bg-emerald-500/[0.06] text-emerald-700 dark:text-emerald-300"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <FiCpu className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{project.aiPattern}</span>
                        </span>
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase ${
                            isAiProject(project)
                              ? "bg-violet-500/15 text-violet-600 dark:text-violet-300"
                              : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          }`}
                        >
                          {isAiProject(project) ? "AI" : "NO AI"}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          <span className="rounded-md bg-surface-muted px-2 py-0.5 text-[10px] font-semibold text-muted border border-border">
                            {project.domain}
                          </span>
                          {project.techTags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-surface-muted px-2 py-0.5 text-[10px] font-medium text-foreground border border-border"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.techTags.length > 2 && (
                            <span className="text-[10px] text-muted font-medium">
                              +{project.techTags.length - 2}
                            </span>
                          )}
                        </div>

                        {checkedCount > 0 && (
                          <span className="text-[10px] font-bold text-emerald-500">
                            {checkedCount}/{project.milestones.length} built
                          </span>
                        )}
                      </div>
                    </div>

                    {showBoundaryCard && (
                      <div className="rounded-2xl border border-dashed border-violet-500/45 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 p-4 space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-300">
                          <FiLock className="h-4 w-4 shrink-0" />
                          <span>
                            Free 20 Milestone Reached — Projects #21–#{PROJECT_IDEAS.length} Below
                          </span>
                        </div>
                        <p className="text-xs text-muted leading-relaxed">
                          Projects #01–#20 are 100% open without login. Sign in once (100% free forever) to unlock all {PROJECT_IDEAS.length} AI &amp; core engineering blueprints, architecture flows, and starter prompts.
                        </p>
                        <button
                          type="button"
                          onClick={() => setAuthModalOpen(true)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
                        >
                          <FiUnlock className="h-3.5 w-3.5" />
                          <span>Unlock All {PROJECT_IDEAS.length} Projects Free</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* RIGHT PANE: Deep AI Project Brief */}
          <div
            className={`lg:col-span-7 ${
              mobileDetailOpen ? "block" : "hidden lg:block"
            }`}
          >
            <article className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
              {/* Mobile Sticky Back Header */}
              <div className="flex lg:hidden items-center justify-between gap-2 border-b border-border bg-surface-muted px-3.5 py-2.5">
                <button
                  type="button"
                  onClick={() => setMobileDetailOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-bold text-foreground cursor-pointer"
                >
                  <FiArrowLeft className="h-3.5 w-3.5" />
                  <span>All {PROJECT_IDEAS.length} Projects</span>
                </button>
                <span className="font-mono text-xs font-bold text-muted">
                  Project #{String(activeProject.id).padStart(2, "0")}
                </span>
              </div>

              {/* Brief Header */}
              <div className="border-b border-border bg-gradient-to-br from-violet-500/[0.07] via-transparent to-indigo-500/[0.06] p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-violet-500/15 border border-violet-500/30 px-2.5 py-1 font-mono text-xs font-bold text-violet-600 dark:text-violet-300">
                      BUILD BRIEF #{String(activeProject.id).padStart(2, "0")}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                        DIFF_STYLES[activeProject.difficulty] || ""
                      }`}
                    >
                      {activeProject.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-muted">
                      <FiClock className="h-3 w-3" />
                      {activeProject.estimatedTime}
                    </span>
                    <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-foreground">
                      {activeProject.domain}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleToggleBookmark(e, activeProject.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        bookmarkedSet.has(activeProject.id)
                          ? "border-violet-500/40 bg-violet-500/15 text-violet-600 dark:text-violet-300"
                          : "border-border bg-surface-muted text-foreground hover:bg-surface-hover"
                      }`}
                    >
                      <FiBookmark
                        className={`h-3.5 w-3.5 ${
                          bookmarkedSet.has(activeProject.id) ? "fill-current" : ""
                        }`}
                      />
                      <span>{bookmarkedSet.has(activeProject.id) ? "Saved" : "Save"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShareProject(activeProject)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover cursor-pointer"
                    >
                      {copiedKey === "share" ? (
                        <>
                          <FiCheck className="h-3.5 w-3.5 text-emerald-500" />
                          <span>Copied Link</span>
                        </>
                      ) : (
                        <>
                          <FiShare2 className="h-3.5 w-3.5" />
                          <span>Share</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                    {activeProject.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    {activeProject.tagline}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Brief Body */}
              <div className="p-4 sm:p-6 space-y-6">
                {/* Problem Solved */}
                <div className="rounded-xl border border-border bg-surface-muted/50 p-4 space-y-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                    Why Build This (Real Problem It Solves)
                  </h3>
                  <p className="text-sm text-foreground leading-relaxed">
                    {activeProject.problemSolved}
                  </p>
                </div>

                {/* Dedicated AI Touch / Core Architecture Block */}
                <div
                  className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${
                    isAiProject(activeProject)
                      ? "border-violet-500/30 bg-violet-500/[0.06]"
                      : "border-emerald-500/30 bg-emerald-500/[0.06]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
                        isAiProject(activeProject)
                          ? "text-violet-600 dark:text-violet-300"
                          : "text-emerald-600 dark:text-emerald-300"
                      }`}
                    >
                      <FiCpu className="h-4 w-4" />
                      {isAiProject(activeProject)
                        ? "AI Touch & Engineering Edge"
                        : "Core Architecture Edge (Zero AI)"}
                    </span>
                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-foreground border border-border">
                      {activeProject.aiModels}
                    </span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">
                    {activeProject.aiTouch}
                  </p>

                  {/* Architecture Pipeline Steps */}
                  <div className="pt-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2">
                      System & AI Pipeline Flow
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeProject.architectureFlow.map((node, i) => (
                        <div key={node} className="flex items-center gap-1.5">
                          <span className="rounded-lg border border-violet-500/25 bg-surface px-2.5 py-1 text-xs font-semibold text-foreground">
                            {i + 1}. {node}
                          </span>
                          {i < activeProject.architectureFlow.length - 1 && (
                            <span className="text-violet-500 font-bold text-xs">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recommended Stack */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <FiLayers className="h-4 w-4 text-violet-500" />
                    Production Tech Stack
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { label: "Frontend", val: activeProject.stack.frontend },
                      { label: "Backend & API", val: activeProject.stack.backend },
                      { label: "AI & Data Layer", val: activeProject.stack.aiData },
                      { label: "Infra & Deploy", val: activeProject.stack.infra },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="rounded-xl border border-border bg-surface-muted/60 p-3"
                      >
                        <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                          {row.label}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-foreground">
                          {row.val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* MVP vs Scale Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-border bg-surface-muted/40 p-4 space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                      Core MVP Features
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-foreground">
                      {activeProject.mvpFeatures.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <FiZap className="h-3.5 w-3.5 text-emerald-500 mt-1 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-border bg-surface-muted/40 p-4 space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                      Scale Extensions (v2)
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-foreground">
                      {activeProject.scaleExtensions.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <FiTrendingUp className="h-3.5 w-3.5 text-indigo-500 mt-1 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Interactive Build Milestones */}
                <div className="rounded-2xl border border-border bg-surface-muted/50 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-foreground">
                      Interactive Build Milestones
                    </h3>
                    <span className="text-xs font-bold text-violet-500">
                      {activeMilestonesChecked.length} / {activeProject.milestones.length} Done
                    </span>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-500 transition-all duration-300"
                      style={{
                        width: `${Math.round(
                          (activeMilestonesChecked.length / activeProject.milestones.length) * 100
                        )}%`,
                      }}
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    {activeProject.milestones.map((step, idx) => {
                      const done = activeMilestonesChecked.includes(idx);
                      return (
                        <button
                          key={step}
                          type="button"
                          onClick={() => handleToggleMilestone(idx)}
                          className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                            done
                              ? "border-emerald-500/35 bg-emerald-500/10 text-foreground"
                              : "border-border bg-surface text-foreground hover:bg-surface-hover"
                          }`}
                        >
                          {done ? (
                            <FiCheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                          ) : (
                            <FiCircle className="h-4 w-4 text-muted mt-0.5 shrink-0" />
                          )}
                          <span className={done ? "line-through text-muted" : ""}>{step}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Verified Project Proof (GitHub & Live URL) */}
                <form
                  onSubmit={handleSaveProjectProof}
                  className="rounded-2xl border border-border bg-surface-muted/40 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        Save Portfolio Build Proof (GitHub + Live Demo)
                      </h3>
                      <p className="text-xs text-muted">
                        Attach your deployed project links to track shipped portfolio builds.
                      </p>
                    </div>
                    {(savedActiveProof?.repoUrl || savedActiveProof?.demoUrl) && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                        <FiCheckCircle className="h-3 w-3" />
                        <span>Shipped</span>
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="url"
                      value={proofRepoInput}
                      onChange={(e) => setProofRepoInput(e.target.value)}
                      placeholder="https://github.com/username/project-repo"
                      className="rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                    />
                    <input
                      type="url"
                      value={proofDemoInput}
                      onChange={(e) => setProofDemoInput(e.target.value)}
                      placeholder="https://your-live-demo.pages.dev"
                      className="rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-violet-500 cursor-pointer"
                    >
                      <FiCheck className="h-3.5 w-3.5" />
                      <span>Save Build Links</span>
                    </button>
                    {proofSavedMsg && (
                      <span className="text-xs font-semibold text-emerald-500">{proofSavedMsg}</span>
                    )}
                  </div>
                </form>

                {/* Resume Bullet & Monetization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-3.5 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                      Resume Impact Bullet
                    </p>
                    <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                      “{activeProject.resumeHighlight}”
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-surface-muted/50 p-3.5 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      SaaS / Portfolio Monetization Angle
                    </p>
                    <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                      {activeProject.monetization}
                    </p>
                  </div>
                </div>

                {/* Cursor / Claude Starter Prompt */}
                <div className="rounded-2xl border border-border bg-surface-muted p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                        <FiTerminal className="h-4 w-4 text-violet-500" />
                        <span>
                          {isAiProject(activeProject)
                            ? "Cursor / Claude Code AI Starter Prompt"
                            : "Engineering Build & Architecture Prompt"}
                        </span>
                      </h3>
                      <p className="text-xs text-muted">
                        Copy directly into Cursor, Claude Code, or Antigravity to scaffold this architecture cleanly.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy("prompt", activePrompt)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
                      >
                        {copiedKey === "prompt" ? (
                          <>
                            <FiCheck className="h-3.5 w-3.5" />
                            <span>Copied Prompt!</span>
                          </>
                        ) : (
                          <>
                            <FiCopy className="h-3.5 w-3.5" />
                            <span>Copy AI Prompt</span>
                          </>
                        )}
                      </button>

                      <Link
                        href="/playground"
                        className="inline-flex items-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-hover"
                      >
                        <span>Sandbox</span>
                        <FiExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>

                  <pre className="max-h-56 overflow-y-auto rounded-xl border border-border bg-background p-3 font-mono text-[11px] leading-relaxed text-foreground whitespace-pre-wrap">
                    {activePrompt}
                  </pre>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <LeadAuthModal
        isOpen={authModalOpen}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingUnlockId(null);
        }}
        practiceState={practiceState}
        onAuthComplete={handleAuthComplete}
        solvedCount={practiceState.solvedIds?.length || 0}
        reason="project-ideas"
      />
    </div>
  );
}
