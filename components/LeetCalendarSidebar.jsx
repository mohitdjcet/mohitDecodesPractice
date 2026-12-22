"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FiCalendar,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiSearch,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { getDailyChallengeProblem } from "@/lib/studyPlans";
import { getLocalIsoDate } from "@/lib/practiceStore";

const BRAND_COMPANY_META = {
  Amazon: { bg: "#232F3E", fg: "#FF9900", glyph: "a" },
  Google: { bg: "#ffffff", fg: "#4285F4", glyph: "G", border: "#cbd5e1" },
  Microsoft: { bg: "#0f172a", fg: "#38bdf8", glyph: "⊞" },
  Meta: { bg: "#0668E1", fg: "#ffffff", glyph: "∞" },
  Apple: { bg: "#18181b", fg: "#ffffff", glyph: "" },
  Flipkart: { bg: "#2874F0", fg: "#FFE500", glyph: "F" },
  Paytm: { bg: "#00BAF2", fg: "#002970", glyph: "P" },
  Razorpay: { bg: "#072654", fg: "#3395FF", glyph: "⚡" },
  Swiggy: { bg: "#FC8019", fg: "#ffffff", glyph: "S" },
  Zomato: { bg: "#E23744", fg: "#ffffff", glyph: "Z" },
  Uber: { bg: "#09090b", fg: "#ffffff", glyph: "U" },
  CRED: { bg: "#141418", fg: "#e2e8f0", glyph: "C" },
  Atlassian: { bg: "#0052CC", fg: "#ffffff", glyph: "A" },
  Adobe: { bg: "#EB1000", fg: "#ffffff", glyph: "Ai" },
  Nvidia: { bg: "#76B900", fg: "#ffffff", glyph: "N" },
  TCS: { bg: "#1e3a8a", fg: "#93c5fd", glyph: "T" },
  HCL: { bg: "#1d4ed8", fg: "#ffffff", glyph: "H" },
  Infosys: { bg: "#007CC3", fg: "#ffffff", glyph: "In" },
  Wipro: { bg: "#31105f", fg: "#f472b6", glyph: "W" },
  Vercel: { bg: "#000000", fg: "#ffffff", glyph: "▲" },
  Zoho: { bg: "#1e293b", fg: "#ef4444", glyph: "Zo" },
  Notion: { bg: "#191919", fg: "#ffffff", glyph: "N" },
  Meesho: { bg: "#570D48", fg: "#F43397", glyph: "M" },
  Zerodha: { bg: "#387ED1", fg: "#ffffff", glyph: "Z" },
  Qualcomm: { bg: "#3253DC", fg: "#ffffff", glyph: "Q" },
};

const FALLBACK_COLORS = [
  { bg: "#4f46e5", fg: "#ffffff" },
  { bg: "#0d9488", fg: "#ffffff" },
  { bg: "#be123c", fg: "#ffffff" },
  { bg: "#d97706", fg: "#ffffff" },
];

export function CompanyBrandBadge({ name }) {
  const brand = BRAND_COMPANY_META[name];
  if (brand) {
    return (
      <span
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-xs"
        style={{
          backgroundColor: brand.bg,
          color: brand.fg,
          border: brand.border ? `1px solid ${brand.border}` : "1px solid rgba(255,255,255,0.12)",
        }}
        aria-hidden="true"
      >
        {brand.glyph}
      </span>
    );
  }
  const idx = (name || "C").charCodeAt(0) % FALLBACK_COLORS.length;
  const col = FALLBACK_COLORS[idx];
  return (
    <span
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-xs"
      style={{ backgroundColor: col.bg, color: col.fg }}
      aria-hidden="true"
    >
      {(name || "?").slice(0, 2).toUpperCase()}
    </span>
  );
}

