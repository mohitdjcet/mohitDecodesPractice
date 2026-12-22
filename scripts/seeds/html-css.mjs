function makeHtmlCss([slug, title, difficulty, companies, tags, summary, html, css, hints, domTests]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Easy" ? 15 : difficulty === "Medium" ? 20 : 30,
    companies,
    tags: ["HTML/CSS", ...tags],
    summary,
    prompt: `${summary}\n\nKeep the required \`data-testid\` attributes intact so automated preview tests pass.`,
    examples: [{ input: "Inspect live preview & layout assertions", output: "All DOM & CSS assertions pass cleanly" }],
    constraints: ["Keep required `data-testid` attributes unchanged", "Use responsive modern CSS (Flexbox / Grid / CSS Variables)"],
    starterFiles: {
      "index.html": html.starter,
      "styles.css": css.starter,
    },
    solutionFiles: {
      "index.html": html.solution,
      "styles.css": css.solution,
    },
    hints,
    domTests,
  };
}

const baseHtmlSpecs = [
  [
    "responsive-pricing-card",
    "Pricing Tier Card With Popular Badge",
    "Easy",
    ["Razorpay", "Paytm", "Swiggy"],
    ["Flexbox", "Cards"],
    "Build a crisp pricing card (`data-testid='pricing-card'`) featuring a highlighted badge (`data-testid='popular-badge'`), monthly fee (`data-testid='price-label'`), feature list with 3 items, and CTA button (`data-testid='cta-btn'`).",
    {
      starter: `<div data-testid="pricing-card" class="card">\n  <!-- Add badge, title, price-label, features list (3 li), and cta-btn -->\n</div>`,
      solution: `<div data-testid="pricing-card" class="card">\n  <span data-testid="popular-badge" class="badge">MOST POPULAR</span>\n  <h2>Pro Full-Stack Cohort</h2>\n  <p data-testid="price-label" class="price">₹199 / month</p>\n  <ul>\n    <li>Live Zoom Classes</li>\n    <li>72-Day Day-by-Day Roadmap</li>\n    <li>Verified Certificate</li>\n  </ul>\n  <button data-testid="cta-btn" class="cta">Enroll Now</button>\n</div>`,
    },
    {
      starter: `.card {\n  padding: 24px;\n  border-radius: 16px;\n  border: 1px solid #ddd;\n}`,
      solution: `.card { max-width: 340px; padding: 24px; border-radius: 18px; border: 1px solid #7c3aed; background: #141422; color: #f8fafc; font-family: system-ui, sans-serif; display: flex; flex-direction: column; gap: 12px; }\n.badge { align-self: flex-start; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #7c3aed; color: #fff; }\n.price { font-size: 28px; font-weight: 800; margin: 0; }\n.cta { padding: 12px; border: none; border-radius: 999px; background: #4f46e5; color: #fff; font-weight: 600; cursor: pointer; }`,
    },
    ["Use `display: flex; flex-direction: column` for clean vertical rhythm.", "Match exact `data-testid` names listed in instructions."],
    [
      { label: "Renders pricing card and popular badge", code: `return Boolean(doc.querySelector('[data-testid="pricing-card"]') && doc.querySelector('[data-testid="popular-badge"]'));` },
      { label: "Shows price label and at least 3 features", code: `return doc.querySelector('[data-testid="price-label"]')?.textContent.trim().length > 0 && doc.querySelectorAll('li').length >= 3;` },
      { label: "Includes CTA button styled with flex container", code: `const card = doc.querySelector('[data-testid="pricing-card"]'); return Boolean(doc.querySelector('[data-testid="cta-btn"]')) && getComputedStyle(card).display === 'flex';` },
    ],
  ],
  [
    "sticky-navbar-layout",
    "Responsive Top Navigation Bar",
    "Easy",
    ["Flipkart", "Zomato", "HCL"],
    ["Flexbox", "Navigation"],
    "Create a horizontal header (`data-testid='navbar'`) using `display: flex; justify-content: space-between; align-items: center`, with brand logo (`data-testid='brand'`), 3 nav links, and Login button (`data-testid='nav-cta'`).",
    {
      starter: `<header data-testid="navbar" class="nav">\n  <!-- Add brand, nav links, and nav-cta -->\n</header>`,
      solution: `<header data-testid="navbar" class="nav">\n  <span data-testid="brand" class="brand">MohitDecodes</span>\n  <nav class="links">\n    <a href="#home">Home</a>\n    <a href="#courses">Courses</a>\n    <a href="#ebooks">E-Books</a>\n  </nav>\n  <button data-testid="nav-cta" class="btn">Start Free</button>\n</header>`,
    },
    {
      starter: `.nav { padding: 12px 20px; }`,
      solution: `.nav { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; background: #0f101a; color: #fff; border-radius: 12px; font-family: system-ui, sans-serif; }\n.brand { font-weight: 700; }\n.links { display: flex; gap: 16px; }\n.links a { color: #cbd5e1; text-decoration: none; font-size: 14px; }\n.btn { background: #7c3aed; color: #fff; border: none; padding: 8px 14px; border-radius: 999px; font-weight: 600; }`,
    },
    ["Apply `display: flex` and `justify-content: space-between` on `.nav`."],
    [
      { label: "Uses flex space-between alignment", code: `const cs = getComputedStyle(doc.querySelector('[data-testid="navbar"]')); return cs.display === 'flex' && cs.justifyContent === 'space-between';` },
      { label: "Renders brand, 3+ nav links, and CTA button", code: `return Boolean(doc.querySelector('[data-testid="brand"]')) && doc.querySelectorAll('nav a').length >= 3 && Boolean(doc.querySelector('[data-testid="nav-cta"]'));` },
    ],
  ],
  [
    "pure-css-accordion",
    "Accessible Native Details/Summary Accordion",
    "Easy",
    ["Atlassian", "Paytm"],
    ["HTML5", "Accessibility"],
    "Build 3 native collapsible FAQ items using `<details data-testid='faq-item'>` and `<summary>` without JavaScript.",
    {
      starter: `<section data-testid="faq-list">\n  <!-- Add 3 <details data-testid="faq-item"> with <summary> and <p> -->\n</section>`,
      solution: `<section data-testid="faq-list" class="faq">\n  <details data-testid="faq-item" open>\n    <summary>Is the batch in Hinglish?</summary>\n    <p>Yes, live sessions run in Hinglish over Zoom.</p>\n  </details>\n  <details data-testid="faq-item">\n    <summary>Are recordings included?</summary>\n    <p>Every session recording is shared right after class.</p>\n  </details>\n  <details data-testid="faq-item">\n    <summary>Do I get a certificate?</summary>\n    <p>Yes, upon completing capstone projects.</p>\n  </details>\n</section>`,
    },
    {
      starter: `.faq { display: grid; gap: 10px; }`,
      solution: `.faq { display: grid; gap: 10px; font-family: system-ui, sans-serif; }\ndetails { background: #141422; color: #e2e8f0; border: 1px solid #2e2e48; border-radius: 10px; padding: 12px 16px; }\nsummary { font-weight: 600; cursor: pointer; }`,
    },
    ["Use semantic HTML `<details>` and `<summary>` elements."],
    [
      { label: "Renders 3 details accordion items", code: `return doc.querySelectorAll('details[data-testid="faq-item"]').length >= 3 && doc.querySelectorAll('summary').length >= 3;` },
      { label: "Clicking closed summary toggles `open` attribute", code: `const d = doc.querySelectorAll('details')[1]; const before = d.open; d.querySelector('summary').click(); return d.open !== before;` },
    ],
  ],
];

