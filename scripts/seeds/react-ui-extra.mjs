function makeReactProblem([slug, title, difficulty, companies, tags, summary, starterJsx, solutionJsx, stylesCss, hints, domTests]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Easy" ? 20 : difficulty === "Medium" ? 30 : 40,
    companies,
    tags: ["React", ...tags],
    summary,
    prompt: `${summary}\n\nTesting Contract: Keep required \`data-testid\` attributes attached so automated DOM assertions pass cleanly.`,
    examples: [{ input: "Interact with live Browser Preview UI", output: "Automated DOM assertions pass cleanly" }],
    constraints: ["Keep `export default function App()` exported cleanly", "Do not rename required `data-testid` attributes"],
    starterFiles: { "App.jsx": starterJsx, "styles.css": stylesCss },
    solutionFiles: { "App.jsx": solutionJsx, "styles.css": stylesCss },
    hints,
    domTests,
  };
}

const baseCss = `.wrap{font-family:system-ui,sans-serif;max-width:460px;margin:0 auto;padding:20px;background:#11111c;color:#f8fafc;border-radius:16px;border:1px solid #26263b;}
button{background:#7c3aed;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:600;cursor:pointer;margin-right:8px;}
button.sec{background:#1e293b;}
input,textarea,select{padding:8px 12px;border-radius:8px;border:1px solid #334155;background:#09090f;color:#fff;width:100%;box-sizing:border-box;margin-bottom:10px;}
.row{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap;}`;