function formatUtcCountdown() {
  const now = new Date();
  const nextMidnightUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0,
    0,
    0
  );
  const diffSec = Math.max(0, Math.floor((nextMidnightUtc - now.getTime()) / 1000));
  const hrs = String(Math.floor(diffSec / 3600)).padStart(2, "0");
  const mins = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
  const secs = String(diffSec % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

export function MonthlyStreakCalendar({
  problems = [],
  activityDates = [],
  streakStats = { currentStreak: 0, longestStreak: 0, activeDaysCount: 0 },
}) {
  const now = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(() => now.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => now.getMonth());
  const [utcCountdown, setUtcCountdown] = useState("12:00:00");

  useEffect(() => {
    Promise.resolve().then(() => setUtcCountdown(formatUtcCountdown()));
    const id = setInterval(() => {
      setUtcCountdown(formatUtcCountdown());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const todayIso = getLocalIsoDate(now);
  const activitySet = useMemo(() => new Set(activityDates || []), [activityDates]);

  const monthLabel = useMemo(
    () =>
      new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }),
    [viewYear, viewMonth]
  );

  const isCurrentMonth =
    viewYear === now.getFullYear() && viewMonth === now.getMonth();

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push({ empty: true, key: `empty-${i}` });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(viewYear, viewMonth, day);
      const iso = getLocalIsoDate(dateObj);
      const isFuture = dateObj.getTime() > new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const isToday = iso === todayIso;
      const isSolved = activitySet.has(iso);
      const dailyProb = !isFuture ? getDailyChallengeProblem(problems, dateObj) : null;
      cells.push({
        empty: false,
        key: iso,
        day,
        iso,
        isFuture,
        isToday,
        isSolved,
        dailySlug: dailyProb?.slug || null,
        dailyTitle: dailyProb?.title || null,
      });
    }
    return cells;
  }, [viewYear, viewMonth, now, todayIso, activitySet, problems]);

  const todayChallenge = useMemo(() => getDailyChallengeProblem(problems, now), [problems, now]);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (isCurrentMonth) return;
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  return (
    <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm space-y-3">
      {/* Header + Hex Monthly Badge */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-sm font-bold text-foreground">
              Day {now.getDate()} · {monthLabel}
            </span>
            <span className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted">
              {utcCountdown} left
            </span>
          </div>
          <p className="text-[11px] text-muted mt-0.5">
            Daily coding challenge &amp; streak calendar (UTC reset)
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={prevMonth}
            aria-label="Previous month"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface-muted text-muted hover:text-foreground cursor-pointer"
          >
            <FiChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={isCurrentMonth}
            onClick={nextMonth}
            aria-label="Next month"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface-muted text-muted hover:text-foreground disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <FiChevronRight className="h-3.5 w-3.5" />
          </button>
          <div
            className="ml-1 hidden sm:flex h-8 w-8 flex-col items-center justify-center rounded-xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/20 to-teal-500/15 text-[9px] font-extrabold text-emerald-600 dark:text-emerald-300 leading-none"
            title="Monthly Challenge Progress Badge"
          >
            <span>{now.toLocaleDateString("en-US", { month: "short" }).toUpperCase()}</span>
            <span className="text-[11px]">{now.getDate()}</span>
          </div>
        </div>
      </div>

      {/* 7-Column Weekday Grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, idx) => (
          <div key={idx} className="text-[10px] font-bold text-muted py-1">
            {d}
          </div>
        ))}

        {calendarCells.map((cell) => {
          if (cell.empty) {
            return <div key={cell.key} className="h-8" />;
          }
          if (cell.isFuture || !cell.dailySlug) {
            return (
              <div
                key={cell.key}
                className="flex h-8 items-center justify-center text-xs text-muted/40 select-none"
              >
                {cell.day}
              </div>
            );
          }

          return (
            <Link
              key={cell.key}
              href={`/problem?slug=${encodeURIComponent(cell.dailySlug)}`}
              title={`${cell.iso}: ${cell.dailyTitle || "Daily Challenge"}`}
              className={`relative flex h-8 w-8 mx-auto items-center justify-center rounded-full text-xs font-semibold transition-all ${
                cell.isToday
                  ? "bg-emerald-500 text-white font-bold shadow-sm ring-2 ring-emerald-500/30 hover:bg-emerald-600"
                  : cell.isSolved
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40 font-bold hover:bg-emerald-500/25"
                    : "text-foreground/80 hover:bg-surface-muted hover:text-foreground"
              }`}
            >
              <span>{cell.day}</span>
              {cell.isSolved && !cell.isToday && (
                <FiCheck className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 text-white p-[1px]" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Streak & Daily Challenge Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-border pt-2.5 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
            <FiZap className="h-3.5 w-3.5" />
            <span>{streakStats.currentStreak}d streak</span>
          </span>
          <span className="text-muted">
            Best <strong className="text-foreground">{streakStats.longestStreak}d</strong>
          </span>
        </div>

        {todayChallenge && (
          <Link
            href={`/problem?slug=${encodeURIComponent(todayChallenge.slug)}`}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors"
          >
            <FiCalendar className="h-3 w-3" />
            <span>Today&apos;s Pick →</span>
          </Link>
        )}
      </div>
    </section>
  );
}

const COMPANY_PAGE_SIZE = 8;

export function TrendingCompaniesCard({
  problems = [],
  selectedCompany = "All",
  onSelectCompany,
}) {
  const [compSearch, setCompSearch] = useState("");
  const [compPage, setCompPage] = useState(0);

  const companyList = useMemo(() => {
    const counts = {};
    for (const p of problems) {
      for (const c of p.companies || []) {
        counts[c] = (counts[c] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [problems]);

  const filteredCompanies = useMemo(() => {
    const q = compSearch.trim().toLowerCase();
    if (!q) return companyList;
    return companyList.filter((c) => c.name.toLowerCase().includes(q));
  }, [companyList, compSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / COMPANY_PAGE_SIZE));
  const safePage = Math.min(compPage, totalPages - 1);
  const visibleCompanies = filteredCompanies.slice(
    safePage * COMPANY_PAGE_SIZE,
    safePage * COMPANY_PAGE_SIZE + COMPANY_PAGE_SIZE
  );

  return (
    <section className="rounded-2xl border border-border bg-surface p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-heading text-sm font-bold text-foreground flex items-center gap-1.5">
            <FiTrendingUp className="h-4 w-4 text-amber-500" />
            <span>Trending Companies</span>
          </h2>
          <p className="text-[11px] text-muted mt-0.5">
            Click any company icon to filter problems ({companyList.length} companies)
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={safePage <= 0}
            onClick={() => setCompPage((p) => Math.max(0, p - 1))}
            aria-label="Previous companies page"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface-muted text-muted hover:text-foreground disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <FiChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages - 1}
            onClick={() => setCompPage((p) => Math.min(totalPages - 1, p + 1))}
            aria-label="Next companies page"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface-muted text-muted hover:text-foreground disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <FiChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted pointer-events-none" />
        <input
          type="search"
          value={compSearch}
          onChange={(e) => {
            setCompSearch(e.target.value);
            setCompPage(0);
          }}
          placeholder="Search company (Paytm, Amazon, Google...)"
          aria-label="Search companies"
          className="w-full rounded-xl border border-border bg-surface-muted pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
        {visibleCompanies.length === 0 ? (
          <p className="text-xs text-muted text-center py-4">No matching company.</p>
        ) : (
          visibleCompanies.map((comp) => {
            const active = selectedCompany === comp.name;
            return (
              <button
                key={comp.name}
                type="button"
                onClick={() => onSelectCompany?.(active ? "All" : comp.name)}
                className={`flex items-center justify-between gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer ${
                  active
                    ? "border-violet-500 bg-violet-500/12 ring-1 ring-violet-500/30"
                    : "border-border/70 bg-surface-muted/40 hover:border-violet-500/40 hover:bg-surface-muted"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <CompanyBrandBadge name={comp.name} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-foreground truncate">{comp.name}</div>
                    <div className="text-[11px] text-muted">
                      {comp.count.toLocaleString()} Questions
                    </div>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active
                      ? "bg-violet-600 text-white"
                      : "bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/20"
                  }`}
                >
                  {active ? "Filtered ✓" : `↗ Top`}
                </span>
              </button>
            );
          })
        )}
      </div>

      {selectedCompany !== "All" && (
        <button
          type="button"
          onClick={() => onSelectCompany?.("All")}
          className="w-full rounded-xl border border-border bg-surface-muted py-1.5 text-xs font-semibold text-foreground hover:bg-surface-hover cursor-pointer"
        >
          Clear Company Filter ({selectedCompany})
        </button>
      )}
    </section>
  );
}
