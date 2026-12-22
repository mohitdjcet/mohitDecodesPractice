"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLock,
  FiLogOut,
  FiMail,
  FiRefreshCw,
  FiShield,
  FiUnlock,
  FiUserPlus,
} from "react-icons/fi";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";
import {
  EXPERIENCE_OPTIONS,
  TARGET_TRACK_OPTIONS,
} from "@/lib/authJwt";
import {
  consumeOAuthError,
  consumePasswordRecoveryFlag,
  FREE_SOLVED_LIMIT,
  loginAccountWithPassword,
  registerAccountWithPassword,
  resendSignupVerification,
  sendPasswordResetEmail,
  signOutAccount,
  syncCloudProgressIfLoggedIn,
  updateAccountPassword,
  updateWhatsAppForLead,
  verifyEmailOtpCode,
} from "@/lib/practiceStore";

function GoogleLogoIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.09.73-2.48 1.16-4.22 1.16-3.24 0-5.99-2.19-6.97-5.14H1.03v3.14C3.04 21.14 7.19 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.03 14.01a7.17 7.17 0 0 1 0-4.02V6.85H1.03a11.98 11.98 0 0 0 0 10.3l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.19 0 3.04 2.86 1.03 6.85l4 3.14c.98-2.95 3.73-5.24 6.97-5.24Z"
      />
    </svg>
  );
}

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
  const [mode, setMode] = useState(initialMode); // "login" | "register" | "verify"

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

  // Email verification & password reset fields
  const [verifyEmail, setVerifyEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [quickWhatsapp, setQuickWhatsapp] = useState("");
  const [infoMsg, setInfoMsg] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [suggestSwitchTo, setSuggestSwitchTo] = useState(null);

  const supabaseEnabled = isSupabaseConfigured;

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      const oauthErr = consumeOAuthError();
      if (oauthErr) setErrorMsg(oauthErr);
      if (consumePasswordRecoveryFlag()) {
        setMode("update-password");
        setInfoMsg("Email verified for reset. Enter your new password below.");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleGoogleLogin() {
    const sb = getSupabaseClient();
    if (!sb) {
      setErrorMsg("Google login is not configured in this environment.");
      return;
    }
    setErrorMsg("");
    setInfoMsg("");
    setGoogleLoading(true);
    try {
      const returnTo =
        typeof window !== "undefined" ? `${window.location.origin}/login` : undefined;
      const customBase =
        typeof window !== "undefined" &&
        (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
          ? "http://localhost:3000"
          : "https://mohitdecodes.in";

      try {
        const res = await fetch(`${customBase}/api/auth/google?mode=status`, {
          cache: "no-store",
        });
        const statusJson = res.ok ? await res.json().catch(() => null) : null;
        if (statusJson?.configured) {
          const authUrl = `${customBase}/api/auth/google?returnTo=${encodeURIComponent(returnTo)}`;
          window.location.href = authUrl;
          return;
        }
      } catch {
        // fallback cleanly to Supabase OAuth if custom endpoint unreachable
      }

      const { error } = await sb.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: returnTo,
        },
      });
      if (error) {
        setErrorMsg(error.message);
        setGoogleLoading(false);
      }
    } catch (err) {
      setErrorMsg(err?.message || "Could not start Google sign-in.");
      setGoogleLoading(false);
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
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
      } else if (err?.code === "EMAIL_NOT_CONFIRMED") {
        setSuggestSwitchTo("verify");
        setVerifyEmail(cleanEmail);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleRegisterSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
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
      const result = await registerAccountWithPassword({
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

      if (result?.verificationRequired) {
        setVerifyEmail(result.email || cleanEmail);
        setLoginEmail(result.email || cleanEmail);
        setLoginPassword(password);
        setMode("verify");
        setInfoMsg(
          `Verification email sent to ${result.email || cleanEmail}. Click the link in your inbox (or enter the OTP code below) to unlock your account.`
        );
        return;
      }

      onAuthComplete(result?.state || result);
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

  async function handleVerifyOtpSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setSaving(true);
    try {
      const nextState = await verifyEmailOtpCode({
        email: verifyEmail || loginEmail || email,
        token: otpCode,
        state: practiceState,
      });
      onAuthComplete(nextState);
    } catch (err) {
      setErrorMsg(err?.message || "Invalid or expired verification code.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCheckVerifiedLink() {
    setErrorMsg("");
    setInfoMsg("");
    setSaving(true);
    try {
      const synced = await syncCloudProgressIfLoggedIn(practiceState);
      if (synced?.leadProfile) {
        onAuthComplete(synced);
        return;
      }
      const targetEmail = (verifyEmail || loginEmail || email).trim().toLowerCase();
      const targetPass = loginPassword || password;
      if (targetEmail && targetPass.length >= 6) {
        const loggedIn = await loginAccountWithPassword({
          email: targetEmail,
          password: targetPass,
          state: practiceState,
        });
        onAuthComplete(loggedIn);
        return;
      }
      setErrorMsg(
        "Email is still awaiting confirmation. Please click the verification link inside your inbox first, then tap this button again."
      );
    } catch (err) {
      setErrorMsg(
        err?.message || "Please verify your email from the inbox link before continuing."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleResendEmail() {
    const targetEmail = (verifyEmail || loginEmail || email).trim().toLowerCase();
    setErrorMsg("");
    setInfoMsg("");
    setSaving(true);
    try {
      await resendSignupVerification(targetEmail);
      setInfoMsg(`Fresh verification email sent to ${targetEmail}. Check Inbox / Spam.`);
    } catch (err) {
      setErrorMsg(err?.message || "Could not resend verification email.");
    } finally {
      setSaving(false);
    }
  }

  async function handleForgotSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setSaving(true);
    try {
      const targetEmail = (resetEmail || loginEmail || email).trim().toLowerCase();
      await sendPasswordResetEmail(targetEmail);
      setInfoMsg(
        `Password reset link sent to ${targetEmail}. Open the email link to set a new password.`
      );
    } catch (err) {
      setErrorMsg(err?.message || "Could not send password reset email.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdatePasswordSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setSaving(true);
    try {
      const nextState = await updateAccountPassword({
        newPassword,
        state: practiceState,
      });
      onAuthComplete(nextState);
    } catch (err) {
      setErrorMsg(err?.message || "Could not update password.");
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

  async function handleQuickWhatsappSave(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");
    setSaving(true);
    try {
      const nextState = await updateWhatsAppForLead({
        whatsapp: quickWhatsapp,
        state: practiceState,
      });
      setQuickWhatsapp("");
      setInfoMsg("WhatsApp saved cleanly!");
      onAuthComplete(nextState);
    } catch (err) {
      setErrorMsg(err?.message || "Could not save WhatsApp number.");
    } finally {
      setSaving(false);
    }
  }

  if (existingProfile && mode !== "update-password") {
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

        {!existingProfile.whatsapp && (
          <form
            onSubmit={handleQuickWhatsappSave}
            className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-3.5 space-y-2.5"
          >
            <p className="text-xs font-semibold text-foreground">
              Add WhatsApp for Free Interview PDFs & Cohort Alerts
            </p>
            <div className="flex gap-2">
              <input
                type="tel"
                required
                value={quickWhatsapp}
                onChange={(e) => setQuickWhatsapp(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={saving}
                className="shrink-0 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-500 disabled:opacity-50 cursor-pointer"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
            {errorMsg && <p className="text-[11px] font-medium text-red-500">{errorMsg}</p>}
          </form>
        )}

        {infoMsg && (
          <p className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 text-xs font-medium text-emerald-500">
            {infoMsg}
          </p>
        )}

        {!isModal && (
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 px-4 text-xs sm:text-sm font-bold text-white shadow-md hover:opacity-95 transition-opacity"
          >
            <span>Go to Practice Lab Dashboard</span>
            <FiArrowRight className="h-4 w-4" />
          </Link>
        )}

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
    mode === "verify"
      ? "Confirm your Email ID to activate free lifetime access across all labs."
      : mode === "forgot"
        ? "Enter your registered Email ID to receive a secure password reset link."
        : mode === "update-password"
          ? "Create a strong new password for your MohitDecodes Lab account."
          : mode === "login"
            ? "Pick up where you left off, or start something new."
            : "Register once with Email Verification to unlock 10,200+ Problems, 108 Projects & 52 ATS Resumes.";

  return (
    <div>
      <div className="mb-5 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-1 text-[11px] font-semibold text-violet-600 dark:text-violet-300">
          <FiLock className="h-3 w-3" />
          <span>{badgeText}</span>
        </span>

        <h2
          id="lead-modal-title"
          className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground"
        >
          {mode === "verify"
            ? "Verify your email address"
            : mode === "forgot"
              ? "Reset your password"
              : mode === "update-password"
                ? "Set new password"
                : mode === "login"
                  ? "Sign in to your account"
                  : "Create your free account"}
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">{subtitleText}</p>
      </div>

      {/* Prominent NamasteDev-style Google OAuth pill & quick circle actions */}
      {mode !== "verify" && mode !== "forgot" && mode !== "update-password" && (
        <div className="mb-5">
          {supabaseEnabled && (
            <>
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={googleLoading}
                className="flex w-full items-center justify-center gap-3 rounded-full border border-border bg-surface-muted/80 py-2.5 px-5 text-sm font-semibold text-foreground shadow-sm hover:bg-surface-hover hover:border-violet-500/40 disabled:opacity-60 transition-all cursor-pointer"
              >
                <GoogleLogoIcon className="h-4 w-4 shrink-0" />
                <span>{googleLoading ? "Connecting Google..." : "Sign in with Google"}</span>
              </button>

              <div className="relative my-4 flex items-center justify-center">
                <span className="h-px w-full bg-border" />
                <span className="bg-surface px-3 text-[11px] font-medium text-muted shrink-0">
                  or continue with
                </span>
                <span className="h-px w-full bg-border" />
              </div>
            </>
          )}

          {/* Circular quick selector pills (only working real auth methods) */}
          <div className="flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrorMsg("");
                setInfoMsg("");
                setSuggestSwitchTo(null);
              }}
              className="group flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all ${
                  mode === "login"
                    ? "border-violet-500 bg-violet-500/15 text-violet-500 shadow-sm"
                    : "border-border bg-surface-muted text-foreground group-hover:border-violet-500/40 group-hover:bg-surface-hover"
                }`}
              >
                <FiMail className="h-4 w-4" />
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  mode === "login" ? "text-violet-500" : "text-muted group-hover:text-foreground"
                }`}
              >
                Email
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("register");
                setErrorMsg("");
                setInfoMsg("");
                setSuggestSwitchTo(null);
              }}
              className="group flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all ${
                  mode === "register"
                    ? "border-violet-500 bg-violet-500/15 text-violet-500 shadow-sm"
                    : "border-border bg-surface-muted text-foreground group-hover:border-violet-500/40 group-hover:bg-surface-hover"
                }`}
              >
                <FiUserPlus className="h-4 w-4" />
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  mode === "register" ? "text-violet-500" : "text-muted group-hover:text-foreground"
                }`}
              >
                Register
              </span>
            </button>

            {supabaseEnabled && (
              <button
                type="button"
                onClick={() => {
                  setMode("verify");
                  setVerifyEmail((v) => v || loginEmail || email);
                  setErrorMsg("");
                  setInfoMsg("");
                  setSuggestSwitchTo(null);
                }}
                className="group flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all ${
                    mode === "verify"
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-500 shadow-sm"
                      : "border-border bg-surface-muted text-foreground group-hover:border-emerald-500/40 group-hover:bg-surface-hover"
                  }`}
                >
                  <FiShield className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-semibold text-muted group-hover:text-foreground">
                  Verify Email
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {mode === "verify" ? (
        <div className="space-y-4">
          {infoMsg && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-300 leading-relaxed">
              {infoMsg}
            </div>
          )}

          <form onSubmit={handleVerifyOtpSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Registered Email ID *
              </label>
              <input
                type="email"
                required
                value={verifyEmail}
                onChange={(e) => setVerifyEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                Verification Code / OTP (if shown in email)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="Enter OTP from email (optional if link clicked)"
                className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-xs font-medium text-red-500">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckVerifiedLink}
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 py-2.5 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
            >
              <FiCheckCircle className="h-4 w-4" />
              <span>{saving ? "Checking..." : "I've Clicked the Email Link — Continue"}</span>
            </button>

            {otpCode.trim().length >= 4 && (
              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
              >
                <FiUnlock className="h-4 w-4" />
                <span>{saving ? "Verifying Code..." : "Verify with Email Code"}</span>
              </button>
            )}
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <button
              type="button"
              onClick={handleResendEmail}
              disabled={saving}
              className="inline-flex items-center gap-1.5 font-semibold text-violet-500 hover:underline cursor-pointer disabled:opacity-50"
            >
              <FiRefreshCw className="h-3.5 w-3.5" />
              <span>Resend Verification Email</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setErrorMsg("");
                setInfoMsg("");
              }}
              className="font-semibold text-muted hover:text-foreground cursor-pointer"
            >
              ← Back to Sign In
            </button>
          </div>
        </div>
      ) : mode === "forgot" ? (
        <form onSubmit={handleForgotSubmit} className="space-y-3.5">
          {infoMsg && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-300">
              {infoMsg}
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              Registered Email ID *
            </label>
            <input
              type="email"
              required
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
            />
          </div>
          {errorMsg && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-xs font-medium text-red-500">
              {errorMsg}
            </div>
          )}
          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            <FiMail className="h-4 w-4" />
            <span>{saving ? "Sending Link..." : "Send Password Reset Link"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErrorMsg("");
              setInfoMsg("");
            }}
            className="block w-full text-center text-xs font-semibold text-muted hover:text-foreground cursor-pointer"
          >
            ← Back to Sign In
          </button>
        </form>
      ) : mode === "update-password" ? (
        <form onSubmit={handleUpdatePasswordSubmit} className="space-y-3.5">
          {infoMsg && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-300">
              {infoMsg}
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">
              New Password *
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Min 6 characters"
              className="w-full rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-violet-500 focus:outline-none"
            />
          </div>
          {errorMsg && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-3 py-2 text-xs font-medium text-red-500">
              {errorMsg}
            </div>
          )}
          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
          >
            <FiCheckCircle className="h-4 w-4" />
            <span>{saving ? "Updating..." : "Save New Password & Sign In"}</span>
          </button>
        </form>
      ) : mode === "login" ? (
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
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-foreground">Password *</label>
              {supabaseEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(loginEmail);
                    setMode("forgot");
                    setErrorMsg("");
                    setInfoMsg("");
                  }}
                  className="text-[11px] font-semibold text-violet-500 hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              )}
            </div>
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
              {suggestSwitchTo === "verify" && (
                <button
                  type="button"
                  onClick={() => {
                    setMode("verify");
                    setVerifyEmail(loginEmail);
                    setErrorMsg("");
                    setSuggestSwitchTo(null);
                  }}
                  className="font-bold underline cursor-pointer text-foreground"
                >
                  Verify Email / Resend Confirmation Link →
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
            <span>
              {saving
                ? "Sending Verification Email..."
                : supabaseEnabled
                  ? "Register & Send Verification Email"
                  : "Register & Unlock All Access Free"}
            </span>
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