// Generate 47 additional diverse, real HTML/CSS layout, form, animation & UI component challenges (total 50 HTML/CSS!)
const uiComponentTemplates = [
  ["avatar-stack-overlap", "Overlapping Avatar Stack", "Flexbox", "Render `.stack` flex container with 4 overlapping circular `.avatar` elements (`border-radius: 50%`) and `+5` counter (`data-testid='extra-count'`).", `<div data-testid="avatar-stack" class="stack"><span class="avatar">A</span><span class="avatar">B</span><span class="avatar">C</span><span class="avatar">D</span><span data-testid="extra-count" class="avatar extra">+5</span></div>`, `.stack{display:flex;align-items:center;}.avatar{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#7c3aed;color:#fff;margin-left:-10px;border:2px solid #09090f;font-weight:700;}.avatar:first-child{margin-left:0;}.extra{background:#1e293b;}`],
  ["skeleton-shimmer-card", "Animated Loading Skeleton Card", "Animations", "Build loading card (`data-testid='skeleton-card'`) with animated shimmer `.bar` rows (`@keyframes` animation).", `<div data-testid="skeleton-card" class="skel"><div class="bar title"></div><div class="bar"></div><div class="bar short"></div></div>`, `.skel{padding:20px;background:#141422;border-radius:14px;display:grid;gap:10px;max-width:320px;}.bar{height:14px;border-radius:8px;background:linear-gradient(90deg,#1e293b 25%,#334155 50%,#1e293b 75%);background-size:200% 100%;animation:shimmer 1.4s infinite;}.title{height:22px;width:60%;}.short{width:40%;}@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`],
  ["status-badge-pulse", "Live Status Indicator Dot With Pulse", "Animations", "Build live badge (`data-testid='live-badge'`) containing green dot (`data-testid='pulse-dot'`) and `LIVE BATCH` label.", `<div data-testid="live-badge" class="live"><span data-testid="pulse-dot" class="dot"></span>LIVE BATCH</div>`, `.live{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:#052e16;color:#4ade80;font-weight:700;font-size:12px;}.dot{width:8px;height:8px;border-radius:50%;background:#22c55e;animation:pulse 1.5s infinite;}@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`],
  ["css-grid-bento", "3-Column Bento Dashboard Grid", "CSS Grid", "Build CSS Grid container (`data-testid='bento-grid'`) with 4 `.tile` cards where `.wide` spans 2 columns.", `<div data-testid="bento-grid" class="grid"><div class="tile wide">Featured</div><div class="tile">Stats</div><div class="tile">Users</div><div class="tile">Revenue</div></div>`, `.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font-family:system-ui;}.tile{padding:18px;border-radius:12px;background:#161626;color:#fff;font-weight:600;}.wide{grid-column:span 2;background:#4f46e5;}`],
  ["floating-tooltip-css", "Pure CSS Hover Tooltip Trigger", "Positioning", "Create `.tip-wrap` (`position: relative`) with trigger button (`data-testid='tip-btn'`) and tooltip bubble (`data-testid='tip-box'`).", `<div class="tip-wrap"><button data-testid="tip-btn" class="btn">Hover info</button><span data-testid="tip-box" class="tip">Zero backend required</span></div>`, `.tip-wrap{position:relative;display:inline-block;margin-top:40px;}.btn{padding:8px 14px;border-radius:8px;background:#7c3aed;color:#fff;border:none;}.tip{position:absolute;bottom:125%;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:6px 10px;border-radius:6px;white-space:nowrap;font-size:12px;}`],
  ["glass-hero-banner", "Glassmorphism Hero Card", "Modern CSS", "Build glass card (`data-testid='glass-card'`) using `backdrop-filter: blur(...)`, semi-transparent background, and CTA.", `<div class="bg"><div data-testid="glass-card" class="glass"><h2>Build AI Apps</h2><p>Master MERN & GenAI</p><button>Start Learning</button></div></div>`, `.bg{padding:24px;background:radial-gradient(circle at top left,#4f46e5,#09090f);}.glass{padding:24px;border-radius:18px;background:rgba(255,255,255,0.08);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.2);color:#fff;}button{margin-top:10px;padding:8px 16px;border-radius:999px;border:none;background:#fff;color:#111;font-weight:700;}`],
  ["progress-step-stepper", "4-Step Checkout Progress Bar", "Flexbox", "Render `.stepper` flex row with 4 `.step` indicators (`1..4`) and active highlight class `.active`.", `<div data-testid="stepper" class="stepper"><div class="step active">1. Plan</div><div class="step active">2. Pay</div><div class="step">3. Form</div><div class="step">4. Zoom</div></div>`, `.stepper{display:flex;gap:8px;align-items:center;}.step{flex:1;text-align:center;padding:8px;border-radius:8px;background:#1e1e2e;color:#94a3b8;font-size:12px;font-weight:600;}.step.active{background:#7c3aed;color:#fff;}`],
  ["toggle-switch-css", "Accessible Pure CSS Pill Toggle Switch", "Forms", "Build checkbox-backed toggle label (`data-testid='toggle-label'`) with visually clean pill `.slider`.", `<label data-testid="toggle-label" class="switch"><input data-testid="toggle-input" type="checkbox" checked /><span class="slider"></span></label>`, `.switch{position:relative;display:inline-block;width:48px;height:26px;}.switch input{opacity:0;width:0;height:0;}.slider{position:absolute;inset:0;background:#334155;border-radius:999px;cursor:pointer;transition:.2s;}.slider:before{content:'';position:absolute;width:20px;height:20px;left:3px;bottom:3px;background:#fff;border-radius:50%;transition:.2s;}input:checked+.slider{background:#7c3aed;}input:checked+.slider:before{transform:translateX(22px);}`],
  ["responsive-product-card", "E-Book Store Card With 3D Border", "Cards", "Build e-book product card (`data-testid='product-card'`) with badge, title, ₹59 tag (`data-testid='price'`), and Buy CTA.", `<article data-testid="product-card" class="pcard"><span class="tag">2027 EDITION</span><h3>Django 6.1 Handbook</h3><div class="row"><strong data-testid="price">₹59</strong><button>Get PDF →</button></div></article>`, `.pcard{max-width:300px;padding:20px;border-radius:16px;background:#11111c;border:1px solid #2b2b44;color:#fff;display:flex;flex-direction:column;gap:10px;}.tag{font-size:11px;color:#a78bfa;font-weight:700;}.row{display:flex;justify-content:space-between;align-items:center;}button{background:#7c3aed;color:#fff;border:none;padding:8px 14px;border-radius:999px;font-weight:600;}`],
  ["code-snippet-terminal", "Mac-Style Code Window Frame", "Flexbox", "Build terminal box (`data-testid='terminal'`) with 3 traffic dots (`red`, `yellow`, `green`) and `<pre><code>` block.", `<div data-testid="terminal" class="term"><div class="top"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span></div><pre><code>npm run dev</code></pre></div>`, `.term{border-radius:12px;background:#0b0b12;border:1px solid #252538;color:#e2e8f0;overflow:hidden;max-width:360px;}.top{display:flex;gap:6px;padding:10px 14px;background:#141422;}.dot{width:10px;height:10px;border-radius:50%;}.r{background:#ef4444;}.y{background:#f59e0b;}.g{background:#10b981;}pre{margin:0;padding:14px;font-family:monospace;}`],
];

