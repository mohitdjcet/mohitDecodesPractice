import ResumeBuilderPage from "@/components/ResumeBuilderPage";

export const metadata = {
  title: "Free ATS Resume Builder — 8 NovoResume Templates & 52 Samples",
  description:
    "Create 100% ATS-friendly software engineering resumes in minutes with 8 NovoResume-style templates, 52 recruiter-tested samples, live ATS score checker, and instant A4 PDF export.",
  alternates: {
    canonical: "/resume-builder",
  },
  openGraph: {
    title: "Free ATS Resume Builder — 8 Templates & 52 Samples | Mohit Decodes",
    description:
      "Build 100% ATS-friendly developer resumes with JD Keyword Matcher and instant A4 PDF export.",
    url: "https://practice.mohitdecodes.in/resume-builder",
    images: [{ url: "/images/og-practice-lab.jpg", width: 1200, height: 630, alt: "Mohit Decodes ATS Resume Builder" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-practice-lab.jpg"],
  },
};

export default function ResumeBuilderRoute() {
  return <ResumeBuilderPage />;
}
