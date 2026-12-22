"use client";

import { getSupabaseClient, isSupabaseConfigured } from "./supabaseClient";
import {
  clearJwtSession,
  generateSalt,
  getActiveJwtSession,
  hashPassword,
  loadRegisteredUsers,
  mintJwtSession,
  normalizeEmail,
  normalizePhoneKey,
  saveRegisteredUsers,
} from "./authJwt";

export const FREE_SOLVED_LIMIT = 20;
const STATE_KEY = "md_practice_state_v1";
const LEADS_KEY = "md_practice_marketing_leads_v1";

export const DEFAULT_PRACTICE_STATE = {
  solvedIds: [],
  bookmarkedIds: [],
  activityDates: [],
  notesBySlug: {},
  attemptsBySlug: {},
  codesBySlug: {},
  selectedMcqBySlug: {},
  bookmarkedProjectIds: [],
  projectMilestonesBySlug: {},
  leadProfile: null,
};

export function getLocalIsoDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function withSolvedActivity(state, problemId) {
  const prevSolved = Array.isArray(state?.solvedIds) ? state.solvedIds : [];
  const nextSolved = prevSolved.includes(problemId) ? prevSolved : [...prevSolved, problemId];
  const today = getLocalIsoDate();
  const prevDates = Array.isArray(state?.activityDates) ? state.activityDates : [];
  const nextDates = prevDates.includes(today) ? prevDates : [...prevDates, today];
  return {
    ...state,
    solvedIds: nextSolved,
    activityDates: nextDates,
  };
}

export function computeStreakStats(activityDates = []) {
  const unique = Array.from(new Set((activityDates || []).filter(Boolean))).sort();
  if (unique.length === 0) {
    return { currentStreak: 0, longestStreak: 0, activeDaysCount: 0 };
  }

  let longest = 1;
  let run = 1;
  for (let i = 1; i < unique.length; i++) {
    const prev = new Date(`${unique[i - 1]}T00:00:00Z`);
    const cur = new Date(`${unique[i]}T00:00:00Z`);
    const diffDays = Math.round((cur - prev) / 86400000);
    if (diffDays === 1) {
      run++;
      if (run > longest) longest = run;
    } else if (diffDays > 1) {
      run = 1;
    }
  }

  const todayStr = getLocalIsoDate();
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yestStr = getLocalIsoDate(yestDate);

  const dateSet = new Set(unique);
  let anchor = dateSet.has(todayStr) ? todayStr : dateSet.has(yestStr) ? yestStr : null;
  let currentStreak = 0;
  if (anchor) {
    const curDate = new Date(`${anchor}T00:00:00Z`);
    while (dateSet.has(curDate.toISOString().slice(0, 10))) {
      currentStreak++;
      curDate.setUTCDate(curDate.getUTCDate() - 1);
    }
  }

  return { currentStreak, longestStreak: longest, activeDaysCount: unique.length };
}

export function loadPracticeState() {
  if (typeof window === "undefined") return { ...DEFAULT_PRACTICE_STATE };
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return { ...DEFAULT_PRACTICE_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PRACTICE_STATE,
      ...parsed,
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      activityDates: Array.isArray(parsed.activityDates) ? parsed.activityDates : [],
      bookmarkedProjectIds: Array.isArray(parsed.bookmarkedProjectIds)
        ? parsed.bookmarkedProjectIds
        : [],
      projectMilestonesBySlug:
        parsed.projectMilestonesBySlug && typeof parsed.projectMilestonesBySlug === "object"
          ? parsed.projectMilestonesBySlug
          : {},
    };
  } catch {
    return { ...DEFAULT_PRACTICE_STATE };
  }
}

export function savePracticeState(nextState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(nextState));
  } catch {
    // ignore storage quota errors
  }
}

export function requiresLoginGate(problem, state) {
  if (!problem || state?.leadProfile) return false;
  const solvedCount = state?.solvedIds?.length || 0;
  // First 20 completed problems require zero login; once 20 are solved (or trying #21+ after 20), login is required.
  if (solvedCount >= FREE_SOLVED_LIMIT) {
    // Still allow revisiting already-solved problems; gate new/unsolved or #21+ progression.
    return !state.solvedIds.includes(problem.id) || problem.id > FREE_SOLVED_LIMIT;
  }
  return false;
}

