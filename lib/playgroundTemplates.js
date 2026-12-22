export const PLAYGROUND_TEMPLATES = [
  {
    id: "react",
    name: "React 19 (JSX)",
    category: "Frontend UI",
    runtime: "preview",
    badge: "In-Browser Offline",
    entryFile: "App.jsx",
    description: "React 19 Hooks + CSS sandbox compiled in-browser via Sucrase.",
    files: {
      "App.jsx": `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(1);
  const [items, setItems] = useState(["Hooks", "Router", "Server Actions"]);
  const [text, setText] = useState("");

  function addItem(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setItems([...items, text.trim()]);
    setText("");
  }

  return (
    <div className="card">
      <span className="pill">REACT 19 PLAYGROUND</span>
      <h1>Interactive Workspace</h1>
      <div className="row">
        <button onClick={() => setCount((c) => c + 1)}>
          Clicks: {count}
        </button>
      </div>
      <form onSubmit={addItem} className="row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add React topic..."
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}`,
      "styles.css": `.card {
  max-width: 420px;
  margin: 16px auto;
  padding: 22px;
  border-radius: 16px;
  background: #141422;
  border: 1px solid #2e2e48;
  color: #f8fafc;
  font-family: system-ui, sans-serif;
}
.pill {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  background: #7c3aed;
}
.row {
  display: flex;
  gap: 8px;
  margin: 12px 0;
}
input {
  flex: 1;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #09090f;
  color: #fff;
}
button {
  background: #7c3aed;
  color: #fff;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}`,
    },
  },
  {
    id: "react-ts",
    name: "React + TypeScript (TSX)",
    category: "Frontend UI",
    runtime: "preview",
    badge: "In-Browser Offline",
    entryFile: "App.tsx",
    description: "Typed React 19 components compiled live with TypeScript syntax.",
    files: {
      "App.tsx": `import { useState } from "react";

interface CourseCardProps {
  title: string;
  priceInr: number;
}

function CourseCard({ title, priceInr }: CourseCardProps) {
  const [enrolled, setEnrolled] = useState<boolean>(false);
  return (
    <div className="box">
      <h2>{title}</h2>
      <p>Fee: ₹{priceInr}/month</p>
      <button onClick={() => setEnrolled((e) => !e)}>
        {enrolled ? "Seat Reserved ✓" : "Join Live Cohort"}
      </button>
    </div>
  );
}

export default function App() {
  return <CourseCard title="MERN + Next.js + GenAI Cohort" priceInr={199} />;
}`,
      "styles.css": `.box {
  max-width: 400px;
  margin: 20px auto;
  padding: 22px;
  border-radius: 16px;
  background: #131320;
  border: 1px solid #4f46e5;
  color: #f8fafc;
  font-family: system-ui, sans-serif;
}
button {
  background: linear-gradient(90deg, #7c3aed, #4f46e5);
  color: #fff;
  border: none;
  padding: 10px 16px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}`,
    },
  },
  {
    id: "web",
    name: "HTML5 + CSS3 + JS",
    category: "Frontend UI",
    runtime: "preview",
    badge: "In-Browser Offline",
    entryFile: "index.html",
    description: "Multi-file vanilla Web Studio with live browser preview & console.",
    files: {
      "index.html": `<div class="hero">
  <span class="tag">WEB PLAYGROUND</span>
  <h1>Build Clean Responsive UI</h1>
  <p id="status">Click the button below to run script.js!</p>
  <button id="actionBtn">Trigger Click</button>
</div>`,
      "styles.css": `.hero {
  max-width: 420px;
  margin: 20px auto;
  padding: 24px;
  border-radius: 18px;
  background: #141422;
  border: 1px solid #2b2b44;
  color: #f8fafc;
  font-family: system-ui, sans-serif;
}
.tag {
  background: #10b981;
  color: #052e16;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
}
button {
  margin-top: 12px;
  padding: 10px 16px;
  border: none;
  border-radius: 10px;
  background: #7c3aed;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}`,
      "script.js": `let clicks = 0;
const btn = document.getElementById("actionBtn");
const status = document.getElementById("status");

btn.addEventListener("click", () => {
  clicks++;
  status.textContent = \`Clicked \${clicks} time(s) at \${new Date().toLocaleTimeString()}\`;
  console.log("Button clicked:", clicks);
});`,
    },
  },
  {
    id: "tailwind",
    name: "Tailwind CSS UI",
    category: "Frontend UI",
    runtime: "preview",
    badge: "Tailwind CDN",
    entryFile: "index.html",
    description: "Rapidly prototype Tailwind utility layouts with live mobile/desktop toggle.",
    files: {
      "index.html": `<div class="min-h-[320px] flex items-center justify-center p-6 bg-slate-950 text-white">
  <div class="max-w-sm w-full rounded-2xl border border-violet-500/40 bg-slate-900 p-6 shadow-xl space-y-4">
    <span class="inline-block rounded-full bg-violet-500/20 px-3 py-1 text-xs font-bold text-violet-300">
      TAILWIND SANDBOX
    </span>
    <h1 class="text-xl font-bold">Fast UI Prototyping</h1>
    <p class="text-sm text-slate-300">
      Toggle between Desktop and Mobile (375px) width at the top of the preview pane!
    </p>
    <button
      id="twBtn"
      class="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-sm font-bold hover:opacity-95"
    >
      Say Hello
    </button>
  </div>
</div>`,
      "script.js": `document.getElementById("twBtn").addEventListener("click", () => {
  console.log("Tailwind button clicked!");
});`,
    },
  },
  {
    id: "vue",
    name: "Vue 3",
    category: "Frontend UI",
    runtime: "preview",
    badge: "Vue 3 CDN",
    entryFile: "app.js",
    description: "Vue 3 Composition API (`ref`, `computed`) running live in preview.",
    files: {
      "index.html": `<div id="app"></div>`,
      "app.js": `const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const count = ref(2);
    const doubled = computed(() => count.value * 2);
    return { count, doubled };
  },
  template: \`
    <div class="vue-card">
      <span class="badge">VUE 3 COMPOSITION API</span>
      <h2>Count: {{ count }} (Double: {{ doubled }})</h2>
      <button @click="count++">Increment +1</button>
    </div>
  \`,
}).mount("#app");`,
      "styles.css": `.vue-card {
  max-width: 380px;
  margin: 20px auto;
  padding: 22px;
  border-radius: 16px;
  background: #141422;
  border: 1px solid #10b981;
  color: #f8fafc;
  font-family: system-ui, sans-serif;
}
.badge {
  background: #10b981;
  color: #052e16;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 999px;
}
button {
  margin-top: 10px;
  background: #10b981;
  color: #052e16;
  border: none;
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
}`,
    },
  },
  {
    id: "alpine",
    name: "Alpine.js",
    category: "Frontend UI",
    runtime: "preview",
    badge: "Alpine CDN",
    entryFile: "index.html",
    description: "Lightweight declarative HTML interactivity using Alpine.js.",
    files: {
      "index.html": `<div class="box" x-data="{ query: '', stack: ['JavaScript', 'React', 'Next.js', 'Node.js', 'SQL'] }">
  <h3>Alpine.js Filter</h3>
  <input x-model="query" placeholder="Type to filter..." />
  <ul>
    <template x-for="item in stack.filter(s => s.toLowerCase().includes(query.toLowerCase()))" :key="item">
      <li x-text="item"></li>
    </template>
  </ul>
</div>`,
      "styles.css": `.box { max-width: 360px; margin: 20px auto; padding: 20px; border-radius: 14px; background: #141422; border: 1px solid #38bdf8; color: #fff; font-family: system-ui, sans-serif; }
input { width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #334155; background: #09090f; color: #fff; margin: 10px 0; }`,
    },
  },
  {
    id: "javascript",
    name: "JavaScript (ES2024)",
    category: "JS & TypeScript",
    runtime: "worker",
    badge: "Instant Worker",
    entryFile: "main.js",
    description: "Isolated Web Worker runtime with async/await & console.log capture.",
    files: {
      "main.js": `// JavaScript ES2024 Playground (Web Worker)
const topics = ["Closures", "Promises", "React Hooks", "System Design"];

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

console.log("Topics:", topics.join(" -> "));

const grouped = topics.reduce((acc, t) => {
  const len = t.length;
  (acc[len] ||= []).push(t);
  return acc;
}, {});

console.log("Grouped by length:", grouped);
`,
    },
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "JS & TypeScript",
    runtime: "worker",
    badge: "In-Browser Sucrase",
    entryFile: "main.ts",
    description: "Transpiles TypeScript interfaces, generics, & enums cleanly in-browser.",
    files: {
      "main.ts": `// TypeScript Playground
interface Problem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

function summarize<T extends Problem>(items: T[]): Record<string, number> {
  return items.reduce((acc, item) => {
    acc[item.difficulty] = (acc[item.difficulty] ?? 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

const sample: Problem[] = [
  { id: 1, title: "Debounce", difficulty: "Medium" },
  { id: 2, title: "Two Sum", difficulty: "Easy" },
  { id: 3, title: "LRU Cache", difficulty: "Hard" },
];

console.log("Breakdown:", summarize(sample));
`,
    },
  },
  {
    id: "python",
    name: "Python 3.12",
    category: "Data & Scripting",
    runtime: "pyodide",
    badge: "Python WASM",
    entryFile: "main.py",
    description: "Real CPython 3.12 WebAssembly running right inside your browser.",
    files: {
      "main.py": `# Python 3.12 In-Browser WebAssembly (Pyodide)
from collections import Counter

def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        need = target - n
        if need in seen:
            return [seen[need], i]
        seen[n] = i
    return []

print("Two Sum indices:", two_sum([2, 7, 11, 15], 9))
print("Frequency:", dict(Counter("mohitdecodes")))
`,
    },
  },
  {
    id: "sql",
    name: "SQL (SQLite 3)",
    category: "Data & Scripting",
    runtime: "sql",
    badge: "SQLite WASM",
    entryFile: "query.sql",
    description: "Execute real CREATE, INSERT, JOIN & GROUP BY SQL queries in-browser.",
    files: {
      "query.sql": `-- SQLite 3 In-Browser Playground
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  track TEXT NOT NULL,
  solved INTEGER NOT NULL
);

INSERT INTO students (name, track, solved) VALUES
  ('Aarav Sharma', 'MERN + Next.js', 42),
  ('Priya Verma', 'React UI', 28),
  ('Rohan Gupta', 'DSA + JS', 65),
  ('Sneha Patel', 'MERN + Next.js', 51);

SELECT track, COUNT(*) AS learners, SUM(solved) AS total_solved, ROUND(AVG(solved), 1) AS avg_solved
FROM students
GROUP BY track
ORDER BY total_solved DESC;
`,
    },
  },
  {
    id: "lua",
    name: "Lua 5.3",
    category: "Data & Scripting",
    runtime: "lua",
    badge: "Lua In-Browser",
    entryFile: "main.lua",
    description: "Lua scripting runtime running cleanly in browser via Fengari.",
    files: {
      "main.lua": `-- Lua 5.3 Browser Playground
local function fib(n)
  local a, b = 0, 1
  for i = 1, n do
    a, b = b, a + b
  end
  return a
end

for k = 1, 8 do
  print("fib(" .. k .. ") = " .. fib(k))
end
`,
    },
  },
  {
    id: "cpp",
    name: "C++ 20 (GCC)",
    category: "Compiled Backend",
    runtime: "wandbox",
    compiler: "gcc-13.2.0",
    badge: "Cloud GCC",
    entryFile: "main.cpp",
    description: "Compile & run C++20 code with optional standard input (stdin).",
    files: {
      "main.cpp": `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

int main() {
    vector<int> nums = {2, 7, 11, 15};
    int sum = accumulate(nums.begin(), nums.end(), 0);
    cout << "MohitDecodes C++ Sum: " << sum << endl;
    return 0;
}
`,
    },
  },
  {
    id: "c",
    name: "C (GCC 13)",
    category: "Compiled Backend",
    runtime: "wandbox",
    compiler: "gcc-13.2.0-c",
    badge: "Cloud GCC",
    entryFile: "main.c",
    description: "Standard ANSI/C17 compiler playground.",
    files: {
      "main.c": `#include <stdio.h>

int main(void) {
    int a = 19, b = 9;
    printf("Hello from C Playground! Sum = %d\\n", a + b);
    return 0;
}
`,
    },
  },
  {
    id: "java",
    name: "Java 22",
    category: "Compiled Backend",
    runtime: "wandbox",
    compiler: "openjdk-jdk-22+36",
    badge: "Cloud JDK 22",
    entryFile: "Main.java",
    description: "Compile and run modern Java 22 classes with stdout.",
    files: {
      "Main.java": `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> stack = List.of("Java", "Spring Boot", "DSA", "React");
        System.out.println("Stack: " + String.join(" | ", stack));
    }
}
`,
    },
  },
  {
    id: "go",
    name: "Go 1.27",
    category: "Compiled Backend",
    runtime: "wandbox",
    compiler: "go-1.27.4",
    badge: "Cloud Go",
    entryFile: "main.go",
    description: "Run Go slices, maps, and goroutines cleanly.",
    files: {
      "main.go": `package main

import "fmt"

func main() {
    nums := []int{10, 20, 30}
    total := 0
    for _, v := range nums {
        total += v
    }
    fmt.Printf("Go Sum: %d\\n", total)
}
`,
    },
  },
  {
    id: "rust",
    name: "Rust 1.100",
    category: "Compiled Backend",
    runtime: "wandbox",
    compiler: "rust-1.100.0",
    badge: "Cloud Rust",
    entryFile: "main.rs",
    description: "Safe systems programming playground with Cargo-free single file.",
    files: {
      "main.rs": `fn main() {
    let nums = [1, 2, 3, 4, 5];
    let sum: i32 = nums.iter().sum();
    println!("Rust vector sum = {}", sum);
}
`,
    },
  },
  {
    id: "php",
    name: "PHP 8.3",
    category: "Compiled Backend",
    runtime: "wandbox",
    compiler: "php-8.3.12",
    badge: "Cloud PHP",
    entryFile: "main.php",
    description: "Run modern PHP 8.3 scripts and associative arrays.",
    files: {
      "main.php": `<?php
$stack = ["PHP 8.3", "Laravel", "MySQL", "React"];
echo "Welcome to MohitDecodes PHP Lab: " . implode(", ", $stack) . "\\n";
`,
    },
  },
];

export function inferEditorLanguage(filename) {
  if (!filename) return "js";
  const lower = filename.toLowerCase();
  if (lower.endsWith(".tsx")) return "tsx";
  if (lower.endsWith(".jsx")) return "jsx";
  if (lower.endsWith(".ts")) return "ts";
  if (lower.endsWith(".html")) return "html";
  if (lower.endsWith(".css")) return "css";
  if (lower.endsWith(".py")) return "python";
  if (lower.endsWith(".sql")) return "sql";
  if (lower.endsWith(".cpp") || lower.endsWith(".cc")) return "cpp";
  if (lower.endsWith(".c")) return "c";
  if (lower.endsWith(".java")) return "java";
  if (lower.endsWith(".rs")) return "rust";
  if (lower.endsWith(".php")) return "php";
  if (lower.endsWith(".go")) return "go";
  return "js";
}
