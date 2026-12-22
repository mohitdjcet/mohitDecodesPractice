import ResumeBuilderPage from "@/components/ResumeBuilderPage";

export const metadata = {
  title: "Free ATS Resume Builder — 8 NovoResume Templates & 52 Samples",
  description:
    "Create 100% ATS-friendly software engineering resumes in minutes with 8 NovoResume-style templates, 52 recruiter-tested samples, live ATS score checker, and instant A4 PDF export.",
  alternates: {
    canonical: "/resume-builder",
  },
};

export default function ResumeBuilderRoute() {
  return <ResumeBuilderPage />;
}