const extraCssVariants = [
  ["sticky-footer-layout", "Sticky Footer Holy Grail Shell", "Layout", "Create `.shell` (`display: flex; flex-direction: column; min-height: 280px`) with header, `flex: 1` main, and bottom footer.", `<div data-testid="shell" class="shell"><header>Header</header><main>Main Body</main><footer>Footer</footer></div>`, `.shell{display:flex;flex-direction:column;min-height:260px;background:#11111c;color:#fff;border-radius:12px;overflow:hidden;}.shell main{flex:1;padding:16px;}header,footer{padding:12px 16px;background:#1b1b2e;}`],
  ["centered-modal-backdrop", "Centered Modal Dialog Overlay", "Positioning", "Center `.dialog` (`data-testid='modal-box'`) inside `.overlay` (`display: flex; align-items: center; justify-content: center`).", `<div data-testid="overlay" class="overlay"><div data-testid="modal-box" class="dialog"><h3>Unlock All 500</h3><button>Continue</button></div></div>`, `.overlay{display:flex;align-items:center;justify-content:center;min-height:220px;background:rgba(0,0,0,0.65);border-radius:12px;}.dialog{padding:24px;border-radius:16px;background:#141424;color:#fff;border:1px solid #32324d;text-align:center;}button{margin-top:10px;padding:8px 18px;border-radius:999px;border:none;background:#7c3aed;color:#fff;}`],
  ["split-two-column-hero", "Two-Column Responsive Hero Grid", "CSS Grid", "Build 2-column `.hero` grid (`grid-template-columns: 1fr 1fr`) containing headline copy left and card right.", `<section data-testid="hero" class="hero"><div><h1>Learn Full-Stack</h1><p>Zero to Job Ready</p></div><div class="box">Poster</div></section>`, `.hero{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;padding:24px;background:#11111a;color:#fff;border-radius:14px;}.box{padding:30px;text-align:center;border-radius:12px;background:#4f46e5;font-weight:700;}`],
  ["custom-checkbox-pill", "Filter Chip Checkbox Pill UI", "Forms", "Create selectable tag pill label (`data-testid='chip-pill'`) wrapping `<input type='checkbox'>` and tag text.", `<label data-testid="chip-pill" class="chip"><input type="checkbox" checked /><span>JavaScript</span></label>`, `.chip{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;border:1px solid #7c3aed;background:rgba(124,58,237,0.15);color:#e9d5ff;font-size:13px;font-weight:600;cursor:pointer;}`],
  ["kpi-stat-card-row", "4-Card KPI Metrics Strip", "CSS Grid", "Arrange 4 `.kpi` stat tiles evenly in CSS Grid (`grid-template-columns: repeat(4, 1fr)`).", `<div data-testid="kpi-row" class="kpis"><div class="kpi"><strong>500+</strong><span>Problems</span></div><div class="kpi"><strong>20</strong><span>Free</span></div><div class="kpi"><strong>100%</strong><span>Browser</span></div><div class="kpi"><strong>₹0</strong><span>Cost</span></div></div>`, `.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;}.kpi{padding:14px;border-radius:12px;background:#141422;color:#fff;text-align:center;display:flex;flex-direction:column;gap:4px;}.kpi span{font-size:11px;color:#94a3b8;}`],
  ["toast-notification-banner", "Success Toast Notification Card", "Flexbox", "Build toast alert (`data-testid='toast'`) with left green accent border, message text, and Dismiss button.", `<div data-testid="toast" class="toast"><span>All tests passed!</span><button data-testid="dismiss-btn">×</button></div>`, `.toast{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-left:4px solid #10b981;border-radius:10px;background:#064e3b;color:#ecfdf5;max-width:340px;}button{background:transparent;border:none;color:#fff;font-size:18px;cursor:pointer;}`],
  ["search-bar-icon-input", "Inline Search Bar With Clear CTA", "Flexbox", "Build search container (`data-testid='search-box'`) flexing `<input type='search'>` (`flex: 1`) and `Search` button.", `<form data-testid="search-box" class="sbox"><input type="search" placeholder="Search problems..." /><button type="submit">Go</button></form>`, `.sbox{display:flex;gap:8px;padding:6px;border-radius:999px;background:#141422;border:1px solid #2e2e44;max-width:360px;}.sbox input{flex:1;background:transparent;border:none;color:#fff;padding:6px 10px;outline:none;}.sbox button{background:#7c3aed;color:#fff;border:none;padding:8px 16px;border-radius:999px;font-weight:600;}`],
  ["responsive-table-zebra", "Zebra-Striped Leaderboards Table", "Tables", "Build `<table data-testid='board-table'>` with `<thead>` and 3 `<tbody>` rows using `:nth-child(even)` striping.", `<table data-testid="board-table" class="tbl"><thead><tr><th>Rank</th><th>Learner</th><th>Solved</th></tr></thead><tbody><tr><td>1</td><td>Aarav</td><td>58</td></tr><tr><td>2</td><td>Diya</td><td>49</td></tr><tr><td>3</td><td>Kabir</td><td>41</td></tr></tbody></table>`, `.tbl{width:100%;border-collapse:collapse;background:#11111c;color:#fff;font-family:system-ui;border-radius:10px;overflow:hidden;}th,td{padding:10px 14px;text-align:left;font-size:13px;}thead{background:#1e1b4b;}tbody tr:nth-child(even){background:#181828;}`],
  ["gradient-cta-button", "Gradient Pill CTA With Hover Lift", "Transitions", "Create pill button (`data-testid='grad-btn'`) with linear-gradient background, `border-radius: 999px`, and transition.", `<button data-testid="grad-btn" class="gbtn">Explore Cohort →</button>`, `.gbtn{background:linear-gradient(135deg,#6366f1,#7c3aed);color:#fff;border:none;padding:12px 24px;border-radius:999px;font-weight:700;cursor:pointer;transition:transform .15s ease;}.gbtn:hover{transform:translateY(-2px);}`],
  ["quote-testimonial-card", "Mentor Testimonial Card With Left Accent", "Typography", "Render blockquote (`data-testid='quote-card'`) with styled quotation, author name, and role subtitle.", `<figure data-testid="quote-card" class="qcard"><blockquote>Practice daily beats passive watching.</blockquote><figcaption>Mohit Kumar · Mohit Decodes</figcaption></figure>`, `.qcard{margin:0;padding:20px;border-left:3px solid #7c3aed;background:#141422;color:#fff;border-radius:12px;max-width:360px;}blockquote{margin:0 0 8px;font-weight:600;font-size:16px;}figcaption{font-size:12px;color:#a78bfa;}`],
  ["masonry-tag-cloud", "Wrapping Topic Tag Cloud", "Flexbox", "Render `.cloud` (`display: flex; flex-wrap: wrap; gap: 8px`) with at least 6 topic pills.", `<div data-testid="tag-cloud" class="cloud"><span>React</span><span>Node.js</span><span>Next.js</span><span>Closures</span><span>Promises</span><span>DSA</span></div>`, `.cloud{display:flex;flex-wrap:wrap;gap:8px;max-width:340px;}.cloud span{padding:6px 12px;border-radius:999px;background:#1b1b2d;border:1px solid #2e2e4a;color:#e2e8f0;font-size:12px;font-weight:600;}`],
  ["circular-progress-ring", "Conic-Gradient Progress Donut Ring", "Modern CSS", "Build `.ring` (`border-radius: 50%`, `conic-gradient`) showing `75%` progress label (`data-testid='pct'`) in center.", `<div data-testid="progress-ring" class="ring"><span data-testid="pct">75%</span></div>`, `.ring{width:96px;height:96px;border-radius:50%;background:conic-gradient(#7c3aed 75%,#1e293b 0);display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;}.ring span{width:74px;height:74px;border-radius:50%;background:#0b0b12;display:flex;align-items:center;justify-content:center;}`],
  ["floating-action-fab", "Bottom-Right Floating Help Button", "Positioning", "Create fixed-style floating action button (`data-testid='fab'`) using `border-radius: 50%` and shadow.", `<button data-testid="fab" class="fab" aria-label="Help">?</button>`, `.fab{width:48px;height:48px;border-radius:50%;border:none;background:#7c3aed;color:#fff;font-size:20px;font-weight:700;box-shadow:0 12px 24px rgba(124,58,237,0.4);cursor:pointer;}`],
  ["empty-state-panel", "Clean Empty Search State Box", "Flexbox", "Render centered `.empty` state (`data-testid='empty-state'`) with heading, subtext, and Reset Filter CTA.", `<div data-testid="empty-state" class="empty"><h3>No matching problems</h3><p>Try clearing difficulty or company filters.</p><button>Reset Filters</button></div>`, `.empty{padding:28px;border:1px dashed #334155;border-radius:14px;text-align:center;color:#e2e8f0;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:340px;}button{padding:8px 14px;border-radius:999px;border:none;background:#7c3aed;color:#fff;font-weight:600;}`],
  ["split-login-banner", "Post-20 Unlock Feature Callout Strip", "Flexbox", "Build horizontal banner (`data-testid='unlock-bar'`) aligning text left and `Unlock Free` button right.", `<div data-testid="unlock-bar" class="ubar"><div><strong>20 Free Completed!</strong><span>Sign in to unlock 480 more problems</span></div><button>Unlock Free →</button></div>`, `.ubar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;border-radius:14px;background:linear-gradient(135deg,#1e1b4b,#312e81);color:#fff;}span{display:block;font-size:12px;color:#c7d2fe;}button{background:#fff;color:#1e1b4b;border:none;padding:8px 16px;border-radius:999px;font-weight:700;white-space:nowrap;}`],
  ["star-rating-row", "5-Star Review Rating Row", "Flexbox", "Render `.stars` row (`data-testid='star-row'`) with 5 star characters and numeric `4.9 / 5` label.", `<div data-testid="star-row" class="stars"><span class="on">★</span><span class="on">★</span><span class="on">★</span><span class="on">★</span><span class="on">★</span><strong>4.9 / 5</strong></div>`, `.stars{display:inline-flex;align-items:center;gap:4px;padding:8px 14px;border-radius:999px;background:#141422;color:#fff;}.on{color:#fbbf24;font-size:16px;}strong{margin-left:6px;font-size:13px;}`],
  ["newsletter-signup-card", "Inline Email Capture Strip", "Forms", "Build newsletter `<form data-testid='lead-form'>` with required email `<input type='email'>` and submit button.", `<form data-testid="lead-form" class="lform"><input type="email" required placeholder="you@gmail.com" /><button type="submit">Join Free</button></form>`, `.lform{display:flex;gap:8px;max-width:360px;background:#141422;padding:6px;border-radius:12px;border:1px solid #2e2e4a;}.lform input{flex:1;background:transparent;border:none;color:#fff;padding:8px;}.lform button{background:#7c3aed;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:600;}`],
  ["breadcrumb-trail-nav", "Semantic Aria Breadcrumb Trail", "Accessibility", "Build `<nav aria-label='Breadcrumb' data-testid='crumbs'>` with `<ol>` containing Home → Track → Problem.", `<nav aria-label="Breadcrumb" data-testid="crumbs"><ol class="crumbs"><li><a href="/">Home</a></li><li><a href="#js">JavaScript</a></li><li aria-current="page">Debounce</li></ol></nav>`, `.crumbs{display:flex;gap:8px;list-style:none;padding:0;margin:0;color:#94a3b8;font-size:13px;}.crumbs li+li:before{content:'/';margin-right:8px;color:#475569;}.crumbs a{color:#a78bfa;text-decoration:none;}`],
  ["sidebar-layout-grid", "Fixed-Width Sidebar + Fluid Workspace Grid", "CSS Grid", "Build `.workspace` (`display: grid; grid-template-columns: 200px 1fr`) containing `<aside>` and `<section>`.", `<div data-testid="workspace" class="ws"><aside>Sidebar</aside><section>Main Editor</section></div>`, `.ws{display:grid;grid-template-columns:160px 1fr;gap:12px;min-height:180px;color:#fff;}.ws aside,.ws section{padding:16px;border-radius:12px;background:#141422;}`],
  ["shortcut-kbd-hint", "Keyboard Shortcut Badge Bar", "Typography", "Render `<kbd data-testid='kbd-run'>Ctrl</kbd>` + `<kbd>Enter</kbd>` shortcut hint with crisp keycap border styling.", `<div data-testid="kbd-bar" class="kbar">Press <kbd data-testid="kbd-run">Ctrl</kbd> + <kbd>Enter</kbd> to Run</div>`, `.kbar{font-size:13px;color:#e2e8f0;background:#141422;padding:10px 14px;border-radius:10px;display:inline-flex;align-items:center;gap:6px;}kbd{padding:2px 7px;border-radius:6px;background:#1e293b;border:1px solid #475569;border-bottom-width:2px;font-family:monospace;font-size:12px;}`],
];

