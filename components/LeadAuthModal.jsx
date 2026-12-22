"use client";

import { FiX } from "react-icons/fi";
import AuthCardContent from "@/components/AuthCardContent";

export default function LeadAuthModal({
  isOpen,
  onClose,
  practiceState,
  onAuthComplete,
  solvedCount = 0,
  reason = "gate",
  initialMode = "login",
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-2xl my-auto">
        {reason !== "hard-lock" && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-full p-1.5 text-muted hover:bg-surface-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <FiX className="h-5 w-5" />
          </button>
        )}

        <AuthCardContent
          practiceState={practiceState}
          onAuthComplete={onAuthComplete}
          onClose={reason === "hard-lock" ? null : onClose}
          solvedCount={solvedCount}
          reason={reason}
          initialMode={initialMode}
          isModal
        />
      </div>
    </div>
  );
}
