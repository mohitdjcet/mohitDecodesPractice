"use client";

import { useState } from "react";
import {
  FiArrowRight,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLock,
  FiLogOut,
  FiShield,
  FiUnlock,
  FiUserCheck,
  FiUserPlus,
} from "react-icons/fi";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";
import {
  EXPERIENCE_OPTIONS,
  TARGET_TRACK_OPTIONS,
} from "@/lib/authJwt";
import {
  FREE_SOLVED_LIMIT,
  loginAccountWithPassword,
  registerAccountWithPassword,
  signOutAccount,
} from "@/lib/practiceStore";

export default function AuthCardContent({
  practiceState,
  onAuthComplete,
  onClose,
  solvedCount = 0,
  reason = "gate",
  initialMode = "login",
  isModal = true,
}) {
  const existingProfile = practiceState?.leadProfile || null;
  const [mode, setMode] = useState(initialMode); // "login" | "register"

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Registration fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [password, setPassword] = useState("");
  const [showRegPass, setShowRegPass] = useState(false);
  const [role, setRole] = useState(EXPERIENCE_OPTIONS[0]);
  const [targetTrack, setTargetTrack] = useState(TARGET_TRACK_OPTIONS[0]);
  const [marketingOptIn, setMarketingOptIn] = useState(true);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [suggestSwitchTo, setSuggestSwitchTo] = useState(null);

  const supabaseEnabled = isSupabaseConfigured;

  async function handleGoogleLogin() {
    const sb = getSupabaseClient();
    if (!sb) return;
    setErrorMsg("");
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.href },
    });
    if (error) {
      setErrorMsg(error.message);
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setSuggestSwitchTo(null);

    const cleanEmail = loginEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid registered Email ID.");
      return;
    }
    if (loginPassword.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    setSaving(true);
    try {
      const nextState = await loginAccountWithPassword({
        email: cleanEmail,
        password: loginPassword,
        state: practiceState,
      });
      onAuthComplete(nextState);
    } catch (err) {
      setErrorMsg(err?.message || "Login failed. Please check credentials.");
      if (err?.code === "ACCOUNT_NOT_FOUND") {
        setSuggestSwitchTo("register");
        setEmail(cleanEmail);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setSuggestSwitchTo(null);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = whatsapp.replace(/\s+/g, "");

    if (cleanName.length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid Email ID.");
      return;
    }
    if (cleanPhone.replace(/\D/g, "").length < 8) {
      setErrorMsg("Please enter a valid WhatsApp / Mobile number.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Create a password of at least 6 characters.");
      return;
    }

    setSaving(true);
    try {
      const nextState = await registerAccountWithPassword({
        profile: {
          fullName: cleanName,
          email: cleanEmail,
          whatsapp: cleanPhone,
          password,
          role,
          targetTrack,
          marketingOptIn,
        },
        state: practiceState,
      });
      onAuthComplete(nextState);
    } catch (err) {
      setErrorMsg(err?.message || "Could not complete registration.");
      if (err?.code === "ACCOUNT_EXISTS") {
        setSuggestSwitchTo("login");
        setLoginEmail(err.existingEmail || cleanEmail);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSignOutClick() {
    setSaving(true);
    try {
      const nextState = await signOutAccount(practiceState);
      onAuthComplete(nextState);
    } finally {
      setSaving(false);
    }
  }

  if (existingProfile) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-300">
          <FiShield className="h-4 w-4" />
          <span>Active JWT Session Verified</span>
        </div>

        <div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
            {existingProfile.fullName}
          </h2>
          <p className="text-xs sm:text-sm text-muted mt-0.5">{existingProfile.email}</p>
        </div>

        <div className="rounded-xl border border-border bg-surface-muted/70 p-3.5 space-y-2 text-xs">
          <div className="flex justify-between gap-2">
            <span className="text-muted">Experience Tier</span>
            <span className="font-semibold text-foreground">{existingProfile.role}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted">Learning Track</span>
            <span className="font-semibold text-foreground text-right">
              {existingProfile.targetTrack}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-muted">Unlocked Modules</span>
            <span className="font-bold text-emerald-500">
              10,200+ Problems · 108 Projects · 52 Resumes
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOutClick}
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted py-2.5 px-4 text-xs sm:text-sm font-semibold text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
        >
          <FiLogOut className="h-4 w-4" />
          <span>Sign out / Switch profile ({existingProfile.fullName})</span>
        </button>
      </div>
    );
  }

  const badgeText =
    reason === "resume-samples"
      ? "Login to Unlock 20 Fresher & 30 Experienced Resumes"
      : reason === "project-ideas"
        ? "Login to Unlock Projects #21 to #108"
        : solvedCount >= FREE_SOLVED_LIMIT
          ? `${FREE_SOLVED_LIMIT} Free Milestone Reached · Login Required`
          : "1 Account · Unlocks Everything Free";

  const subtitleText =
    mode === "login"
      ? "Pick up where you left off with Email & Password — zero repeated forms."
      : "Register once cleanly to get instant JWT access across 10,200+ Problems, 108 Projects & 52 ATS Resumes.";

  return (
    <div>
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-1 text-[11px] font-semibold text-violet-600 dark:text-violet-300">
          <FiLock className="h-3 w-3" />
          <span>{badgeText}</span>
        </span>

        <h2
          id="lead-modal-title"
          className="mt-3 font-heading text-xl sm:text-2xl font-bold text-foreground"
        >
          {mode === "login" ? "Sign in to your account" : "Create your free account"}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed">{subtitleText}</p>
      </div>

      {/* Google OAuth shortcut when Supabase is connected */}
      {supabaseEnabled && (
        <div className="mb-4">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted py-2.5 px-4 text-sm font-semibold text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
          >
            <span>Sign in with Google</span>
          </button>
          <div className="relative my-3.5 flex items-center justify-center">
            <span className="h-px w-full bg-border" />
            <span className="bg-surface px-3 text-[11px] text-muted uppercase tracking-wider shrink-0">
              or continue with email
            </span>
            <span className="h-px w-full bg-border" />
          </div>
        </div>
      )}

      {/* Mode Switcher: Sign In vs One-Time Registration */}
      <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-surface-muted p-1">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setErrorMsg("");
            setSuggestSwitchTo(null);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
            mode === "login"
              ? "bg-surface text-foreground shadow-sm border border-border"
              : "text-muted hover:text-foreground"
          }`}
        >
          <FiUserCheck className="h-3.5 w-3.5" />
          <span>Sign In</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMode("register");
            setErrorMsg("");
            setSuggestSwitchTo(null);
          }}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
            mode === "register"
              ? "bg-surface text-foreground shadow-sm border border-border"
              : "text-muted hover:text-foreground"
          }`}
        >
          <FiUserPlus className="h-3.5 w-3.5" />
          <span>Register (New)</span>
        </button>
      </div>

      {mode === "login" ? (
        <form onSubmit={handleLoginSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Email ID *</label>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Password *</label>
            <div className="relative">
              <input
                type={showLoginPass ? "text" : "password"}
                required
                minLength={6}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-border bg-surface-muted pl-3 pr-10 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowLoginPass((v) => !v)}
                aria-label={showLoginPass ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-foreground cursor-pointer p-1"
              >
                {showLoginPass ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-xs font-medium text-red-500 space-y-1.5">
              <p>{errorMsg}</p>
              {suggestSwitchTo === "register" && (
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setErrorMsg("");
                    setSuggestSwitchTo(null);
                  }}
                  className="font-bold underline cursor-pointer text-foreground"
                >
                  Create a new account now →
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            <FiUnlock className="h-4 w-4" />
            <span>{saving ? "Verifying JWT..." : "Sign In & Unlock All Access"}</span>
          </button>

          <p className="text-center text-xs text-muted">
            New here?{" "}
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setErrorMsg("");
              }}
              className="font-bold text-violet-500 hover:underline cursor-pointer"
            >
              Register once (Free) →
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegisterSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Email ID *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                WhatsApp / Mobile *
              </label>
              <input
                type="tel"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Create Password *
              </label>
              <div className="relative">
                <input
                  type={showRegPass ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full rounded-xl border border-border bg-surface-muted pl-3 pr-10 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowRegPass((v) => !v)}
                  aria-label={showRegPass ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-foreground cursor-pointer p-1"
                >
                  {showRegPass ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Experience Level *
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground focus:border-violet-500 focus:outline-none"
              >
                {EXPERIENCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Target Learning Track *
              </label>
              <select
                value={targetTrack}
                onChange={(e) => setTargetTrack(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground focus:border-violet-500 focus:outline-none"
              >
                {TARGET_TRACK_OPTIONS.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-muted/70 p-2.5 text-xs text-muted cursor-pointer">
            <input
              type="checkbox"
              checked={marketingOptIn}
              onChange={(e) => setMarketingOptIn(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-border accent-violet-600"
            />
            <span>
              Send me free interview cheat-sheets, cohort updates & placement resources from{" "}
              <strong className="text-foreground">MohitDecodes</strong>.
            </span>
          </label>

          {errorMsg && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-xs font-medium text-red-500 space-y-1.5">
              <p>{errorMsg}</p>
              {suggestSwitchTo === "login" && (
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setErrorMsg("");
                    setSuggestSwitchTo(null);
                  }}
                  className="font-bold underline cursor-pointer text-foreground"
                >
                  Switch to Sign In with this Email →
                </button>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            <FiCheckCircle className="h-4 w-4" />
            <span>{saving ? "Creating JWT Account..." : "Register & Unlock All Access Free"}</span>
          </button>
        </form>
      )}

      <div className="mt-4 pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1">
          <FiShield className="h-3.5 w-3.5 text-emerald-500" />
          JWT Protected · No Duplicate Accounts
        </span>

        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
          >
            <span>Explore Free First</span>
            <FiArrowRight className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  );
}