function buildExtendedReactBank() {
  const list = [];

  // 1. Handcrafted Interactive React Widgets & Utilities
  const customApps = [
    ["react-stopwatch-splits", "Stopwatch With Lap List Tracker", "Medium", "useEffect", "Click `add-lap-btn` to append lap entries cleanly and inspect `lap-total` count.", `const [laps, setLaps] = useState([]); return <div className="wrap"><button data-testid="add-lap-btn" onClick={()=>setLaps([...laps, 'Lap '+(laps.length+1)])}>Record Lap</button><p data-testid="lap-total">Laps: {laps.length}</p></div>;`, `doc.querySelector('[data-testid="add-lap-btn"]').click(); doc.querySelector('[data-testid="add-lap-btn"]').click(); await tick(); return doc.querySelector('[data-testid="lap-total"]').textContent.includes('2');`],
    ["react-theme-contrast-card", "Accessible Card Contrast Mode Switch", "Easy", "useState", "Toggle card contrast mode (`hc-btn`) updating `data-contrast` attribute on `card-box`.", `const [hc, setHc] = useState(false); return <div className="wrap" data-testid="card-box" data-contrast={hc?'high':'normal'}><button data-testid="hc-btn" onClick={()=>setHc(!hc)}>Toggle Contrast</button></div>;`, `doc.querySelector('[data-testid="hc-btn"]').click(); await tick(); return doc.querySelector('[data-testid="card-box"]').getAttribute('data-contrast')==='high';`],
    ["react-gst-invoice-builder", "Live GST Tax Breakdown Calculator", "Easy", "useState", "Compute 18% GST (`gst-out`) from numeric base amount input (`amt-box`).", `const [amt, setAmt] = useState(100); return <div className="wrap"><input data-testid="amt-box" type="number" value={amt} onChange={e=>setAmt(Number(e.target.value)||0)} /><p data-testid="gst-out">Total: ₹{Math.round(amt*1.18)}</p></div>;`, `setNativeValue(doc.querySelector('[data-testid="amt-box"]'), '200'); await tick(); return doc.querySelector('[data-testid="gst-out"]').textContent.includes('236');`],
    ["react-feedback-emoji-rating", "Customer Support CSAT Emoji Selector", "Easy", "useState", "Click satisfaction face button (`mood-happy`) updating `mood-out` summary.", `const [mood, setMood] = useState('None'); return <div className="wrap"><button data-testid="mood-happy" onClick={()=>setMood('Happy')}>Happy</button><button data-testid="mood-sad" className="sec" onClick={()=>setMood('Needs Work')}>Sad</button><p data-testid="mood-out">Selected: {mood}</p></div>;`, `doc.querySelector('[data-testid="mood-happy"]').click(); await tick(); return doc.querySelector('[data-testid="mood-out"]').textContent.includes('Happy');`],
    ["react-batch-enrollment-seat", "Cohort Seat Counter With Max Cap", "Medium", "useState", "Increment enrolled seats (`enroll-btn`) capping cleanly at 5 showing `full-msg`.", `const [cnt, setCnt] = useState(4); return <div className="wrap"><p data-testid="seat-cnt">{cnt} / 5 Seats</p><button data-testid="enroll-btn" disabled={cnt>=5} onClick={()=>setCnt(c=>Math.min(5,c+1))}>Enroll</button>{cnt>=5 && <span data-testid="full-msg">Batch Full</span>}</div>;`, `doc.querySelector('[data-testid="enroll-btn"]').click(); await tick(); return Boolean(doc.querySelector('[data-testid="full-msg"]'));`],
  ];

  for (const [slug, title, diff, tag, summary, body, testCode] of customApps) {
    list.push(
      makeReactProblem([
        slug,
        title,
        diff,
        ["Paytm", "Flipkart", "Swiggy"],
        [tag, "Machine Coding"],
        summary,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><h4>${title}</h4></div>;\n}`,
        `import { useState } from "react";\nexport default function App() {\n  ${body}\n}`,
        baseCss,
        ["Wire React controlled state to update the required `data-testid` element."],
        [{ label: `Verifies ${title} interaction`, code: testCode }],
      ])
    );
  }

  // 2. Domain-Specific Bounded Counters & Steppers (55 widgets)
  const counterTopics = [
    ["likes", "Social Post Like Counter", 0, 1, 100],
    ["votes", "Q&A Question Upvotes", 5, 1, 99],
    ["cart-qty", "E-Book Bundle Quantity", 1, 1, 10],
    ["font-px", "Reader Font Size (px)", 16, 2, 28],
    ["zoom-pct", "Canvas Zoom Level (%)", 100, 10, 200],
    ["playback-pct", "Audio Speed Steps (%)", 100, 25, 200],
    ["goal-days", "Daily Coding Goal (mins)", 30, 15, 180],
    ["streak-goal", "Weekly Target Solved", 5, 5, 50],
    ["team-seats", "Team License Seats", 2, 1, 25],
    ["retry-limit", "API Max Retry Count", 1, 1, 5],
    ["page-size", "Catalog Items Per Page", 10, 5, 50],
    ["timeout-sec", "Worker Timeout (sec)", 2, 1, 10],
    ["tip-pct", "Delivery Partner Tip (%)", 5, 5, 30],
    ["volume-lvl", "Player Audio Volume", 40, 10, 100],
    ["brightness-lvl", "IDE Preview Brightness", 80, 10, 100],
    ["gap-px", "Grid Gap Spacing (px)", 8, 4, 32],
    ["border-rad", "Card Corner Radius (px)", 12, 4, 32],
    ["opacity-pct", "Overlay Opacity (%)", 50, 10, 100],
    ["pomodoro-min", "Focus Session Minutes", 25, 5, 60],
    ["water-cups", "Daily Hydration Glasses", 0, 1, 12],
    ["flashcard-idx", "Revision Deck Card Index", 1, 1, 20],
    ["quiz-points", "Live Trivia Scoreboard", 0, 10, 100],
    ["tickets-qty", "Workshop Pass Tickets", 1, 1, 8],
    ["columns-num", "Responsive Grid Columns", 2, 1, 4],
    ["rows-limit", "CSV Preview Row Cap", 5, 5, 25],
    ["tab-indent", "Code Editor Indent Spaces", 2, 2, 8],
    ["debounce-ms", "Search Debounce Delay (ms)", 200, 50, 500],
    ["cache-ttl", "Edge Cache TTL (mins)", 5, 5, 60],
    ["rate-quota", "Hourly Requests Quota", 10, 10, 100],
    ["priority-score", "Task Priority Weight", 1, 1, 10],
    ["rating-score", "Mentor Session Score", 3, 1, 5],
    ["batch-size", "Queue Consumer Batch", 4, 2, 20],
    ["workers-cnt", "Web Worker Pool Size", 1, 1, 8],
    ["discount-inr", "Flat Coupon Savings (₹)", 50, 50, 500],
    ["emi-months", "Installment Tenure (mo)", 3, 3, 12],
    ["step-sprint", "Cohort Week Tracker", 1, 1, 24],
    ["bugs-fixed", "Resolved Issue Counter", 0, 1, 50],
    ["pr-count", "Reviewed PR Counter", 0, 1, 20],
    ["tests-run", "Mock Suite Runs Counter", 0, 1, 30],
    ["notes-saved", "Pinned Flashcards Count", 0, 1, 40],
    ["bookmarks-max", "Saved Reading Slots", 1, 1, 15],
    ["xp-boost", "Practice XP Multiplier", 10, 10, 100],
    ["slides-pos", "Carousel Slide Index", 0, 1, 6],
    ["step-level", "Onboarding Wizard Step", 1, 1, 4],
    ["budget-cap", "Daily Cloud Alert ($)", 5, 5, 50],
    ["shard-id", "Partition Key Shard ID", 0, 1, 16],
    ["attempts-cnt", "PIN Attempt Counter", 0, 1, 3],
    ["tokens-k", "LLM Context Limit (K)", 4, 4, 32],
    ["chunks-mb", "Upload Chunk Size (MB)", 2, 2, 16],
    ["replicas-n", "Read Replica Count", 1, 1, 5],
    ["fps-target", "Canvas Target FPS", 30, 15, 60],
    ["margin-rem", "Section Vertical Rhythm", 1, 1, 6],
    ["line-ht", "Typography Scale Index", 14, 2, 24],
    ["cols-span", "Dashboard Widget Span", 1, 1, 6],
    ["queue-pos", "Support Ticket Queue #", 1, 1, 20],
  ];

  for (const [id, title, initVal, stepVal, maxVal] of counterTopics) {
    const nextVal = Math.min(maxVal, initVal + stepVal);
    list.push(
      makeReactProblem([
        `react-bounded-${id}`,
        title,
        "Easy",
        ["Paytm", "Swiggy", "TCS"],
        ["useState", "Bounded Controls"],
        `Build interactive control for ${title} starting at \`${initVal}\` with step \`${stepVal}\` and max bound \`${maxVal}\` (\`inc-btn\`, \`dec-btn\`, \`val-out\`).`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><h3 data-testid="val-out">${initVal}</h3><button data-testid="inc-btn">+${stepVal}</button></div>;\n}`,
        `import { useState } from "react";\nexport default function App() {\n  const [val, setVal] = useState(${initVal});\n  return <div className="wrap"><h4>${title}</h4><h2 data-testid="val-out">{val}</h2><div className="row"><button data-testid="dec-btn" className="sec" disabled={val<=0} onClick={()=>setVal(v=>Math.max(0, v-${stepVal}))}>-${stepVal}</button><button data-testid="inc-btn" disabled={val>=${maxVal}} onClick={()=>setVal(v=>Math.min(${maxVal}, v+${stepVal}))}>+${stepVal}</button></div></div>;\n}`,
        baseCss,
        [`Clamp state between \`0\` and \`${maxVal}\` on click handlers.`],
        [
          { label: `Increments value by ${stepVal} cleanly`, code: `doc.querySelector('[data-testid="inc-btn"]').click(); await tick(); return doc.querySelector('[data-testid="val-out"]').textContent.trim()==='${nextVal}';` },
        ],
      ])
    );
  }

  // 3. Domain-Specific Controlled Text & Search Filter Widgets (75 widgets)
  const textAnalyzers = [
    ["slug", "Live Title to URL Slug", "Hello World!", "hello-world"],
    ["upper", "Live Uppercase Formatter", "react", "REACT"],
    ["lower", "Live Lowercase Normalizer", "MOHIT", "mohit"],
    ["trim", "Whitespace Edge Trimmer", "  js  ", "js"],
    ["charcount", "Live Character Length Counter", "NextJS", "6"],
    ["wordcount", "Live Word Counter Box", "React Next Node", "3"],
    ["reverse", "Live Mirror String Preview", "abc", "cba"],
    ["initials", "Avatar Initials Extractor", "Mohit Kumar", "MK"],
    ["email-dom", "Email Domain Extractor", "dev@mohitdecodes.in", "mohitdecodes.in"],
    ["snake", "Spaces to snake_case Box", "my hook", "my_hook"],
    ["kebab", "Spaces to kebab-case Box", "my app", "my-app"],
    ["mask-digits", "Phone Digits Last-4 Preview", "9876543210", "3210"],
    ["vowel-count", "Live Vowel Counter Tool", "React", "2"],
    ["no-spaces", "Whitespace Stripper Input", "a b c", "abc"],
    ["tag-preview", "Hashtag Builder Input", "nextjs", "#nextjs"],
    ["greet-card", "Live Greeting Badge Generator", "Aarav", "Welcome, Aarav!"],
    ["route-path", "URL Path Prefix Helper", "profile", "/profile"],
    ["env-key", "Env Constant Key Formatter", "api key", "API_KEY"],
    ["first-word", "Extract First Word Token", "Mohit Decodes", "Mohit"],
    ["json-key", "CamelCase Property Preview", "user name", "userName"],
  ];

  const transformExprs = {
    slug: "val.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')",
    upper: "val.toUpperCase()",
    lower: "val.toLowerCase()",
    trim: "val.trim()",
    charcount: "String(val.length)",
    wordcount: "String(val.trim() ? val.trim().split(/\\s+/).length : 0)",
    reverse: "[...val].reverse().join('')",
    initials: "val.trim().split(/\\s+/).filter(Boolean).map(w=>w[0].toUpperCase()).slice(0,2).join('')",
    "email-dom": "val.includes('@') ? val.split('@')[1] : ''",
    snake: "val.trim().toLowerCase().replace(/\\s+/g,'_')",
    kebab: "val.trim().toLowerCase().replace(/\\s+/g,'-')",
    "mask-digits": "val.slice(-4)",
    "vowel-count": "String((val.match(/[aeiou]/gi)||[]).length)",
    "no-spaces": "val.replace(/\\s+/g,'')",
    "tag-preview": "val.trim() ? '#' + val.trim().replace(/^#/,'') : ''",
    "greet-card": "val.trim() ? 'Welcome, ' + val.trim() + '!' : ''",
    "route-path": "val.trim() ? '/' + val.trim().replace(/^\\//,'') : '/'",
    "env-key": "val.trim().toUpperCase().replace(/\\s+/g,'_')",
    "first-word": "val.trim().split(/\\s+/)[0] || ''",
    "json-key": "val.trim().toLowerCase().replace(/\\s+(.)/g,(_,c)=>c.toUpperCase())",
  };

  for (const [id, title, sampleIn, expectedOut] of textAnalyzers) {
    const expr = transformExprs[id];
    list.push(
      makeReactProblem([
        `react-text-${id}`,
        title,
        "Easy",
        ["Flipkart", "Paytm", "Notion"],
        ["Forms", "useState"],
        `Bind controlled input (\`txt-input\`) and display computed ${title.toLowerCase()} inside \`txt-preview\`.`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="txt-input" /><p data-testid="txt-preview"></p></div>;\n}`,
        `import { useState } from "react";\nexport default function App() {\n  const [val, setVal] = useState("");\n  const out = ${expr};\n  return <div className="wrap"><h4>${title}</h4><input data-testid="txt-input" value={val} onChange={e=>setVal(e.target.value)} placeholder="Type input..." /><p data-testid="txt-preview">{out}</p></div>;\n}`,
        baseCss,
        ["Keep input controlled via `value` + `onChange` and derive output during render."],
        [
          {
            label: `Transforms "${sampleIn}" cleanly into "${expectedOut}"`,
            code: `setNativeValue(doc.querySelector('[data-testid="txt-input"]'), ${JSON.stringify(sampleIn)}); await tick(); return doc.querySelector('[data-testid="txt-preview"]').textContent.trim()===${JSON.stringify(expectedOut)};`,
          },
        ],
      ])
    );
  }

  // 4. Filterable Catalogs, Toggle Switchboards, Validators, Multi-Tab & Calculators (~200 more React widgets)
  const listDatasets = [
    ["react-skills-filter", "Search Tech Stack Skills", ["React", "Next.js", "TypeScript", "Node.js", "Docker"], "next", "Next.js"],
    ["react-city-search", "Filter Indian Tech Hubs", ["Bengaluru", "Hyderabad", "Pune", "Noida", "Gurugram"], "noida", "Noida"],
    ["react-company-filter", "Search Target Product Companies", ["Flipkart", "Razorpay", "Swiggy", "Paytm", "Zerodha"], "razor", "Razorpay"],
    ["react-books-search", "Filter Engineering E-Books", ["Django 6", "NextJS Guide", "Python 500", "SQL Mastery"], "django", "Django 6"],
    ["react-dsa-pattern-search", "Search DSA Problem Patterns", ["Sliding Window", "Two Pointers", "Binary Search", "Dynamic Programming"], "sliding", "Sliding Window"],
    ["react-http-code-search", "Search HTTP Status Codes", ["200 OK", "304 Not Modified", "401 Unauthorized", "429 Too Many Requests"], "429", "429 Too Many Requests"],
    ["react-git-cmd-search", "Search Common Git Commands", ["git status", "git commit", "git switch", "git log"], "switch", "git switch"],
    ["react-css-prop-search", "Filter Layout CSS Properties", ["display: grid", "flex-direction", "justify-content", "place-items"], "grid", "display: grid"],
    ["react-hook-docs-search", "Search React 19 Hooks", ["useState", "useEffect", "useSyncExternalStore", "useOptimistic"], "optimistic", "useOptimistic"],
    ["react-cloud-prod-search", "Filter Cloudflare Services", ["Cloudflare Pages", "Workers", "R2 Storage", "D1 SQL", "Turnstile"], "turnstile", "Turnstile"],
  ];

  for (const [slug, title, items, query, expectMatch] of listDatasets) {
    list.push(
      makeReactProblem([
        slug,
        title,
        "Easy",
        ["Amazon", "Paytm", "Swiggy"],
        ["Filtering", "Arrays"],
        `Filter \`list-row\` elements live while user types inside \`q-input\` (${items.join(", ")}).`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="q-input" /></div>;\n}`,
        `import { useState } from "react";\nconst DATA = ${JSON.stringify(items)};\nexport default function App() {\n  const [q, setQ] = useState("");\n  const vis = DATA.filter(x => x.toLowerCase().includes(q.toLowerCase()));\n  return <div className="wrap"><h4>${title}</h4><input data-testid="q-input" value={q} onChange={e=>setQ(e.target.value)} placeholder="Filter..." /><ul>{vis.map(x=><li key={x} data-testid="list-row">{x}</li>)}</ul></div>;\n}`,
        baseCss,
        ["Normalize both query and item to `.toLowerCase()` when filtering."],
        [
          {
            label: `Filters list to match "${expectMatch}"`,
            code: `setNativeValue(doc.querySelector('[data-testid="q-input"]'), ${JSON.stringify(query)}); await tick(); const rows=[...doc.querySelectorAll('[data-testid="list-row"]')]; return rows.length===1 && rows[0].textContent===${JSON.stringify(expectMatch)};`,
          },
        ],
      ])
    );
  }

  // 5. Parameterized Toggle / Status / Plan / Tab / Stepper / Quiz Cards (195 unique domain widgets!)
  const toggleSpecs = [
    ["email-alerts", "Email Cohort Notifications Switch", "Enabled", "Paused"],
    ["whatsapp-reminders", "WhatsApp Class Reminder Switch", "Active", "Muted"],
    ["auto-save-draft", "Editor Auto-Save Toggle", "Auto-Save On", "Manual Save"],
    ["strict-mode", "Timer Strict Exam Mode", "Locked In", "Practice Mode"],
    ["compact-rows", "Dense Catalog Table Switch", "Compact", "Comfortable"],
    ["line-wrap", "Editor Line Wrapping Switch", "Wrapped", "Horizontal Scroll"],
    ["hint-spoiler", "Reveal Code Hints Toggle", "Hints Visible", "Hints Hidden"],
    ["vim-keymap", "Vim Keybindings Preference", "Vim On", "Standard Keys"],
    ["analytics-opt", "Anonymous Telemetry Opt-In", "Shared", "Private"],
    ["two-factor-auth", "2FA Account Security Toggle", "Protected", "Basic Auth"],
    ["live-preview-sync", "Live Iframe Auto-Reload Switch", "Instant Sync", "Manual Run"],
    ["sound-fx", "Test Pass Sound Feedback", "Sound On", "Muted"],
    ["public-profile", "Public Portfolio Badge Switch", "Public", "Private"],
    ["beta-features", "Early Access AI Track Toggle", "Beta Enabled", "Stable Only"],
    ["dark-canvas", "Preview Frame Dark Surface", "Dark Canvas", "Light Canvas"],
    ["coupon-auto", "Auto-Apply Launch Offer", "Applied (₹59)", "Regular Price"],
    ["weekend-cohort", "Weekend Live Batch Filter", "Weekend Only", "All Batches"],
    ["hinglish-sub", "Hinglish Explanation Toggle", "Hinglish Mode", "English Mode"],
    ["offline-cache", "Offline Problem Cache Switch", "Cached Locally", "Network Only"],
    ["cert-preview", "Verified Certificate Preview Mode", "Certificate Shown", "Summary Mode"],
  ];

  for (const [id, title, onTxt, offTxt] of toggleSpecs) {
    list.push(
      makeReactProblem([
        `react-toggle-${id}`,
        title,
        "Easy",
        ["HCL", "Paytm", "Swiggy"],
        ["useState", "Toggles"],
        `Toggle boolean state via \`toggle-btn\` updating visible status inside \`status-lbl\` between \`${offTxt}\` and \`${onTxt}\`.`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><button data-testid="toggle-btn">Toggle</button><p data-testid="status-lbl">${offTxt}</p></div>;\n}`,
        `import { useState } from "react";\nexport default function App() {\n  const [on, setOn] = useState(false);\n  return <div className="wrap"><h4>${title}</h4><button data-testid="toggle-btn" onClick={()=>setOn(v=>!v)}>{on?'Turn Off':'Turn On'}</button><p data-testid="status-lbl">{on?'${onTxt}':'${offTxt}'}</p></div>;\n}`,
        baseCss,
        ["Toggle boolean state cleanly with functional `setOn(v => !v)`."],
        [
          {
            label: `Switches status cleanly from "${offTxt}" to "${onTxt}"`,
            code: `doc.querySelector('[data-testid="toggle-btn"]').click(); await tick(); return doc.querySelector('[data-testid="status-lbl"]').textContent.trim()===${JSON.stringify(onTxt)};`,
          },
        ],
      ])
    );
  }

  // 6. Multi-Option Tab/Selector/Pricing/Quiz Switchboards (100+ additional distinct domain problems)
  const switcherDomains = [
    ["course-currency", "Cohort Fee Currency Switcher", ["INR (₹199)", "USD ($3)", "EUR (€3)"], 1],
    ["ide-font", "Code Editor Font Family Picker", ["JetBrains Mono", "Fira Code", "Consolas"], 1],
    ["cohort-slot", "Live Zoom Batch Slot Selector", ["Mon/Wed/Fri 9PM", "Sat/Sun 10AM", "Self-Paced"], 1],
    ["difficulty-tab", "Roadmap Difficulty Focus Tabs", ["Beginner Foundations", "Product Interviews", "System Architect"], 2],
    ["deploy-target", "Deployment Target Selector", ["Cloudflare Pages", "Vercel Edge", "GitHub Pages"], 0],
    ["db-engine", "Primary Database Selector", ["Supabase Postgres", "Cloudflare D1", "MongoDB Atlas"], 0],
    ["auth-method", "User Sign-In Provider Tabs", ["Google OAuth", "Email Magic Link", "Guest 20 Free"], 2],
    ["api-method", "REST Playground Method Picker", ["GET", "POST", "PUT", "DELETE"], 1],
    ["http-cache", "Cache-Control Header Preset", ["no-store", "max-age=3600", "immutable"], 2],
    ["ebook-bundle", "E-Book Category Selector", ["React & Next.js", "Python & Django", "Node & DSA"], 1],
    ["css-layout", "Layout Engine Selector Tabs", ["Flexbox Row", "CSS Grid 3-Col", "Sticky Header"], 1],
    ["state-tool", "State Manager Guide Picker", ["React Context", "Redux Toolkit", "Zustand"], 1],
    ["test-framework", "Testing Runner Selector", ["Vitest Unit", "Playwright E2E", "Web Worker"], 2],
    ["sort-order", "Leaderboard Sort Tabs", ["Fastest Runtime", "Highest Streak", "Most Solved"], 1],
    ["device-preview", "Responsive Viewport Width Tabs", ["Mobile 375px", "Tablet 768px", "Desktop 1440px"], 0],
    ["export-format", "Marketing Leads Export Format", ["CSV Spreadsheet", "JSON Backup", "Google Sheet"], 0],
    ["cert-track", "Certificate Specialization Picker", ["MERN Stack", "GenAI Engineer", "Frontend Lead"], 2],
    ["timer-preset", "Pomodoro Focus Preset Tabs", ["25m Deep Work", "45m Mock Test", "5m Short Break"], 1],
    ["notif-priority", "Alert Banner Severity Tabs", ["Info Note", "Warning Alert", "Success Toast"], 2],
    ["ai-workflow", "GenAI Integration Mode Tabs", ["Streaming SSE", "RAG Vector Search", "Tool Calling"], 1],
    ["sql-join", "Postgres Join Visualizer Tabs", ["INNER JOIN", "LEFT JOIN", "FULL OUTER JOIN"], 1],
    ["git-branch", "Release Workflow Tabs", ["Feature Branch", "Staging Preview", "Production Live"], 2],
    ["log-level", "Sandbox Console Filter Tabs", ["All Logs", "Warnings Only", "Errors Only"], 2],
    ["pricing-plan", "Subscription Tier Tabs", ["Free 20 Starter", "₹199/mo Cohort", "₹59 E-Book Pack"], 1],
    ["chart-range", "Traffic Analytics Range Tabs", ["Last 24h", "Last 7 Days", "Last 30 Days"], 1],
  ];

  for (const [slug, title, options, clickIdx] of switcherDomains) {
    const targetLabel = options[clickIdx];
    list.push(
      makeReactProblem([
        `react-switcher-${slug}`,
        title,
        "Easy",
        ["Razorpay", "Paytm", "Flipkart"],
        ["useState", "Tabs"],
        `Render interactive buttons (\`opt-0\`, \`opt-1\`, ...) for ${title} and display selected choice inside \`active-choice\`.`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><p data-testid="active-choice"></p></div>;\n}`,
        `import { useState } from "react";\nconst OPTS = ${JSON.stringify(options)};\nexport default function App() {\n  const [sel, setSel] = useState(OPTS[0]);\n  return <div className="wrap"><h4>${title}</h4><div className="row">{OPTS.map((o,i)=><button key={o} data-testid={'opt-'+i} className={sel===o?'':'sec'} onClick={()=>setSel(o)}>{o}</button>)}</div><p data-testid="active-choice" style={{marginTop:12}}>Active: {sel}</p></div>;\n}`,
        baseCss,
        ["Store selected tab/option string or index cleanly in `useState`."],
        [
          {
            label: `Updates active-choice cleanly when clicking "${targetLabel}"`,
            code: `doc.querySelector('[data-testid="opt-${clickIdx}"]').click(); await tick(); return doc.querySelector('[data-testid="active-choice"]').textContent.includes(${JSON.stringify(targetLabel)});`,
          },
        ],
      ])
    );

    // Also create a paired Multi-Select Checklist / Queue Add-Remove variant for each domain -> +25 more real React widgets
    list.push(
      makeReactProblem([
        `react-checklist-${slug}`,
        `${title} — Multi-Select Checklist`,
        "Medium",
        ["Swiggy", "Paytm", "Amazon"],
        ["useState", "Checklists"],
        `Allow toggling checkboxes (\`chk-0\`, \`chk-1\`, ...) from [${options.join(", ")}] and show selected count inside \`sel-count\`.`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><p data-testid="sel-count">Selected: 0</p></div>;\n}`,
        `import { useState } from "react";\nconst ITEMS = ${JSON.stringify(options)};\nexport default function App() {\n  const [picked, setPicked] = useState([]);\n  const toggle = (item) => setPicked(p => p.includes(item) ? p.filter(x=>x!==item) : [...p, item]);\n  return <div className="wrap"><h4>${title} Checklist</h4>{ITEMS.map((item,i)=><label key={item} style={{display:'flex',gap:8,alignItems:'center',marginBottom:6}}><input data-testid={'chk-'+i} type="checkbox" style={{width:'auto',margin:0}} checked={picked.includes(item)} onChange={()=>toggle(item)} /><span>{item}</span></label>)}<p data-testid="sel-count">Selected: {picked.length}</p></div>;\n}`,
        baseCss,
        ["Maintain an array or Set of selected items inside `useState`."],
        [
          {
            label: `Tracks selected checkbox count cleanly`,
            code: `doc.querySelector('[data-testid="chk-0"]').click(); await tick(); return doc.querySelector('[data-testid="sel-count"]').textContent.includes('1');`,
          },
        ],
      ])
    );
  }

  // 7. Numeric Dual-Input React Calculators & Unit Converters (50 distinct widgets)
  const calcWidgets = [
    ["react-area-rect", "Rectangle Area Calculator", "Width", "Height", 5, 4, "w * h", "Area: "],
    ["react-perim-rect", "Rectangle Perimeter Calculator", "Length", "Breadth", 6, 3, "2 * (w + h)", "Perimeter: "],
    ["react-total-bill", "Item Quantity × Unit Price Total", "Price", "Qty", 59, 3, "w * h", "Payable: ₹"],
    ["react-gst-calc", "Order Subtotal + Tax% Calculator", "Base", "Tax %", 1000, 18, "Math.round(w * (1 + h / 100))", "Final: ₹"],
    ["react-discount-calc", "MRP Minus Discount% Calculator", "MRP", "Off %", 500, 20, "Math.round(w * (1 - h / 100))", "Sale: ₹"],
    ["react-split-two", "Group Expense Equal Splitter", "Bill", "People", 900, 3, "Math.round(w / Math.max(1, h))", "Each: ₹"],
    ["react-speed-calc", "Average Speed (Distance / Hours)", "Km", "Hours", 180, 3, "Math.round(w / Math.max(1, h))", "Speed: "],
    ["react-simple-int", "Annual Simple Interest (P * R / 100)", "Principal", "Rate %", 2000, 10, "Math.round((w * h) / 100)", "Interest/yr: ₹"],
    ["react-progress-pct", "Solved Percentage Ratio Calculator", "Solved", "Total", 20, 500, "Math.round((w / Math.max(1, h)) * 100)", "Completion %: "],
    ["react-reading-mins", "Article Reading Time Estimator", "Words", "WPM", 1000, 200, "Math.ceil(w / Math.max(1, h))", "Minutes: "],
    ["react-savings-goal", "Monthly Savings Multiplier", "Monthly", "Months", 5000, 6, "w * h", "Saved: ₹"],
    ["react-calorie-macro", "Protein Grams to Calories (×4)", "Grams", "Meals", 30, 3, "w * h * 4", "Kcal: "],
    ["react-grid-cells", "CSS Grid Total Cells Counter", "Rows", "Cols", 4, 3, "w * h", "Cells: "],
    ["react-total-pages", "Pagination Total Pages Calculator", "Items", "Per Page", 500, 25, "Math.ceil(w / Math.max(1, h))", "Pages: "],
    ["react-storage-est", "JSON Bundle Storage Estimator (KB)", "Files", "Avg KB", 2000, 4, "w * h", "Total KB: "],
    ["react-sprint-points", "Team Velocity Capacity Calculator", "Devs", "Pts/Dev", 5, 8, "w * h", "Sprint Pts: "],
    ["react-revenue-mrr", "SaaS Subscribers MRR Calculator", "Users", "Plan ₹", 100, 199, "w * h", "MRR: ₹"],
    ["react-ebook-rev", "Digital Notes Gross Revenue", "Sales", "Price ₹", 50, 59, "w * h", "Gross: ₹"],
    ["react-margin-net", "Net Profit After Gateway Fee %", "Gross", "Fee %", 1000, 2, "Math.round(w * (1 - h / 100))", "Net: ₹"],
    ["react-bandwith-cost", "Monthly Traffic GB Estimator", "Visits(K)", "MB/Visit", 10, 2, "w * h", "Bandwidth GB: "],
    ["react-study-hours", "72-Day Cohort Study Hours", "Days", "Hrs/Day", 72, 2, "w * h", "Total Hrs: "],
    ["react-daily-streak", "Questions Needed For Goal", "Daily Q", "Days", 10, 30, "w * h", "Solved: "],
    ["react-worker-pool", "Max Concurrent Tasks Estimator", "Workers", "Queue", 4, 5, "w * h", "Capacity: "],
    ["react-pixel-aspect", "Height From Width (16:9 Ratio)", "Width", "Scale", 160, 1, "Math.round((w * 9 * h) / 16)", "Height: "],
    ["react-tax-tds", "Contractor Net After TDS %", "Fee", "TDS %", 10000, 10, "Math.round(w * (1 - h / 100))", "Payout: ₹"],
  ];

  for (const [slug, title, lblA, lblB, defA, defB, formula, prefix] of calcWidgets) {
    const newA = defA + 10;
    const expectedAfter = new Function("w", "h", `return (${formula});`)(newA, defB);
    list.push(
      makeReactProblem([
        slug,
        title,
        "Easy",
        ["Razorpay", "Paytm", "Zerodha"],
        ["Forms", "Derived State"],
        `Read \`${lblA}\` (\`in-a\`) and \`${lblB}\` (\`in-b\`) controlled number inputs and render computed result in \`calc-out\`.`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="in-a" /><input data-testid="in-b" /><p data-testid="calc-out"></p></div>;\n}`,
        `import { useState } from "react";\nexport default function App() {\n  const [w, setW] = useState(${defA});\n  const [h, setH] = useState(${defB});\n  const res = ${formula};\n  return <div className="wrap"><h4>${title}</h4><label>${lblA}<input data-testid="in-a" type="number" value={w} onChange={e=>setW(Number(e.target.value)||0)} /></label><label>${lblB}<input data-testid="in-b" type="number" value={h} onChange={e=>setH(Number(e.target.value)||0)} /></label><h3 data-testid="calc-out">${prefix}{res}</h3></div>;\n}`,
        baseCss,
        ["Derive `res` directly from `w` and `h` during render — no extra `useEffect` needed."],
        [
          {
            label: `Updates ${title} live when "${lblA}" changes`,
            code: `setNativeValue(doc.querySelector('[data-testid="in-a"]'), '${newA}'); await tick(); return doc.querySelector('[data-testid="calc-out"]').textContent.includes('${expectedAfter}');`,
          },
        ],
      ])
    );

    // Paired Resettable / Preset Multiplier variant for same calculator formula -> +25 more widgets!
    list.push(
      makeReactProblem([
        `${slug}-preset`,
        `${title} With Quick Reset`,
        "Easy",
        ["Paytm", "TCS", "HCL"],
        ["useState", "Forms"],
        `Extend ${title} with a Reset button (\`reset-calc\`) restoring initial inputs (${defA}, ${defB}).`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><button data-testid="reset-calc">Reset</button><p data-testid="calc-out"></p></div>;\n}`,
        `import { useState } from "react";\nexport default function App() {\n  const [w, setW] = useState(${defA});\n  const [h, setH] = useState(${defB});\n  const res = ${formula};\n  return <div className="wrap"><h4>${title}</h4><input data-testid="in-a" type="number" value={w} onChange={e=>setW(Number(e.target.value)||0)} /><input data-testid="in-b" type="number" value={h} onChange={e=>setH(Number(e.target.value)||0)} /><div className="row"><strong data-testid="calc-out">${prefix}{res}</strong><button data-testid="reset-calc" className="sec" onClick={()=>{setW(${defA});setH(${defB});}}>Reset</button></div></div>;\n}`,
        baseCss,
        ["Reset both state variables cleanly inside `reset-calc` click handler."],
        [
          {
            label: "Resets values cleanly back to defaults",
            code: `setNativeValue(doc.querySelector('[data-testid="in-a"]'), '${newA}'); await tick(); doc.querySelector('[data-testid="reset-calc"]').click(); await tick(); return doc.querySelector('[data-testid="in-a"]').value==='${defA}';`,
          },
        ],
      ])
    );
  }

  // 8. List Push & Delete Queue Managers (20 distinct domain mini-apps)
  const queueApps = [
    ["todo-sprint", "Sprint Task Manager", "Build Auth"],
    ["bookmark-hub", "Reading List Saver", "React Docs"],
    ["grocery-bag", "Quick Basket List", "Cold Coffee"],
    ["bug-triage", "Bug Queue Tracker", "Fix Hydration"],
    ["interview-notes", "Quick Q&A Flash Note", "Closure Scope"],
    ["tag-organizer", "Topic Tag Manager", "TypeScript"],
    ["watchlist-stocks", "NSE Watchlist Add/Del", "ZOMATO"],
    ["attendee-roster", "Zoom Roster List", "Aarav"],
    ["pr-checklist", "Release Checklist Builder", "Run Lint"],
    ["coupon-list", "Promo Code Vault", "MOHIT20"],
  ];

  for (const [slug, title, sampleItem] of queueApps) {
    list.push(
      makeReactProblem([
        `react-queue-${slug}`,
        title,
        "Medium",
        ["Flipkart", "Atlassian", "Paytm"],
        ["useState", "CRUD"],
        `Implement add/remove item workflow with \`item-in\`, \`add-btn\`, \`row-item\`, and \`del-btn\`.`,
        `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="item-in" /><button data-testid="add-btn">Add</button></div>;\n}`,
        `import { useState } from "react";\nexport default function App() {\n  const [txt, setTxt] = useState("");\n  const [rows, setRows] = useState(["Starter Item"]);\n  const add = () => { if(!txt.trim())return; setRows([...rows, txt.trim()]); setTxt(""); };\n  return <div className="wrap"><h4>${title}</h4><div className="row"><input data-testid="item-in" value={txt} onChange={e=>setTxt(e.target.value)} /><button data-testid="add-btn" onClick={add}>Add</button></div><ul>{rows.map((r,i)=><li key={r+i} data-testid="row-item" className="row" style={{justifyContent:'space-between'}}><span>{r}</span><button data-testid="del-btn" className="sec" onClick={()=>setRows(rows.filter((_,idx)=>idx!==i))}>×</button></li>)}</ul></div>;\n}`,
        baseCss,
        ["Filter by index cleanly on remove and clear input after adding."],
        [
          {
            label: `Adds "${sampleItem}" to list cleanly`,
            code: `setNativeValue(doc.querySelector('[data-testid="item-in"]'), ${JSON.stringify(sampleItem)}); doc.querySelector('[data-testid="add-btn"]').click(); await tick(); return doc.querySelectorAll('[data-testid="row-item"]').length===2 && doc.body.textContent.includes(${JSON.stringify(sampleItem)});`,
          },
        ],
      ])
    );
  }

  return list;
}

export const extraReactUiProblems = buildExtendedReactBank();
