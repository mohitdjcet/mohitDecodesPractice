"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FiDownload,
  FiSearch,
  FiArrowLeft,
  FiUsers,
  FiCheckCircle,
  FiTrash2,
  FiDatabase,
  FiLock,
  FiRefreshCw,
  FiUnlock,
} from "react-icons/fi";
import Navbar from "@/components/Navbar";
import {
  deleteCloudLeadWithPin,
  deleteLocalLeadByEmail,
  exportLeadsToCsv,
  fetchCloudLeadsWithPin,
  loadLocalLeads,
  loadPracticeState,
  saveLocalLeadsSnapshot,
} from "@/lib/practiceStore";
import { isSupabaseConfigured } from "@/lib/supabaseClient";

const ADMIN_PASSCODE = (process.env.NEXT_PUBLIC_LEADS_ADMIN_PIN || "mohit2027").trim();
const ADMIN_SESSION_KEY = "md_leads_admin_unlocked_v1";

export default function LeadsPage() {
  const [practiceState, setPracticeState] = useState({
    solvedIds: [],
    bookmarkedIds: [],
    leadProfile: null,
  });
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [loadingCloud, setLoadingCloud] = useState(false);
  const [leads, setLeads] = useState([]);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  async function refreshLeads(pinValue) {
    if (!isSupabaseConfigured || !pinValue) {
      setLeads(loadLocalLeads());
      return;
    }
    setLoadingCloud(true);
    try {
      const cloudList = await fetchCloudLeadsWithPin(pinValue);
      if (Array.isArray(cloudList)) {
        // Cloud database is source of truth when Supabase is connected
        setLeads(cloudList);
        saveLocalLeadsSnapshot(cloudList);
      } else {
        setLeads(loadLocalLeads());
      }
    } finally {
      setLoadingCloud(false);
    }
  }

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setPracticeState(loadPracticeState());
      const localList = loadLocalLeads();
      setLeads(localList);
      try {
        if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") {
          setAdminUnlocked(true);
          refreshLeads(ADMIN_PASSCODE);
        }
      } catch {
        // ignore storage restrictions
      }
    });
    return () => {
      active = false;
    };
  }, []);

  function handleUnlockAdmin(e) {
    e.preventDefault();
    setPinError("");
    if (pinInput.trim() === ADMIN_PASSCODE) {
      setAdminUnlocked(true);
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      } catch {
        // ignore
      }
      refreshLeads(pinInput.trim());
    } else {
      setPinError("Incorrect admin passcode. Please try again.");
    }
  }

  const roles = useMemo(
    () => ["All", ...Array.from(new Set(leads.map((l) => l.role).filter(Boolean))).sort()],
    [leads]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((l) => {
      if (roleFilter !== "All" && l.role !== roleFilter) return false;
      if (!q) return true;
      return `${l.fullName || l.full_name || ""} ${l.email || ""} ${l.whatsapp || ""} ${
        l.role || ""
      } ${l.targetTrack || l.target_track || ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [leads, query, roleFilter]);

  const optInCount = leads.filter(
    (l) => l.marketingOptIn ?? l.marketing_opt_in ?? false
  ).length;
  const googleCount = leads.filter(
    (l) => (l.authProvider || l.auth_provider) === "google"
  ).length;
  const whatsappCount = leads.filter((l) => Boolean((l.whatsapp || "").trim())).length;

  function handleDownloadJson() {
    const blob = new Blob([JSON.stringify(filtered, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `mohitdecodes-practice-leads-${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function handleDeleteLead(email) {
    deleteLocalLeadByEmail(email);
    await deleteCloudLeadWithPin(ADMIN_PASSCODE, email);
    setLeads((prev) =>
      prev.filter((item) => (item.email || "").toLowerCase() !== String(email || "").toLowerCase())
    );
  }
  function handleDownloadCsv() {
    const csv = exportLeadsToCsv(filtered);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `mohitdecodes-practice-leads-${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar
        solvedCount={(practiceState.solvedIds || []).length}
        leadProfile={practiceState.leadProfile}
        totalProblems={10200}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-8 space-y-6">
        {!adminUnlocked ? (
          <div className="mx-auto max-w-md rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-violet-500">
              <FiLock className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Private Admin Vault</span>
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold text-foreground">
                Marketing Leads Vault Locked
              </h1>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Enter your admin passcode to inspect student registrations or export CSV/JSON leads.
              </p>
            </div>
            <form onSubmit={handleUnlockAdmin} className="space-y-3">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter Admin Passcode"
                aria-label="Admin Passcode"
                className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm text-foreground focus:border-violet-500 focus:outline-none"
              />
              {pinError && <p className="text-xs text-rose-500 font-medium">{pinError}</p>}
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 cursor-pointer"
              >
                <FiUnlock className="h-4 w-4" />
                <span>Unlock Leads Vault</span>
              </button>
            </form>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-foreground"
            >
              <FiArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Practice Lab</span>
            </Link>
          </div>
        ) : (
        <>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-500 hover:underline mb-2"
            >
              <FiArrowLeft className="h-3.5 w-3.5" />
              <span>Back to 10,200+ Problems Catalog</span>
            </Link>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              Marketing Leads Vault
            </h1>
            <p className="text-sm text-muted mt-1">
              Leads captured automatically when users unlock after completing 20 free problems.{" "}
              {isSupabaseConfigured
                ? "Cloud sync to Supabase Postgres is active."
                : "Running in local vault mode (add Supabase keys in .env.local for central cloud collection)."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => refreshLeads(ADMIN_PASSCODE)}
              disabled={loadingCloud}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:bg-surface-hover disabled:opacity-50 cursor-pointer"
            >
              <FiRefreshCw className={`h-4 w-4 text-emerald-500 ${loadingCloud ? "animate-spin" : ""}`} />
              <span>{loadingCloud ? "Refreshing..." : "Refresh DB"}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSetupGuide((s) => !s)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:bg-surface-hover cursor-pointer"
            >
              <FiDatabase className="h-4 w-4 text-violet-500" />
              <span>Cloud Sync Setup</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-foreground hover:bg-surface-hover disabled:opacity-50 cursor-pointer"
            >
              <FiDownload className="h-4 w-4" />
              <span>JSON Backup</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCsv}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <FiDownload className="h-4 w-4" />
              <span>Export CSV ({filtered.length})</span>
            </button>
          </div>
        </div>

        {showSetupGuide && (
          <div className="rounded-2xl border border-violet-500/30 bg-surface p-5 space-y-2.5 text-xs sm:text-sm">
            <h2 className="font-heading text-base font-bold text-foreground">
              3-Step Free Cloud Sync (Supabase + Optional Google Sheet)
            </h2>
            <ol className="list-decimal pl-5 space-y-1.5 text-muted">
              <li>
                Create a free project on <strong className="text-foreground">Supabase.com</strong>{" "}
                (500 MB DB + 50,000 MAU free, no card) and run{" "}
                <code className="text-foreground font-mono">supabase/schema.sql</code> inside SQL Editor.
              </li>
              <li>
                Add <code className="text-foreground font-mono">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                <code className="text-foreground font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
                in <code className="text-foreground font-mono">.env.local</code> (or Cloudflare Pages Env Vars).
              </li>
              <li>
                Optional: set{" "}
                <code className="text-foreground font-mono">NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL</code>{" "}
                to auto-append every student unlock directly into your marketing Google Sheet.
              </li>
            </ol>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center gap-2 text-xs text-muted font-medium">
              <FiUsers className="h-4 w-4 text-violet-500" />
              <span>{loadingCloud ? "Syncing Cloud Leads..." : "Total Captured Leads"}</span>
            </div>
            <p className="mt-1 font-heading text-2xl font-bold text-foreground">{leads.length}</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center gap-2 text-xs text-muted font-medium">
              <FiCheckCircle className="h-4 w-4 text-emerald-500" />
              <span>WhatsApp / Opt-In</span>
            </div>
            <p className="mt-1 font-heading text-2xl font-bold text-foreground">
              {whatsappCount} <span className="text-sm font-normal text-muted">/ {optInCount}</span>
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-xs text-muted font-medium">Google vs Email Signups</p>
            <p className="mt-1 font-heading text-2xl font-bold text-foreground">
              {googleCount}{" "}
              <span className="text-sm font-normal text-muted">
                Google · {Math.max(0, leads.length - googleCount)} Email
              </span>
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-xs text-muted font-medium">Cloud Sync Status</p>
            <p className="mt-1 font-heading text-base font-bold text-foreground">
              {isSupabaseConfigured ? "Supabase Connected" : "Local Vault Active"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface overflow-hidden">
          <div className="border-b border-border p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search captured leads by name, email, role..."
                className="w-full rounded-xl border border-border bg-surface-muted pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter leads by status"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-xl border border-border bg-surface-muted px-3 py-2 text-xs sm:text-sm text-foreground focus:border-violet-500 focus:outline-none"
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r === "All" ? "All Statuses" : r}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted">
              No leads captured in this browser yet. Complete 20 problems (or click{" "}
              <strong className="text-foreground">Sign In</strong> in the navbar) to test registration &amp;
              lead capture.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-surface-muted text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">WhatsApp</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Target Track</th>
                    <th className="px-4 py-3 font-semibold">Solved</th>
                    <th className="px-4 py-3 font-semibold">Auth / Origin</th>
                    <th className="px-4 py-3 font-semibold">Opt-In</th>
                    <th className="px-4 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((lead, idx) => {
                    const name = lead.fullName || lead.full_name || "Learner";
                    const track = lead.targetTrack || lead.target_track || "-";
                    const solved = lead.solvedCount ?? lead.solved_count ?? 0;
                    const provider = lead.authProvider || lead.auth_provider || "email";
                    const unlockedFrom = lead.unlockedFrom || lead.unlocked_from || "/";
                    const optIn = lead.marketingOptIn ?? lead.marketing_opt_in ?? false;
                    return (
                      <tr key={`${lead.email}-${idx}`} className="hover:bg-surface-hover/40">
                        <td className="px-4 py-3 font-semibold text-foreground">{name}</td>
                        <td className="px-4 py-3 text-muted">{lead.email}</td>
                        <td className="px-4 py-3 text-muted">{lead.whatsapp || "—"}</td>
                        <td className="px-4 py-3 text-foreground">{lead.role}</td>
                        <td className="px-4 py-3 text-muted">{track}</td>
                        <td className="px-4 py-3 font-mono text-foreground">{solved}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-1">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                provider === "google"
                                  ? "bg-sky-500/15 text-sky-500"
                                  : "bg-violet-500/15 text-violet-500"
                              }`}
                            >
                              {provider}
                            </span>
                            <span className="text-[11px] font-mono text-muted">{unlockedFrom}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              optIn
                                ? "bg-emerald-500/15 text-emerald-500"
                                : "bg-surface-muted text-muted"
                            }`}
                          >
                            {optIn ? "Yes" : "No"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.email)}
                            aria-label={`Remove ${name}`}
                            className="inline-flex items-center justify-center rounded-lg p-1.5 text-muted hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                          >
                            <FiTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
        </>
        )}
      </main>
    </div>
  );
}
