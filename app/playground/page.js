import PlaygroundPage from "@/components/PlaygroundPage";

export const metadata = {
  title: "Multi-Language Coding Playground — 17 Languages & Frameworks",
  description:
    "Write & run React 19, TypeScript, JavaScript, Python 3, SQL, Vue 3, Tailwind CSS, HTML/CSS, Lua, C, C++, Java, Go, Rust & PHP right inside your browser.",
  alternates: {
    canonical: "/playground",
  },
};

export default function PlaygroundRoute() {
  return <PlaygroundPage />;
}
