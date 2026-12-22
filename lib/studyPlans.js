export const STUDY_PLANS = [
  {
    id: "js-polyfills-50",
    title: "Frontend JS & Polyfills 50",
    subtitle: "Closures, Debounce, Promises, LRU, EventEmitter & core utilities",
    track: "js",
    limit: 50,
    badge: "Must-Do JS",
  },
  {
    id: "react-machine-30",
    title: "React Machine Coding 30",
    subtitle: "Interactive UI challenges graded live with real DOM assertions",
    track: "react",
    limit: 30,
    badge: "UI Rounds",
  },
  {
    id: "dsa-top-75",
    title: "Product-Company DSA 75",
    subtitle: "Blind-style Arrays, Two Pointers, Sliding Window, Graphs & DP",
    track: "dsa",
    limit: 75,
    badge: "FAANG + India",
  },
  {
    id: "ui-css-25",
    title: "HTML5 & Modern CSS 25",
    subtitle: "Flexbox, Grid, cards, responsive components & layout tests",
    track: "html-css",
    limit: 25,
    badge: "UI Craft",
  },
  {
    id: "output-marathon-40",
    title: "Output & Architecture 40",
    subtitle: "Event loop, React batching, Next.js App Router, Security & System Design",
    track: "mcq",
    limit: 40,
    badge: "Rapid Fire",
  },
  {
    id: "python-interview-50",
    title: "Python Interview Top 50",
    subtitle: "Dicts, Sliding Window, Heaps, OrderedDict LRU, Graphs & DP in Python 3",
    track: "python",
    limit: 50,
    badge: "Pyodide Live",
  },
  {
    id: "java-collections-50",
    title: "Java Collections & DSA 50",
    subtitle: "HashMap, ArrayDeque, PriorityQueue, Binary Search & DP in Java 22",
    track: "java",
    limit: 50,
    badge: "Java 22",
  },
];

export function buildTrackRankMap(problems) {
  const rankBySlug = {};
  const counters = {};
  const sorted = [...(problems || [])].sort((a, b) => a.id - b.id);
  for (const p of sorted) {
    counters[p.track] = (counters[p.track] || 0) + 1;
    rankBySlug[p.slug] = counters[p.track];
  }
  return rankBySlug;
}

export function matchesStudyPlan(problem, planId, trackRankMap) {
  if (!planId || planId === "all") return true;
  const plan = STUDY_PLANS.find((sp) => sp.id === planId);
  if (!plan) return true;
  if (problem.track !== plan.track) return false;
  return (trackRankMap?.[problem.slug] || 9999) <= plan.limit;
}

export function getStudyPlanStats(plan, problems, solvedSet, trackRankMap) {
  const matching = (problems || []).filter((p) =>
    matchesStudyPlan(p, plan.id, trackRankMap)
  );
  const solved = matching.filter((p) => solvedSet.has(p.id)).length;
  return {
    total: matching.length,
    solved,
    pct: matching.length > 0 ? Math.round((solved / matching.length) * 100) : 0,
  };
}

export function getDailyChallengeProblem(problems, date = new Date()) {
  if (!Array.isArray(problems) || problems.length === 0) return null;
  const freePool = problems.filter((p) => p.freeStarter);
  const pool = freePool.length > 0 ? freePool : problems;
  const dayKey = date.toISOString().slice(0, 10);
  let hash = 0;
  for (let i = 0; i < dayKey.length; i++) {
    hash = (hash * 31 + dayKey.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length];
}

export function getSimilarProblems(current, allProblems, limit = 4) {
  if (!current || !Array.isArray(allProblems)) return [];
  const curTags = new Set(current.tags || []);
  return allProblems
    .filter((p) => p.slug !== current.slug)
    .map((p) => {
      let score = 0;
      if (p.track === current.track) score += 4;
      if (p.difficulty === current.difficulty) score += 1;
      for (const t of p.tags || []) {
        if (curTags.has(t)) score += 2;
      }
      return { problem: p, score };
    })
    .sort((a, b) => b.score - a.score || a.problem.id - b.problem.id)
    .slice(0, limit)
    .map((item) => item.problem);
}

export function getContextualCoursePromo(problem) {
  const track = problem?.track;
  if (track === "react" || track === "html-css") {
    return {
      eyebrow: "Level Up Machine Coding",
      title: "Master React, Next.js & Production UI in 72 Live Sessions",
      ctaLabel: "Explore Cohort (₹199/mo)",
      href: "https://mohitdecodes.in/premium-course",
      secondaryLabel: "Grab ₹59 React E-Book",
      secondaryHref: "https://mohitdecodes.in/ebooks",
    };
  }
  if (track === "python") {
    return {
      eyebrow: "New 2027 Python Handbook",
      title: "Master 7 Modules, 38 Chapters & 6 Projects in the Python 2027 End-to-End Handbook",
      ctaLabel: "Get Python 2027 PDF (₹59)",
      href: "https://mohitdecodes.in/ebooks/python-2027-end-to-end-handbook-by-mohitdecodes",
      secondaryLabel: "Join Live Cohort (₹199/mo)",
      secondaryHref: "https://mohitdecodes.in/premium-course",
    };
  }
  if (track === "dsa" || track === "java") {
    return {
      eyebrow: "Crack Product-Company Interviews",
      title: "Pair Python, Java & DSA With Full-Stack MERN, GenAI & System Design Projects",
      ctaLabel: "Join Live Cohort (₹199/mo)",
      href: "https://mohitdecodes.in/premium-course",
      secondaryLabel: "Browse ₹59 E-Books",
      secondaryHref: "https://mohitdecodes.in/ebooks",
    };
  }
  return {
    eyebrow: "Go Beyond Interview Snippets",
    title: "Build Real Production Apps With Mohit Kumar (13+ Yrs · Eng. Manager)",
    ctaLabel: "View 72-Day Cohort (₹199/mo)",
    href: "https://mohitdecodes.in/premium-course",
    secondaryLabel: "Top Interview Guides (₹59)",
    secondaryHref: "https://mohitdecodes.in/ebooks",
  };
}
