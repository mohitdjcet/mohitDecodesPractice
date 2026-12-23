import ProjectIdeasPage from "@/components/ProjectIdeasPage";

export const metadata = {
  title: "108 AI & Core Engineering Project Ideas (20 Free)",
  description:
    "Explore 108 unique software engineering project ideas — AI-native RAG/MCP agents plus zero-AI distributed systems, FinTech, WebRTC, and full-stack builds. First 20 free without login.",
  alternates: {
    canonical: "/project-ideas",
  },
  openGraph: {
    title: "108 AI & Core Engineering Project Ideas (20 Free) | Mohit Decodes",
    description:
      "Build standout AI DevTools, RAG pipelines, distributed systems, FinTech ledgers, and real-time web apps with architecture diagrams and starter prompts.",
    url: "https://practice.mohitdecodes.in/project-ideas",
    images: [{ url: "/images/og-practice-lab.jpg", width: 1200, height: 630, alt: "Mohit Decodes 108 Project Ideas" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-practice-lab.jpg"],
  },
};

export default function ProjectIdeasRoute() {
  return <ProjectIdeasPage />;
}