export function loadLocalLeads() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function deleteLocalLeadByEmail(email) {
  if (typeof window === "undefined") return [];
  const next = loadLocalLeads().filter(
    (item) => (item.email || "").toLowerCase() !== String(email || "").toLowerCase()
  );
  try {
    localStorage.setItem(LEADS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

export async function registerAccountWithPassword({ profile, state }) {
  const email = normalizeEmail(profile.email);
  const phoneKey = normalizePhoneKey(profile.whatsapp);
  const password = String(profile.password || "");

  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }

  const existingUsers = loadRegisteredUsers();
  const existingLeads = loadLocalLeads();

  const dupUser = existingUsers.find(
    (u) =>
      normalizeEmail(u.email) === email ||
      (phoneKey.length >= 8 && normalizePhoneKey(u.whatsapp) === phoneKey)
  );
  if (dupUser) {
    const err = new Error(
      "An account with this Email or Mobile is already registered. Please sign in with your password instead."
    );
    err.code = "ACCOUNT_EXISTS";
    err.existingEmail = dupUser.email;
    throw err;
  }

  const dupLead = existingLeads.find(
    (l) =>
      normalizeEmail(l.email) === email ||
      (phoneKey.length >= 8 && normalizePhoneKey(l.whatsapp) === phoneKey)
  );
  if (dupLead && isSupabaseConfigured === false) {
    // Allow converting a legacy lead without password once, or prevent double-entry
    // If legacy entry had a registered account it was caught above; here we upgrade cleanly without duplicating.
  }

  const cleanLead = {
    userId: `usr_${Date.now().toString(36)}`,
    fullName: (profile.fullName || "").trim(),
    email,
    whatsapp: (profile.whatsapp || "").trim(),
    role: profile.role || "Fresher",
    targetTrack: profile.targetTrack || "Full-Stack MERN + Next.js + GenAI Cohort",
    marketingOptIn: profile.marketingOptIn !== false,
    solvedCount: state?.solvedIds?.length || 0,
    utmSource:
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("utm_source") || "direct"
        : "direct",
    capturedAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient();
    const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: cleanLead.fullName,
          whatsapp: cleanLead.whatsapp,
          role: cleanLead.role,
          target_track: cleanLead.targetTrack,
          marketing_opt_in: cleanLead.marketingOptIn,
        },
      },
    });
    if (signUpErr) {
      if (/already registered|already exists/i.test(signUpErr.message || "")) {
        const err = new Error(
          "This email is already registered. Please sign in with your password."
        );
        err.code = "ACCOUNT_EXISTS";
        err.existingEmail = email;
        throw err;
      }
      throw new Error(signUpErr.message || "Could not create account.");
    }
    if (signUpData?.user?.id) {
      cleanLead.userId = signUpData.user.id;
    }
  }

  // Save unique hashed credentials locally for offline/static JWT login continuity
  const salt = generateSalt();
  const passwordHash = await hashPassword(password, salt);
  saveRegisteredUsers([
    {
      ...cleanLead,
      salt,
      passwordHash,
    },
    ...existingUsers,
  ]);

  const { token } = await mintJwtSession(cleanLead);
  const profileWithJwt = {
    ...cleanLead,
    authType: "jwt",
    jwtActive: Boolean(token),
  };

  const nextState = await saveLeadAndSyncProgress({
    profile: profileWithJwt,
    state,
    skipDuplicateCheck: true,
  });
  return nextState;
}

export async function loginAccountWithPassword({ email, password, state }) {
  const cleanEmail = normalizeEmail(email);
  const rawPass = String(password || "");

  if (!cleanEmail || !rawPass) {
    throw new Error("Please enter both Email ID and Password.");
  }

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password: rawPass,
    });
    if (!error && data?.user) {
      const meta = data.user.user_metadata || {};
      const restored = {
        userId: data.user.id,
        fullName: meta.full_name || cleanEmail.split("@")[0],
        email: cleanEmail,
        whatsapp: meta.whatsapp || "",
        role: meta.role || "Fresher",
        targetTrack: meta.target_track || "Full-Stack MERN + Next.js + GenAI Cohort",
        marketingOptIn: meta.marketing_opt_in !== false,
        authType: "supabase-jwt",
        jwtActive: Boolean(data.session?.access_token),
        lastLoginAt: new Date().toISOString(),
      };
      const nextState = { ...state, leadProfile: restored };
      savePracticeState(nextState);
      return await syncCloudProgressIfLoggedIn(nextState);
    }
    if (error && !loadRegisteredUsers().some((u) => normalizeEmail(u.email) === cleanEmail)) {
      throw new Error(error.message || "Invalid email or password.");
    }
  }

  const users = loadRegisteredUsers();
  const user = users.find((u) => normalizeEmail(u.email) === cleanEmail);
  if (!user) {
    const err = new Error(
      "No registered account found for this Email ID. Please register once cleanly."
    );
    err.code = "ACCOUNT_NOT_FOUND";
    throw err;
  }

  const candidateHash = await hashPassword(rawPass, user.salt);
  if (candidateHash !== user.passwordHash) {
    throw new Error("Incorrect password. Please try again.");
  }

  const nowIso = new Date().toISOString();
  const updatedUsers = users.map((u) =>
    normalizeEmail(u.email) === cleanEmail ? { ...u, lastLoginAt: nowIso } : u
  );
  saveRegisteredUsers(updatedUsers);

  const { token } = await mintJwtSession(user);
  const restoredProfile = {
    userId: user.userId,
    fullName: user.fullName,
    email: user.email,
    whatsapp: user.whatsapp,
    role: user.role,
    targetTrack: user.targetTrack,
    marketingOptIn: user.marketingOptIn,
    solvedCount: state?.solvedIds?.length || user.solvedCount || 0,
    capturedAt: user.capturedAt,
    lastLoginAt: nowIso,
    authType: "jwt",
    jwtActive: Boolean(token),
  };

  const nextState = {
    ...state,
    leadProfile: restoredProfile,
  };
  savePracticeState(nextState);
  return nextState;
}

