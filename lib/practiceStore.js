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
  removeRegisteredUser,
  saveRegisteredUsers,
} from "./authJwt";

export const FREE_SOLVED_LIMIT = 20;
const STATE_KEY = "md_practice_state_v1";
const LEADS_KEY = "md_practice_marketing_leads_v1";
const PENDING_VERIFICATION_KEY = "md_pending_verification_v1";
const OAUTH_ERROR_KEY = "md_oauth_error_v1";
const RECOVERY_MODE_KEY = "md_password_recovery_v1";

export function consumeOAuthError() {
  if (typeof window === "undefined") return "";
  try {
    const msg = sessionStorage.getItem(OAUTH_ERROR_KEY) || "";
    if (msg) sessionStorage.removeItem(OAUTH_ERROR_KEY);
    return msg;
  } catch {
    return "";
  }
}

export function consumePasswordRecoveryFlag() {
  if (typeof window === "undefined") return false;
  try {
    const active = sessionStorage.getItem(RECOVERY_MODE_KEY) === "1";
    if (active) sessionStorage.removeItem(RECOVERY_MODE_KEY);
    return active;
  } catch {
    return false;
  }
}

export function saveLocalLeadsSnapshot(leads = []) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LEADS_KEY, JSON.stringify((leads || []).slice(0, 500)));
  } catch {
    // ignore storage errors
  }
}