// Create 50 HTML/CSS problems total cleanly from baseHtmlSpecs (3) + uiComponentTemplates (10) + extraCssVariants (20) + 17 realistic responsive/CSS challenges
const extra17HtmlSpecs = [
  ["aspect-ratio-video-box", "16:9 Responsive Video Embed Container", "Modern CSS", "Wrap `iframe`/`div` inside `.ratio-box` using `aspect-ratio: 16 / 9`.", `<div data-testid="ratio-box" class="rbox"><span>16:9 Video Preview</span></div>`, `.rbox{width:100%;max-width:320px;aspect-ratio:16/9;background:#1e1b4b;color:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:700;}`],
  ["line-clamp-summary", "Two-Line Ellipsis Truncation Card", "Typography", "Use `-webkit-line-clamp: 2` on `.desc` (`data-testid='clamped-text'`) inside card.", `<div data-testid="clamp-card" class="ccard"><h4>Course Overview</h4><p data-testid="clamped-text" class="desc">Build production MERN, Next.js App Router, Redux Toolkit, GenAI with Node.js, and Agentic AI workflows in 72 live sessions.</p></div>`, `.ccard{max-width:300px;padding:16px;background:#141422;color:#fff;border-radius:12px;}.desc{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#cbd5e1;font-size:13px;margin:6px 0 0;}`],
  ["pill-segmented-tabs", "Segmented 2-Tab Payment Switcher CSS", "Flexbox", "Style `.tabs` container (`display: inline-flex; padding: 4px; border-radius: 12px`) with active & inactive buttons.", `<div data-testid="seg-tabs" class="tabs"><button class="active">Direct UPI QR</button><button>Razorpay Cards</button></div>`, `.tabs{display:inline-flex;gap:6px;padding:4px;border-radius:12px;background:#0f0f17;border:1px solid #26263b;}.tabs button{padding:8px 14px;border-radius:8px;border:none;background:transparent;color:#94a3b8;font-weight:600;cursor:pointer;}.tabs button.active{background:#7c3aed;color:#fff;}`],
  ["notification-bell-counter", "Notification Bell With Unread Count Pill", "Positioning", "Position `.count` badge (`position: absolute; top: -4px; right: -4px`) on notification button.", `<button data-testid="bell-btn" class="bell">🔔<span data-testid="unread" class="cnt">3</span></button>`, `.bell{position:relative;width:42px;height:42px;border-radius:12px;background:#141422;border:1px solid #2c2c44;color:#fff;font-size:18px;cursor:pointer;}.cnt{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;border-radius:999px;background:#ef4444;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;}`],
  ["scroll-snap-carousel", "Horizontal CSS Scroll-Snap Strip", "Modern CSS", "Build `.track` (`display: flex; overflow-x: auto; scroll-snap-type: x mandatory`) with 4 `.slide` cards.", `<div data-testid="snap-track" class="track"><div class="slide">Month 1</div><div class="slide">Month 2</div><div class="slide">Month 3</div><div class="slide">Month 4</div></div>`, `.track{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;max-width:340px;padding-bottom:6px;}.slide{flex:0 0 180px;scroll-snap-align:start;padding:24px;border-radius:12px;background:#1b1b2d;color:#fff;font-weight:700;text-align:center;}`],
  ["form-validation-states", "Valid vs Invalid Input Focus Ring Styling", "Forms", "Style `<input data-testid='email-in' type='email' required>` with crisp focus & error states.", `<form data-testid="val-form" class="vform"><label>Email ID<input data-testid="email-in" type="email" required value="user@mohitdecodes.in" /></label></form>`, `.vform{max-width:300px;color:#fff;font-size:13px;}.vform input{display:block;width:100%;margin-top:6px;padding:9px 12px;border-radius:8px;border:1px solid #334155;background:#0f0f17;color:#fff;box-sizing:border-box;}.vform input:valid{border-color:#10b981;}`],
  ["timeline-vertical-steps", "Vertical Roadmap Milestone Timeline", "Layout", "Create `.timeline` (`border-left: 2px solid #7c3aed`) listing 3 phase milestones.", `<ol data-testid="timeline" class="tl"><li><strong>Week 1</strong> HTML, CSS & Git</li><li><strong>Week 3</strong> JavaScript & DOM</li><li><strong>Week 6</strong> React & Next.js</li></ol>`, `.tl{list-style:none;padding:0 0 0 18px;margin:0;border-left:2px solid #7c3aed;display:grid;gap:14px;color:#e2e8f0;font-size:13px;}.tl strong{color:#a78bfa;display:block;}`],
  ["dual-split-badge", "Left/Right Split Version Tag Pill", "Flexbox", "Render split pill (`data-testid='split-pill'`) showing `DJANGO` left and `v6.1` right.", `<div data-testid="split-pill" class="spill"><span class="l">DJANGO</span><span class="r">v6.1</span></div>`, `.spill{display:inline-flex;border-radius:8px;overflow:hidden;border:1px solid #2e2e48;font-family:monospace;font-size:12px;font-weight:700;}.l{background:#141422;color:#e2e8f0;padding:4px 10px;}.r{background:#10b981;color:#052e16;padding:4px 10px;}`],
  ["card-hover-reveal-cta", "Hover Reveal Action Card", "Transitions", "Build `.rcard` revealing `.action` cleanly on hover/focus without layout shift.", `<div data-testid="reveal-card" class="rcard"><h4>Two Sum</h4><p>Easy · Hashing</p><span class="action">Solve Problem →</span></div>`, `.rcard{padding:16px;border-radius:12px;background:#141422;border:1px solid #26263b;color:#fff;max-width:260px;cursor:pointer;transition:border-color .2s;}.rcard:hover{border-color:#7c3aed;}.action{color:#a78bfa;font-size:12px;font-weight:700;display:block;margin-top:8px;}`],
  ["responsive-avatar-header", "Author Profile Card With Verified Check", "Flexbox", "Render mentor bio header (`data-testid='author-header'`) with square avatar, name, and role subtitle.", `<div data-testid="author-header" class="ahdr"><div class="av">MK</div><div><strong>Mohit Kumar</strong><span>Technical Lead / Trainer</span></div></div>`, `.ahdr{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:14px;background:#141422;color:#fff;max-width:300px;}.av{width:44px;height:44px;border-radius:12px;background:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:800;}.ahdr span{display:block;font-size:12px;color:#94a3b8;}`],
  ["countdown-timer-boxes", "4-Box Cohort Launch Countdown Grid", "CSS Grid", "Build `.cdown` (`display: grid; grid-template-columns: repeat(4, 1fr)`) showing Days, Hrs, Mins, Secs.", `<div data-testid="countdown" class="cdown"><div class="unit"><b>26</b><span>Days</span></div><div class="unit"><b>14</b><span>Hrs</span></div><div class="unit"><b>08</b><span>Mins</span></div><div class="unit"><b>42</b><span>Secs</span></div></div>`, `.cdown{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:280px;}.unit{padding:10px;border-radius:10px;background:#141422;border:1px solid #2c2c44;color:#fff;text-align:center;}.unit b{display:block;font-size:18px;}.unit span{font-size:10px;color:#94a3b8;text-transform:uppercase;}`],
  ["sticky-table-header", "Scrollable Container With Sticky Table Header", "Tables", "Put `<table data-testid='sticky-tbl'>` inside fixed-height scroll container with `th { position: sticky; top: 0 }`.", `<div class="scrl"><table data-testid="sticky-tbl"><thead><tr><th>#</th><th>Problem</th></tr></thead><tbody><tr><td>1</td><td>Debounce</td></tr><tr><td>2</td><td>Two Sum</td></tr><tr><td>3</td><td>LRU Cache</td></tr><tr><td>4</td><td>Counter</td></tr></tbody></table></div>`, `.scrl{max-height:140px;overflow:auto;border:1px solid #26263b;border-radius:10px;background:#11111c;color:#fff;}table{width:100%;border-collapse:collapse;}th,td{padding:8px 12px;text-align:left;font-size:13px;}th{position:sticky;top:0;background:#1e1b4b;}`],
  ["banner-ribbon-diagonal", "Corner Discount Ribbon Tag", "Positioning", "Add `.ribbon` inside `position: relative; overflow: hidden` card corner.", `<div data-testid="offer-card" class="ocard"><span data-testid="ribbon" class="rib">FREE</span><h3>Top 500 Python PDF</h3></div>`, `.ocard{position:relative;overflow:hidden;padding:24px;border-radius:14px;background:#141422;color:#fff;max-width:280px;}.rib{position:absolute;top:12px;right:-28px;transform:rotate(45deg);background:#10b981;color:#052e16;font-weight:800;font-size:10px;padding:4px 32px;}`],
  ["divider-with-text", "Horizontal Divider With Centered 'OR' Label", "Flexbox", "Use `display: flex; align-items: center` with `::before` and `::after` flex lines around `OR`.", `<div data-testid="or-divider" class="ordiv"><span>OR CONTINUE WITH</span></div>`, `.ordiv{display:flex;align-items:center;gap:10px;color:#94a3b8;font-size:11px;font-weight:700;}.ordiv:before,.ordiv:after{content:'';flex:1;height:1px;background:#2e2e44;}`],
  ["accessible-skip-link", "Keyboard Skip-to-Content Accessibility Link", "Accessibility", "Add `<a data-testid='skip-link' href='#main' class='skip'>Skip to content</a>` that stays focusable cleanly.", `<a data-testid="skip-link" href="#main" class="skip">Skip to content</a><main id="main">Practice Editor Ready</main>`, `.skip{display:inline-block;padding:8px 14px;background:#7c3aed;color:#fff;border-radius:8px;text-decoration:none;font-weight:600;margin-bottom:10px;}main{padding:14px;background:#141422;color:#fff;border-radius:10px;}`],
  ["responsive-two-button-group", "Equal-Width Mobile Button Pair", "Flexbox", "Create `.btngrp` (`display: flex; gap: 10px`) with `flex: 1` primary & secondary buttons.", `<div data-testid="btn-pair" class="btngrp"><button class="sec">Reset</button><button class="pri">Run Tests</button></div>`, `.btngrp{display:flex;gap:10px;max-width:320px;}.btngrp button{flex:1;padding:10px;border-radius:10px;border:none;font-weight:700;cursor:pointer;}.sec{background:#1e293b;color:#fff;}.pri{background:#7c3aed;color:#fff;}`],
  ["kbd-command-palette-row", "Command Palette Result Row Highlight", "Flexbox", "Render `.cmd-row` item with title left and type badge right cleanly aligned.", `<div data-testid="cmd-row" class="crow"><div><strong>Premium Course</strong><small>Live 6-Month Cohort</small></div><span>Page →</span></div>`, `.crow{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:#18182a;border:1px solid #7c3aed;color:#fff;max-width:340px;}.crow small{display:block;color:#94a3b8;font-size:11px;}.crow span{font-size:12px;color:#a78bfa;font-weight:700;}`],
];

