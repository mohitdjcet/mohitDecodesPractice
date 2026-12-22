import { Suspense } from "react";
import WorkspacePage from "@/components/WorkspacePage";

export const metadata = {
  title: "Interactive Coding Workspace",
  description:
    "Solve JavaScript polyfills, DSA algorithms, React UI machine coding, HTML/CSS & Output questions directly in your browser with automated test cases.",
  alternates: {
    canonical: "/problem",
  },
};

export default function ProblemRoute() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background text-sm text-muted">
          Loading Practice Workspace...
        </div>
      }
    >
      <WorkspacePage />
    </Suspense>
  );
}