function loadPendingVerificationMap() {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(PENDING_VERIFICATION_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function savePendingVerification(profile) {
  if (typeof window === "undefined" || !profile?.email) return;
  try {
    const map = loadPendingVerificationMap();
    map[normalizeEmail(profile.email)] = profile;
    localStorage.setItem(PENDING_VERIFICATION_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function getPendingVerification(email) {
  if (!email) return null;
  const map = loadPendingVerificationMap();
  return map[normalizeEmail(email)] || null;
}

function clearPendingVerification(email) {
  if (typeof window === "undefined" || !email) return;
  try {
    const map = loadPendingVerificationMap();
    delete map[normalizeEmail(email)];
    localStorage.setItem(PENDING_VERIFICATION_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function buildSupabaseLeadProfile(user, pending = null) {
  const email = normalizeEmail(user?.email || pending?.email || "");
  const meta = user?.user_metadata || {};
  const provider = user?.app_metadata?.provider || "email";
  return {
    userId: user?.id || pending?.userId || `usr_${Date.now().toString(36)}`,
    fullName: (
      meta.full_name ||
      meta.name ||
      pending?.fullName ||
      email.split("@")[0] ||
      "Learner"
    ).trim(),
    email,
    whatsapp: (meta.whatsapp || pending?.whatsapp || "").trim(),
    role: meta.role || pending?.role || "Fresher",
    targetTrack:
      meta.target_track ||
      pending?.targetTrack ||
      "Full-Stack MERN + Next.js + GenAI Cohort",
    marketingOptIn: (meta.marketing_opt_in ?? pending?.marketingOptIn) !== false,
    utmSource: pending?.utmSource || "direct",
    authType: provider === "google" ? "supabase-google" : "supabase-jwt",
    authProvider: provider === "google" ? "google" : "email",
    unlockedFrom: pending?.unlockedFrom || (typeof window !== "undefined" ? window.location.pathname : "/"),
    jwtActive: true,
    emailVerified: Boolean(user?.email_confirmed_at || provider === "google"),
    lastLoginAt: new Date().toISOString(),
  };
}

function mergeArrayUnique(a = [], b = []) {
  return Array.from(new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]));
}

function mergeCloudAndLocalState(localState, cloudRow) {
  if (!cloudRow) return localState;
  return {
    ...localState,
    solvedIds: mergeArrayUnique(cloudRow.solved_ids, localState.solvedIds),
    bookmarkedIds: mergeArrayUnique(cloudRow.bookmarked_ids, localState.bookmarkedIds),
    activityDates: mergeArrayUnique(cloudRow.activity_dates, localState.activityDates),
    notesBySlug: { ...(cloudRow.notes_by_slug || {}), ...(localState.notesBySlug || {}) },
    attemptsBySlug: { ...(cloudRow.attempts_by_slug || {}), ...(localState.attemptsBySlug || {}) },
    codesBySlug: { ...(cloudRow.codes_by_slug || {}), ...(localState.codesBySlug || {}) },
    bookmarkedProjectIds: mergeArrayUnique(
      cloudRow.bookmarked_project_ids,
      localState.bookmarkedProjectIds
    ),
    projectMilestonesBySlug: {
      ...(cloudRow.project_milestones_by_slug || {}),
      ...(localState.projectMilestonesBySlug || {}),
    },
    projectProofsBySlug: {
      ...(cloudRow.project_proofs_by_slug || {}),
      ...(localState.projectProofsBySlug || {}),
    },
    resumesJson:
      Array.isArray(localState.resumesJson) && localState.resumesJson.length > 0
        ? localState.resumesJson
        : Array.isArray(cloudRow.resumes_json)
          ? cloudRow.resumes_json
          : [],
  };
}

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
  projectProofsBySlug: {},
  resumesJson: [],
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
      projectProofsBySlug:
        parsed.projectProofsBySlug && typeof parsed.projectProofsBySlug === "object"
          ? parsed.projectProofsBySlug
          : {},
      resumesJson: Array.isArray(parsed.resumesJson) ? parsed.resumesJson : [],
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
    // Clear any stale local cache when cloud DB is active so deleted DB accounts can re-register freely
    removeRegisteredUser(email);
    deleteLocalLeadByEmail(email);

    const supabase = getSupabaseClient();
    const emailRedirectTo =
      typeof window !== "undefined" ? `${window.location.origin}/login` : undefined;
    const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo,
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
          "This email already exists in Authentication Users. Sign in with your password (or use Forgot Password?)."
        );
        err.code = "ACCOUNT_EXISTS";
        err.existingEmail = email;
        throw err;
      }
      throw new Error(signUpErr.message || "Could not create account.");
    }
    if (
      Array.isArray(signUpData?.user?.identities) &&
      signUpData.user.identities.length === 0
    ) {
      const err = new Error(
        "This email already exists in Authentication Users. Sign in with your password (or use Forgot Password?)."
      );
      err.code = "ACCOUNT_EXISTS";
      err.existingEmail = email;
      throw err;
    }
    if (signUpData?.user?.id) {
      cleanLead.userId = signUpData.user.id;
    }

    // When Email Verification is enabled on Supabase, session is null until link/OTP is confirmed
    if (!signUpData?.session) {
      savePendingVerification(cleanLead);
      return {
        verificationRequired: true,
        email,
        state,
      };
    }

    const verifiedProfile = buildSupabaseLeadProfile(signUpData.user, cleanLead);
    const nextState = await saveLeadAndSyncProgress({
      profile: verifiedProfile,
      state,
    });
    return { verificationRequired: false, state: nextState };
  }

  // Fallback local-only static mode (only when Supabase is NOT configured)
  const existingUsers = loadRegisteredUsers();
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
  return { verificationRequired: false, state: nextState };
}

export async function resendSignupVerification(email) {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) throw new Error("Please enter your Email ID first.");
  if (!isSupabaseConfigured) {
    throw new Error("Cloud email verification is unavailable in offline mode.");
  }
  const supabase = getSupabaseClient();
  const emailRedirectTo =
    typeof window !== "undefined" ? `${window.location.origin}/login` : undefined;
  const { error } = await supabase.auth.resend({
    type: "signup",
    email: cleanEmail,
    options: { emailRedirectTo },
  });
  if (error) {
    throw new Error(error.message || "Could not resend verification email.");
  }
  return true;
}

export async function verifyEmailOtpCode({ email, token, state }) {
  const cleanEmail = normalizeEmail(email);
  const cleanToken = String(token || "").trim();
  if (!cleanEmail || !cleanToken) {
    throw new Error("Please enter the verification code from your email.");
  }
  if (!isSupabaseConfigured) {
    throw new Error("Cloud email verification is unavailable in offline mode.");
  }
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.verifyOtp({
    email: cleanEmail,
    token: cleanToken,
    type: "signup",
  });
  if (error || !data?.user) {
    throw new Error(error?.message || "Invalid or expired verification code.");
  }
  const pending = getPendingVerification(cleanEmail);
  const verifiedProfile = buildSupabaseLeadProfile(data.user, pending);
  clearPendingVerification(cleanEmail);
  return await saveLeadAndSyncProgress({
    profile: verifiedProfile,
    state,
  });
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
      const pending = getPendingVerification(cleanEmail);
      const restored = buildSupabaseLeadProfile(data.user, pending);
      clearPendingVerification(cleanEmail);
      removeRegisteredUser(cleanEmail);
      return await saveLeadAndSyncProgress({
        profile: restored,
        state,
      });
    }
    if (error && /email not confirmed|confirm your email/i.test(error.message || "")) {
      const err = new Error(
        "Your Email ID is not verified yet. Please click the verification link sent to your inbox."
      );
      err.code = "EMAIL_NOT_CONFIRMED";
      err.email = cleanEmail;
      throw err;
    }
    removeRegisteredUser(cleanEmail);
    deleteLocalLeadByEmail(cleanEmail);
    throw new Error(
      "Invalid email or password. If you are new or deleted your account, please Register cleanly."
    );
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

