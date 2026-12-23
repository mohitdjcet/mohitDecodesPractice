import PlaygroundPage from "@/components/PlaygroundPage";

export const metadata = {
  title: "Multi-Language Coding Playground — 17 Languages & Frameworks",
  description:
    "Write & run React 19, TypeScript, JavaScript, Python 3, SQL, Vue 3, Tailwind CSS, HTML/CSS, Lua, C, C++, Java, Go, Rust & PHP right inside your browser.",
  alternates: {
    canonical: "/playground",
  },
  openGraph: {
    title: "Multi-Language Coding Playground — 17 Languages & Frameworks",
    description:
      "Run React 19, TypeScript, Python 3, SQL, C++, Java, Go & Rust in your browser with STDIN and instant preview.",
    url: "https://practice.mohitdecodes.in/playground",
    images: [{ url: "/images/og-practice-lab.jpg", width: 1200, height: 630, alt: "Mohit Decodes Playground" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-practice-lab.jpg"],
  },
};

export default function PlaygroundRoute() {
  return <PlaygroundPage />;
}