export async function signOutAccount(state) {
  clearJwtSession();
  if (isSupabaseConfigured) {
    try {
      const supabase = getSupabaseClient();
      await supabase.auth.signOut();
    } catch {
      // ignore offline signOut errors
    }
  }
  const nextState = {
    ...state,
    leadProfile: null,
  };
  savePracticeState(nextState);
  return nextState;
}

export async function saveLeadAndSyncProgress({ profile, state }) {
  const cleanLead = {
    userId: profile.userId || `usr_${Date.now().toString(36)}`,
    fullName: (profile.fullName || "").trim(),
    email: normalizeEmail(profile.email),
    whatsapp: (profile.whatsapp || "").trim(),
    role: profile.role || "Fresher",
    targetTrack: profile.targetTrack || "Full-Stack MERN + Next.js + GenAI Cohort",
    marketingOptIn: profile.marketingOptIn !== false,
    solvedCount: state?.solvedIds?.length || 0,
    utmSource:
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("utm_source") || "direct"
        : "direct",
    capturedAt: profile.capturedAt || new Date().toISOString(),
    lastLoginAt: profile.lastLoginAt || new Date().toISOString(),
    authType: profile.authType || "jwt",
    jwtActive: profile.jwtActive !== false,
  };

  // 1. Always update local practice state + deduplicated local marketing vault
  const nextState = {
    ...state,
    leadProfile: cleanLead,
  };
  savePracticeState(nextState);

  if (typeof window !== "undefined") {
    try {
      const cleanPhoneKey = normalizePhoneKey(cleanLead.whatsapp);
      const existing = loadLocalLeads().filter(
        (item) =>
          normalizeEmail(item.email) !== cleanLead.email &&
          (!cleanPhoneKey || normalizePhoneKey(item.whatsapp) !== cleanPhoneKey)
      );
      existing.unshift(cleanLead);
      localStorage.setItem(LEADS_KEY, JSON.stringify(existing.slice(0, 500)));
    } catch {
      // ignore storage errors
    }
  }

  // 2. Sync to Supabase Free Tier when keys are configured
  if (isSupabaseConfigured) {
    try {
      const supabase = getSupabaseClient();
      // Always store unlock form leads into central marketing_leads table via RPC (with insert fallback)
      const { error: rpcErr } = await supabase.rpc("upsert_marketing_lead", {
        p_email: cleanLead.email,
        p_full_name: cleanLead.fullName,
        p_whatsapp: cleanLead.whatsapp,
        p_role: cleanLead.role,
        p_target_track: cleanLead.targetTrack,
        p_marketing_opt_in: cleanLead.marketingOptIn,
        p_solved_count: cleanLead.solvedCount,
        p_utm_source: cleanLead.utmSource,
      });
      if (rpcErr) {
        await supabase.from("marketing_leads").insert({
          email: cleanLead.email,
          full_name: cleanLead.fullName,
          whatsapp: cleanLead.whatsapp,
          role: cleanLead.role,
          target_track: cleanLead.targetTrack,
          marketing_opt_in: cleanLead.marketingOptIn,
          solved_count: cleanLead.solvedCount,
          utm_source: cleanLead.utmSource,
          updated_at: cleanLead.capturedAt,
        });
      }

      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (user) {
        await supabase.from("practice_leads").upsert({
          id: user.id,
          full_name: cleanLead.fullName,
          email: cleanLead.email || user.email,
          whatsapp: cleanLead.whatsapp,
          role: cleanLead.role,
          target_track: cleanLead.targetTrack,
          marketing_opt_in: cleanLead.marketingOptIn,
          solved_count: cleanLead.solvedCount,
          utm_source: cleanLead.utmSource,
          updated_at: cleanLead.capturedAt,
        });

        await supabase.from("user_problem_progress").upsert({
          user_id: user.id,
          solved_ids: state.solvedIds || [],
          bookmarked_ids: state.bookmarkedIds || [],
          notes_by_slug: state.notesBySlug || {},
          attempts_by_slug: state.attemptsBySlug || {},
          updated_at: cleanLead.capturedAt,
        });
      }
    } catch {
      // Keep local persistence seamless even if network sync fails
    }
  }

  // 3. Optional Google Sheets webhook mirror for Mohit's marketing sheet
  const webhook = (process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL || "").trim();
  if (webhook.startsWith("http")) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanLead),
        mode: "no-cors",
      });
    } catch {
      // Non-blocking marketing sync
    }
  }

  return nextState;
}