export async function sendPasswordResetEmail(email) {
  const cleanEmail = normalizeEmail(email);
  if (!cleanEmail) throw new Error("Please enter your registered Email ID.");
  if (!isSupabaseConfigured) {
    throw new Error("Password reset email requires Supabase cloud auth.");
  }
  const supabase = getSupabaseClient();
  const redirectTo =
    typeof window !== "undefined" ? `${window.location.origin}/login` : undefined;
  const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
    redirectTo,
  });
  if (error) {
    throw new Error(error.message || "Could not send password reset email.");
  }
  return true;
}

export async function updateAccountPassword({ newPassword, state }) {
  const cleanPass = String(newPassword || "");
  if (cleanPass.length < 6) {
    throw new Error("New password must be at least 6 characters.");
  }
  if (!isSupabaseConfigured) {
    throw new Error("Password update requires Supabase cloud auth.");
  }
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.updateUser({ password: cleanPass });
  if (error || !data?.user) {
    throw new Error(error?.message || "Could not update password.");
  }
  const restored = buildSupabaseLeadProfile(data.user);
  return await saveLeadAndSyncProgress({ profile: restored, state });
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
    unlockedFrom:
      profile.unlockedFrom ||
      (typeof window !== "undefined" ? window.location.pathname || "/" : "direct"),
    authProvider:
      profile.authProvider ||
      (profile.authType?.includes("google") ? "google" : "email"),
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
      const { error: rpcErr } = await supabase.rpc("upsert_marketing_lead", {
        p_email: cleanLead.email,
        p_full_name: cleanLead.fullName,
        p_whatsapp: cleanLead.whatsapp,
        p_role: cleanLead.role,
        p_target_track: cleanLead.targetTrack,
        p_marketing_opt_in: cleanLead.marketingOptIn,
        p_solved_count: cleanLead.solvedCount,
        p_utm_source: cleanLead.utmSource,
        p_unlocked_from: cleanLead.unlockedFrom,
        p_auth_provider: cleanLead.authProvider,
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
          unlocked_from: cleanLead.unlockedFrom,
          auth_provider: cleanLead.authProvider,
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
          solved_ids: nextState.solvedIds || [],
          bookmarked_ids: nextState.bookmarkedIds || [],
          activity_dates: nextState.activityDates || [],
          notes_by_slug: nextState.notesBySlug || {},
          attempts_by_slug: nextState.attemptsBySlug || {},
          codes_by_slug: nextState.codesBySlug || {},
          bookmarked_project_ids: nextState.bookmarkedProjectIds || [],
          project_milestones_by_slug: nextState.projectMilestonesBySlug || {},
          project_proofs_by_slug: nextState.projectProofsBySlug || {},
          resumes_json: nextState.resumesJson || [],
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

export async function updateWhatsAppForLead({ whatsapp, state }) {
  const cleanPhone = String(whatsapp || "").trim();
  if (cleanPhone.replace(/\D/g, "").length < 8) {
    throw new Error("Please enter a valid 10-digit WhatsApp / Mobile number.");
  }
  const currentProfile = state?.leadProfile;
  if (!currentProfile) throw new Error("Sign in first.");
  if (isSupabaseConfigured) {
    try {
      const supabase = getSupabaseClient();
      await supabase.auth.updateUser({ data: { whatsapp: cleanPhone } });
    } catch {
      // continue saving lead profile even if metadata call warns
    }
  }
  return await saveLeadAndSyncProgress({
    profile: { ...currentProfile, whatsapp: cleanPhone },
    state,
  });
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

    // 1. Handle custom mohitdecodes.in Google OAuth callback hash tokens (#md_google_id_token=...)
    if (typeof window !== "undefined" && window.location.hash) {
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const googleError = hashParams.get("md_google_error");
      const googleIdToken = hashParams.get("md_google_id_token");
      const googleNonce = hashParams.get("md_google_nonce") || "";
      const googleAccessToken = hashParams.get("md_google_access_token") || "";
      const hashType = hashParams.get("type");

      if (hashType === "recovery") {
        try {
          sessionStorage.setItem(RECOVERY_MODE_KEY, "1");
        } catch {
          // ignore
        }
      }

      if (googleError) {
        try {
          sessionStorage.setItem(OAUTH_ERROR_KEY, googleError);
        } catch {
          // ignore
        }
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        return workingState;
      }

      if (googleIdToken) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        const { data: idTokenData, error: idTokenErr } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: googleIdToken,
          access_token: googleAccessToken || undefined,
          nonce: googleNonce || undefined,
        });
        if (idTokenErr) {
          try {
            sessionStorage.setItem(
              OAUTH_ERROR_KEY,
              idTokenErr.message || "Google sign-in token exchange failed."
            );
          } catch {
            // ignore
          }
          return workingState;
        }
        if (idTokenData?.user) {
          const email = normalizeEmail(idTokenData.user.email || "");
          const hydrated = buildSupabaseLeadProfile(idTokenData.user, getPendingVerification(email));
          clearPendingVerification(email);
          return await saveLeadAndSyncProgress({
            profile: hydrated,
            state: workingState,
          });
        }
      }
    }

    // 2. Exchange any standard OAuth/Email Confirmation code or token in URL
    const { data: sessionData } = await supabase.auth.getSession();
    const { data: userData, error: userErr } = await supabase.auth.getUser();
    const user = userData?.user || sessionData?.session?.user;

    if (!user) {
      // If user was deleted from Supabase Auth while local state still held a cloud profile, clear it
      if (workingState?.leadProfile?.authType?.startsWith("supabase") && userErr) {
        await supabase.auth.signOut().catch(() => {});
        const cleanedState = { ...workingState, leadProfile: null };
        savePracticeState(cleanedState);
        return cleanedState;
      }
      return workingState;
    }

    // Pull remote progress row cleanly and merge streaks, saved code, milestones & resumes
    const { data: cloudProgress } = await supabase
      .from("user_problem_progress")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (cloudProgress) {
      workingState = mergeCloudAndLocalState(workingState, cloudProgress);
      savePracticeState(workingState);
    }

    const userEmail = normalizeEmail(user.email || "");
    if (
      !workingState?.leadProfile ||
      (userEmail && normalizeEmail(workingState.leadProfile.email) !== userEmail)
    ) {
      const pending = getPendingVerification(userEmail);
      const hydrated = buildSupabaseLeadProfile(user, pending);
      clearPendingVerification(userEmail);
      workingState = await saveLeadAndSyncProgress({
        profile: hydrated,
        state: workingState,
      });
    } else {
      await supabase.from("user_problem_progress").upsert({
        user_id: user.id,
        solved_ids: workingState.solvedIds || [],
        bookmarked_ids: workingState.bookmarkedIds || [],
        activity_dates: workingState.activityDates || [],
        notes_by_slug: workingState.notesBySlug || {},
        attempts_by_slug: workingState.attemptsBySlug || {},
        codes_by_slug: workingState.codesBySlug || {},
        bookmarked_project_ids: workingState.bookmarkedProjectIds || [],
        project_milestones_by_slug: workingState.projectMilestonesBySlug || {},
        project_proofs_by_slug: workingState.projectProofsBySlug || {},
        resumes_json: workingState.resumesJson || [],
        updated_at: new Date().toISOString(),
      });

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
  if (!isSupabaseConfigured || !adminPin) return null;
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("get_marketing_leads", {
      admin_pin: String(adminPin).trim(),
    });
    if (error || !Array.isArray(data)) return null;
    return data.map((row) => ({
      fullName: row.full_name,
      email: row.email,
      whatsapp: row.whatsapp || "",
      role: row.role || "Fresher",
      targetTrack: row.target_track || "",
      marketingOptIn: row.marketing_opt_in !== false,
      solvedCount: row.solved_count ?? 0,
      utmSource: row.utm_source || "direct",
      unlockedFrom: row.unlocked_from || "direct",
      authProvider: row.auth_provider || "email",
      capturedAt: row.updated_at || "",
    }));
  } catch {
    return null;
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
    "Auth Provider",
    "Unlocked From",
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
      l.authProvider || l.auth_provider || "email",
      l.unlockedFrom || l.unlocked_from || "direct",
      l.utmSource || l.utm_source || "direct",
      l.capturedAt || l.updated_at || "",
    ]
      .map(escapeCell)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
