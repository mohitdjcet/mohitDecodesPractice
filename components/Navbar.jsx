"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  FiSun,
  FiMoon,
  FiUnlock,
  FiUser,
  FiZap,
  FiTerminal,
  FiFileText,
  FiCpu,
} from "react-icons/fi";
import { useTheme } from "@/components/ThemeProvider";
import { FREE_SOLVED_LIMIT } from "@/lib/practiceStore";

export default function Navbar({
  solvedCount = 0,
  leadProfile = null,
  onOpenAuth,
  totalProblems = 10200,
}) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname() || "/";
  const isUnlocked = Boolean(leadProfile);
  const freeLeft = Math.max(0, FREE_SOLVED_LIMIT - solvedCount);

  const isPractice =
    pathname === "/" || pathname.startsWith("/problem") || pathname.startsWith("/questions");
  const isPlayground = pathname.startsWith("/playground");
  const isResume = pathname.startsWith("/resume-builder");
  const isProjects = pathname.startsWith("/project-ideas");

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-surface/85 backdrop-blur-md w-full max-w-full overflow-x-clip">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6 min-w-0">
        <div className="flex items-center gap-2.5 xl:gap-5 min-w-0">
          <a
            href="https://mohitdecodes.in"
            className="flex items-center gap-2 text-foreground hover:opacity-90 transition-opacity shrink-0"
            title="MohitDecodes Home"
          >
            <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border transition-transform hover:scale-105">
              <Image
                src="/images/logo.jpeg"
                alt="MohitDecodes"
                width={40}
                height={40}
                className="h-full w-full object-cover object-top"
                priority
              />
            </span>
            <div className="leading-tight min-w-0">
              <div className="font-heading text-sm sm:text-base font-bold tracking-tight">
                MohitDecodes
              </div>
              <p className="hidden xl:block text-[11px] text-muted">
                {totalProblems.toLocaleString()}+ Problems · Free Practice
              </p>
            </div>
          </a>

          {/* Primary Same-Site Navigation Tabs */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-0.5 xl:gap-1">
            <Link
              href="/"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium transition-colors ${
                isPractice
                  ? "bg-surface-hover text-foreground font-semibold border border-border"
                  : "text-foreground/80 hover:bg-surface-hover hover:text-foreground"
              }`}
            >
              <FiZap className="h-3.5 w-3.5 text-violet-500 shrink-0" />
              <span>Interview Practice</span>
            </Link>

            <Link
              href="/playground"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium transition-colors ${
                isPlayground
                  ? "bg-surface-hover text-foreground font-semibold border border-border"
                  : "text-foreground/80 hover:bg-surface-hover hover:text-foreground"
              }`}
              title="Multi-Language Code Playground (17 Languages & Frameworks)"
            >
              <FiTerminal className="h-3.5 w-3.5 text-violet-500 shrink-0" />
              <span>Playground</span>
            </Link>

            <Link
              href="/resume-builder"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium transition-colors ${
                isResume
                  ? "bg-surface-hover text-foreground font-semibold border border-border"
                  : "text-foreground/80 hover:bg-surface-hover hover:text-foreground"
              }`}
              title="Free ATS Resume Builder"
            >
              <FiFileText className={`h-3.5 w-3.5 text-emerald-500 shrink-0`} />
              <span>Resume</span>
            </Link>

            <Link
              href="/project-ideas"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium transition-colors ${
                isProjects
                  ? "bg-surface-hover text-foreground font-semibold border border-border"
                  : "text-foreground/80 hover:bg-surface-hover hover:text-foreground"
              }`}
              title="108 AI & Core Project Ideas"
            >
              <FiCpu className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span>Projects</span>
            </Link>

            <a
              href="https://mohitdecodes.in/ebooks"
              className="hidden lg:inline-flex items-center whitespace-nowrap rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium text-foreground/80 hover:bg-surface-hover hover:text-foreground transition-colors"
            >
              E-Books
            </a>

            <a
              href="https://mohitdecodes.in/premium-course"
              className="hidden lg:inline-flex items-center whitespace-nowrap rounded-full px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm font-medium text-foreground/80 hover:bg-surface-hover hover:text-foreground transition-colors"
            >
              Course
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Progress / Free Gate indicator */}
          <div
            className="hidden xl:flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium"
            title={
              isUnlocked
                ? `All ${totalProblems.toLocaleString()} problems unlocked`
                : `${freeLeft} free no-login problems remaining`
            }
          >
            <FiZap className="h-3.5 w-3.5 text-violet-500 shrink-0" />
            {isUnlocked ? (
              <span>
                <strong className="text-foreground">{solvedCount}</strong>
                <span className="text-muted"> Solved</span>
              </span>
            ) : (
              <span>
                <strong className="text-foreground">
                  {Math.min(solvedCount, FREE_SOLVED_LIMIT)}
                </strong>
                <span className="text-muted">/{FREE_SOLVED_LIMIT} Free</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light/Dark theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-muted text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <FiSun className="h-4 w-4 text-amber-400" />
            ) : (
              <FiMoon className="h-4 w-4 text-indigo-600" />
            )}
          </button>

          {onOpenAuth ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isUnlocked
                  ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/20"
                  : "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm hover:opacity-95"
              }`}
            >
              {isUnlocked ? (
                <>
                  <FiUser className="h-3.5 w-3.5 shrink-0" />
                  <span className="max-w-[68px] sm:max-w-[110px] truncate">{leadProfile.fullName}</span>
                </>
              ) : (
                <>
                  <FiUnlock className="h-3.5 w-3.5 shrink-0" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          ) : (
            <Link
              href="/login"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all ${
                isUnlocked
                  ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/20"
                  : "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-sm hover:opacity-95"
              }`}
            >
              {isUnlocked ? (
                <>
                  <FiUser className="h-3.5 w-3.5 shrink-0" />
                  <span className="max-w-[68px] sm:max-w-[110px] truncate">{leadProfile.fullName}</span>
                </>
              ) : (
                <>
                  <FiUnlock className="h-3.5 w-3.5 shrink-0" />
                  <span>Sign In</span>
                </>
              )}
            </Link>
          )}
        </div>
      </div>

      {/* Mobile 4-Module Quick Switcher Bar */}
      <nav
        aria-label="Module navigation"
        className="md:hidden border-t border-border/70 bg-surface-muted/70 px-2.5 py-1.5 grid grid-cols-4 gap-1"
      >
        <Link
          href="/"
          className={`inline-flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-bold transition-colors ${
            isPractice
              ? "bg-violet-600 text-white shadow-sm"
              : "bg-surface text-muted hover:text-foreground border border-border/70"
          }`}
        >
          <FiZap className="h-3 w-3 shrink-0" />
          <span className="truncate">Practice</span>
        </Link>
        <Link
          href="/playground"
          className={`inline-flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-bold transition-colors ${
            isPlayground
              ? "bg-violet-600 text-white shadow-sm"
              : "bg-surface text-muted hover:text-foreground border border-border/70"
          }`}
        >
          <FiTerminal className="h-3 w-3 shrink-0" />
          <span className="truncate">IDE</span>
        </Link>
        <Link
          href="/resume-builder"
          className={`inline-flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-bold transition-colors ${
            isResume
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-surface text-muted hover:text-foreground border border-border/70"
          }`}
        >
          <FiFileText className="h-3 w-3 shrink-0" />
          <span className="truncate">Resume</span>
        </Link>
        <Link
          href="/project-ideas"
          className={`inline-flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11px] font-bold transition-colors ${
            isProjects
              ? "bg-amber-600 text-white shadow-sm"
              : "bg-surface text-muted hover:text-foreground border border-border/70"
          }`}
        >
          <FiCpu className="h-3 w-3 shrink-0" />
          <span className="truncate">Projects</span>
        </Link>
      </nav>
    </header>
  );
}