export async function syncCloudProgressIfLoggedIn(state) {
  let workingState = state;
  // Verify local JWT token validity when using local JWT auth
  if (workingState?.leadProfile?.authType === "jwt") {
    const activeJwt = await getActiveJwtSession();
    if (!activeJwt) {
      workingState = { ...workingState, leadProfile: null };
      savePracticeState(workingState);
    }
  } else if (!workingState?.leadProfile) {
    const activeJwt = await getActiveJwtSession();
    if (activeJwt?.payload?.email) {
      const matched = loadRegisteredUsers().find(
        (u) => normalizeEmail(u.email) === normalizeEmail(activeJwt.payload.email)
      );
      if (matched) {
        workingState = {
          ...workingState,
          leadProfile: {
            userId: matched.userId,
            fullName: matched.fullName,
            email: matched.email,
            whatsapp: matched.whatsapp,
            role: matched.role,
            targetTrack: matched.targetTrack,
            marketingOptIn: matched.marketingOptIn,
            authType: "jwt",
            jwtActive: true,
          },
        };
        savePracticeState(workingState);
      }
    }
  }

  if (!isSupabaseConfigured) return workingState;
  try {
    const supabase = getSupabaseClient();
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return workingState;

    await supabase.from("user_problem_progress").upsert({
      user_id: user.id,
      solved_ids: workingState.solvedIds || [],
      bookmarked_ids: workingState.bookmarkedIds || [],
      notes_by_slug: workingState.notesBySlug || {},
      attempts_by_slug: workingState.attemptsBySlug || {},
      updated_at: new Date().toISOString(),
    });

    if (workingState.leadProfile) {
      await supabase
        .from("practice_leads")
        .update({
          solved_count: workingState.solvedIds?.length || 0,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);
    }
  } catch {
    // Non-blocking sync
  }
  return workingState;
}

export async function fetchCloudLeadsWithPin(adminPin) {
  if (!isSupabaseConfigured || !adminPin) return [];
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("get_marketing_leads", {
      admin_pin: String(adminPin).trim(),
    });
    if (error || !Array.isArray(data)) return [];
    return data.map((row) => ({
      fullName: row.full_name,
      email: row.email,
      whatsapp: row.whatsapp || "",
      role: row.role || "Fresher",
      targetTrack: row.target_track || "",
      marketingOptIn: row.marketing_opt_in !== false,
      solvedCount: row.solved_count ?? 0,
      utmSource: row.utm_source || "direct",
      capturedAt: row.updated_at || "",
    }));
  } catch {
    return [];
  }
}

export async function deleteCloudLeadWithPin(adminPin, email) {
  if (!isSupabaseConfigured || !adminPin || !email) return false;
  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.rpc("delete_marketing_lead", {
      admin_pin: String(adminPin).trim(),
      target_email: String(email).trim().toLowerCase(),
    });
    return !error;
  } catch {
    return false;
  }
}

export function exportLeadsToCsv(leads) {
  const headers = [
    "Full Name",
    "Email",
    "WhatsApp",
    "Role",
    "Target Track",
    "Solved Count",
    "Marketing Opt-In",
    "UTM Source",
    "Captured At",
  ];
  const escapeCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const rows = leads.map((l) =>
    [
      l.fullName || l.full_name,
      l.email,
      l.whatsapp,
      l.role,
      l.targetTrack || l.target_track,
      l.solvedCount ?? l.solved_count ?? 0,
      (l.marketingOptIn ?? l.marketing_opt_in ?? true) ? "Yes" : "No",
      l.utmSource || l.utm_source || "direct",
      l.capturedAt || l.updated_at || "",
    ]
      .map(escapeCell)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