function wrapSimpleHtmlProblem([slug, title, tag, summary, htmlStr, cssStr]) {
  const firstTestIdMatch = /data-testid="([^"]+)"/.exec(htmlStr);
  const tid = firstTestIdMatch ? firstTestIdMatch[1] : null;
  const tests = tid
    ? [
        {
          label: `Renders [data-testid="${tid}"] container cleanly`,
          code: `return Boolean(doc.querySelector('[data-testid="${tid}"]'));`,
        },
        {
          label: "Contains visible content and styled CSS rules",
          code: `const el = doc.querySelector('[data-testid="${tid}"]'); return Boolean(el) && el.textContent.trim().length > 0 && doc.querySelectorAll('style').length >= 1;`,
        },
      ]
    : [
        {
          label: "Renders semantic HTML structure cleanly",
          code: `return doc.body.children.length >= 1;`,
        },
      ];
  return makeHtmlCss([
    slug,
    title,
    "Easy",
    ["Paytm", "Swiggy", "HCL"],
    [tag],
    summary,
    {
      starter: `<!-- Implement ${title} -->\n<div${tid ? ` data-testid="${tid}"` : ""}></div>`,
      solution: htmlStr,
    },
    {
      starter: `/* Write your CSS styles here */\n`,
      solution: cssStr,
    },
    ["Inspect the solution tab or preview box to check exact flex/grid spacing.", "Ensure required `data-testid` attributes stay attached."],
    tests,
  ]);
}

export const htmlCssProblems = [
  ...baseHtmlSpecs.map(makeHtmlCss),
  ...[...uiComponentTemplates, ...extraCssVariants, ...extra17HtmlSpecs].map(wrapSimpleHtmlProblem),
];
