"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import Navbar from "@/components/Navbar";
import AuthCardContent from "@/components/AuthCardContent";
import {
  DEFAULT_PRACTICE_STATE,
  loadPracticeState,
  syncCloudProgressIfLoggedIn,
} from "@/lib/practiceStore";

export default function LoginPage() {
  const router = useRouter();
  const [practiceState, setPracticeState] = useState(DEFAULT_PRACTICE_STATE);

  useEffect(() => {
    let active = true;
    async function init() {
      const hasAuthCallback =
        typeof window !== "undefined" &&
        (window.location.hash.includes("md_google_id_token") ||
          window.location.hash.includes("access_token") ||
          window.location.search.includes("code="));
      const local = loadPracticeState();
      if (!active) return;
      setPracticeState(local);
      const synced = await syncCloudProgressIfLoggedIn(local);
      if (!active) return;
      setPracticeState(synced);
      if (hasAuthCallback && synced?.leadProfile) {
        router.replace("/");
      }
    }
    init();
    return () => {
      active = false;
    };
  }, [router]);

  function handleAuthComplete(nextState) {
    setPracticeState(nextState);
    if (nextState?.leadProfile) {
      router.push("/");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar
        solvedCount={(practiceState.solvedIds || []).length}
        leadProfile={practiceState.leadProfile}
      />

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md space-y-5">
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7 shadow-xl">
            <AuthCardContent
              practiceState={practiceState}
              onAuthComplete={handleAuthComplete}
              solvedCount={(practiceState.solvedIds || []).length}
              isModal={false}
            />
          </div>

          {!practiceState?.leadProfile && (
            <p className="text-center text-xs sm:text-sm text-muted">
              Continue without signing in?{" "}
              <Link
                href="/"
                className="inline-flex items-center gap-1 font-bold text-emerald-500 hover:underline"
              >
                <span>Explore</span>
                <FiArrowRight className="h-3.5 w-3.5" />
              </Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
