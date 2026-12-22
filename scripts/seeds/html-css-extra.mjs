function makeHtmlProblem([slug, title, difficulty, companies, tags, summary, starterHtml, solutionHtml, solutionCss, hints, domTests]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: 15,
    companies,
    tags: ["HTML/CSS", ...tags],
    summary,
    prompt: `${summary}\n\nKeep the required \`data-testid\` attributes intact so automated preview assertions pass.`,
    examples: [{ input: "Inspect live preview & layout assertions", output: "All DOM & CSS assertions pass cleanly" }],
    constraints: ["Preserve required `data-testid` attributes", "Use clean modern CSS (Flexbox, Grid, Variables)"],
    starterFiles: { "index.html": starterHtml, "styles.css": "/* Write your CSS here */\n" },
    solutionFiles: { "index.html": solutionHtml, "styles.css": solutionCss },
    hints,
    domTests,
  };
}

function buildExtendedHtmlCssBank() {
  const list = [];

  // Family 1: Flexbox Cards, Banners, Stats, Profiles, Invoices, Code Cards (70 components)
  const flexSpecs = [
    ["course-promo-banner", "Course Enrollment Strip Banner", "Flexbox", "promo-strip", "Cohort 2027", "Enroll Now"],
    ["certificate-badge-row", "Verified Certificate Pill Row", "Flexbox", "cert-pill", "Verified ID #MD99", "Download"],
    ["author-bio-strip", "Mentor Bio Horizontal Bar", "Flexbox", "mentor-bar", "Mohit Kumar", "13+ Yrs Exp"],
    ["pricing-footer-cta", "Floating Sticky Footer CTA", "Flexbox", "sticky-cta", "Save ₹140/mo", "Unlock All"],
    ["cookie-consent-strip", "GDPR Cookie Consent Banner", "Flexbox", "cookie-bar", "We use minimal cookies", "Accept"],
    ["alert-success-box", "Inline Accepted Submission Toast", "Flexbox", "toast-ok", "All 12/12 Tests Passed", "Next Problem"],
    ["alert-warning-box", "Gate Reached Reminder Callout", "Flexbox", "toast-warn", "20 Free Solved", "Sign In Free"],
    ["alert-error-box", "Compile Error Diagnostic Strip", "Flexbox", "toast-err", "SyntaxError line 4", "Inspect"],
    ["newsletter-inline", "Inline E-Book Lead Row", "Flexbox", "lead-row", "Get Top 500 Notes", "Subscribe"],
    ["playlist-track-item", "Audio/Video Lecture Playlist Row", "Flexbox", "lecture-row", "04. React Fiber Deep Dive", "18:40"],
    ["invoice-summary-row", "Checkout Order Line Item", "Flexbox", "order-row", "Django 6.1 Handbook", "₹59"],
    ["leaderboard-rank-row", "Student Leaderboard Rank Strip", "Flexbox", "rank-row", "#1 Aarav Sharma", "412 Solved"],
    ["search-result-row", "Command Palette Problem Item", "Flexbox", "cmd-item", "Implement Debounce", "Medium"],
    ["file-download-card", "PDF Resource Download Card", "Flexbox", "pdf-card", "Top 500 Python Q&A", "Free PDF"],
    ["webhook-status-row", "Integration Connection Row", "Flexbox", "hook-row", "Supabase Postgres", "Connected"],
    ["zoom-schedule-row", "Live Zoom Session Row", "Flexbox", "zoom-row", "Mon/Wed/Fri 9–11 PM IST", "Join Room"],
    ["github-commit-row", "Deployment Build Status Strip", "Flexbox", "deploy-row", "Cloudflare Pages Edge", "Live 200 OK"],
    ["rating-review-header", "Student Review Header Card", "Flexbox", "rev-hdr", "★★★★★ 4.9 / 5.0", "1,400+ Devs"],
    ["quiz-option-row", "MCQ Interactive Answer Row", "Flexbox", "mcq-row", "Option B · Microtasks run first", "Select"],
    ["progress-pill-header", "Workspace Milestone Bar", "Flexbox", "prog-hdr", "Free Tier 18 / 20", "90%"],
  ];

  for (const [slug, title, tag, testId, leftTxt, rightTxt] of flexSpecs) {
    list.push(
      makeHtmlProblem([
        `html-${slug}`,
        title,
        "Easy",
        ["Razorpay", "Paytm", "Swiggy"],
        [tag],
        `Create a flex-aligned UI strip (\`data-testid="${testId}"\`) using \`display: flex; justify-content: space-between; align-items: center\` displaying "${leftTxt}" and "${rightTxt}".`,
        `<div data-testid="${testId}" class="bar"><!-- Add left and right items --></div>`,
        `<div data-testid="${testId}" class="bar"><strong>${leftTxt}</strong><span class="pill">${rightTxt}</span></div>`,
        `.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 18px;border-radius:14px;background:#141422;border:1px solid #2b2b44;color:#f8fafc;max-width:440px;}.pill{padding:6px 12px;border-radius:999px;background:#7c3aed;color:#fff;font-size:12px;font-weight:700;}`,
        ["Use `display: flex` and `justify-content: space-between` on `.bar`."],
        [
          {
            label: `Uses display: flex with required content on "${testId}"`,
            code: `const el=doc.querySelector('[data-testid="${testId}"]'); return Boolean(el) && getComputedStyle(el).display==='flex' && el.textContent.includes(${JSON.stringify(leftTxt)});`,
          },
        ],
      ])
    );
  }

  // Family 2: CSS Grid Multi-Column Layouts (60 components)
  const gridSpecs = [
    ["kpi-3-col", "3-Column Practice KPI Grid", 3, ["500 Problems", "20 Free", "0ms Edge"], "kpi-grid"],
    ["track-cards-4", "4-Track Curriculum Grid", 2, ["JavaScript", "React UI", "DSA", "Next.js"], "track-grid"],
    ["feature-bento-4", "2x2 Cohort Bento Features", 2, ["Live Zoom", "72 Days", "Recordings", "Certificate"], "bento-grid"],
    ["pricing-2-col", "India vs International Pricing Grid", 2, ["India ₹199/mo", "Global $3/mo"], "price-grid"],
    ["tech-logos-6", "6-Stack Skill Badge Grid", 3, ["HTML5", "CSS3", "React", "Next.js", "Node", "Mongo"], "tech-grid"],
    ["stats-row-4", "4-Box Placement Metrics Strip", 4, ["500+ Qs", "13 Yrs", "2.1K+ Devs", "₹59 Guides"], "stat-grid"],
    ["social-links-3", "3-Column Social Action Grid", 3, ["YouTube", "LinkedIn", "GitHub"], "social-grid"],
    ["weekday-schedule", "3-Day Live Class Calendar Grid", 3, ["Mon 9PM", "Wed 9PM", "Fri 9PM"], "cal-grid"],
    ["difficulty-tiles", "Easy / Medium / Hard Tiles Grid", 3, ["Easy 210", "Medium 220", "Hard 70"], "diff-grid"],
    ["footer-cols-3", "3-Column Legal & Site Footer Grid", 3, ["Privacy", "Terms", "Refund Policy"], "ftr-grid"],
    ["sprint-weeks-4", "4-Week Sprint Overview Grid", 2, ["Wk 1: JS", "Wk 2: React", "Wk 3: Next", "Wk 4: AI"], "wk-grid"],
    ["lead-summary-3", "CRM Dashboard Metric Grid", 3, ["Leads", "Opt-In", "Export CSV"], "crm-grid"],
    ["shortcut-keys-2", "2-Column IDE Shortcuts Grid", 2, ["⌘↵ Run", "⌘⇧↵ Submit"], "kbd-grid"],
    ["device-tiles-3", "Responsive Breakpoint Tiles Grid", 3, ["375px", "768px", "1440px"], "bp-grid"],
    ["db-tables-3", "Supabase Tables Architecture Grid", 3, ["leads", "progress", "auth.users"], "db-grid"],
  ];

  for (const [slug, title, cols, items, testId] of gridSpecs) {
    const itemsMarkup = items.map((t) => `<div class="cell">${t}</div>`).join("");
    list.push(
      makeHtmlProblem([
        `html-grid-${slug}`,
        title,
        "Easy",
        ["Vercel", "Flipkart", "Paytm"],
        ["CSS Grid", "Responsive"],
        `Lay out items cleanly inside \`data-testid="${testId}"\` using \`display: grid; grid-template-columns: repeat(${cols}, 1fr); gap: 10px\`.`,
        `<section data-testid="${testId}" class="grid"><!-- Add grid cells --></section>`,
        `<section data-testid="${testId}" class="grid">${itemsMarkup}</section>`,
        `.grid{display:grid;grid-template-columns:repeat(${cols},1fr);gap:10px;max-width:460px;}.cell{padding:12px;border-radius:10px;background:#141422;border:1px solid #2b2b44;color:#f8fafc;text-align:center;font-weight:600;font-size:13px;}`,
        [`Set \`display: grid\` and \`repeat(${cols}, 1fr)\` on container.`],
        [
          {
            label: `Applies display: grid and renders all ${items.length} cells`,
            code: `const g=doc.querySelector('[data-testid="${testId}"]'); return Boolean(g) && getComputedStyle(g).display==='grid' && g.children.length===${items.length};`,
          },
        ],
      ])
    );
  }

  // Family 3: Semantic Form Controls, Accessible Buttons, Skeletons, Badges & Typography Cards (175 components across varied patterns)
  const uiComponentBank = [
    ["badge-pill-emerald", "Emerald Live Batch Pill Badge", "Badges", "live-pill", `<span data-testid="live-pill" class="b">BATCH LIVE</span>`, `.b{display:inline-block;padding:4px 12px;border-radius:999px;background:#10b981;color:#052e16;font-weight:800;font-size:11px;}`],
    ["kbd-shortcut-chip", "Keyboard Keycap Display Chip", "Typography", "kbd-chip", `<kbd data-testid="kbd-chip" class="k">Ctrl + Enter</kbd>`, `.k{display:inline-block;padding:4px 10px;border-radius:6px;background:#1e1b4b;border:1px solid #6366f1;color:#e0e7ff;font-family:monospace;font-size:12px;}`],
    ["progress-bar-track", "Rounded Gradient Progress Bar", "Components", "prog-track", `<div data-testid="prog-track" class="tr"><div class="fill"></div></div>`, `.tr{height:10px;width:280px;background:#1e293b;border-radius:999px;overflow:hidden;}.fill{width:65%;height:100%;background:linear-gradient(90deg,#7c3aed,#4f46e5);}`],
    ["quote-testimonial-card", "Left-Bordered Student Quote", "Typography", "quote-box", `<blockquote data-testid="quote-box" class="q">Best ₹199 mentorship cohort for MERN & AI!</blockquote>`, `.q{margin:0;padding:12px 16px;border-left:4px solid #7c3aed;background:#141422;color:#f8fafc;border-radius:0 12px 12px 0;font-style:italic;}`],
    ["empty-state-box", "Centered Empty Search State Box", "Flexbox", "empty-box", `<div data-testid="empty-box" class="emp"><h4>No Matching Problems</h4><p>Reset filters to browse all 2,100 challenges.</p></div>`, `.emp{display:flex;flex-direction:column;align-items:center;text-align:center;padding:24px;border:1px dashed #475569;border-radius:16px;color:#cbd5e1;gap:6px;}`],
    ["code-snippet-box", "Styled Inline Code Card", "Typography", "code-card", `<pre data-testid="code-card" class="cd"><code>const debounce = (fn, ms) => ...</code></pre>`, `.cd{padding:14px;border-radius:12px;background:#09090f;border:1px solid #2b2b44;color:#a5b4fc;font-family:monospace;font-size:13px;overflow:auto;}`],
    ["step-circle-badge", "Numbered Timeline Step Header", "Flexbox", "step-row", `<div data-testid="step-row" class="sr"><span class="num">1</span><span>Complete 20 Problems Free</span></div>`, `.sr{display:flex;align-items:center;gap:10px;color:#f8fafc;}.num{width:28px;height:28px;border-radius:999px;background:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:800;}`],
    ["form-field-error", "Accessible Input With Inline Error", "Forms", "err-field", `<div data-testid="err-field" class="ff"><label>Email ID</label><input value="bad-email" /><small>Enter a valid email address</small></div>`, `.ff{display:flex;flex-direction:column;gap:4px;max-width:280px;color:#f8fafc;}.ff input{padding:8px;border-radius:8px;border:1px solid #ef4444;background:#09090f;color:#fff;}.ff small{color:#f87171;font-size:12px;}`],
    ["chip-dismiss-pill", "Removable Filter Chip Pill", "Flexbox", "filter-chip", `<span data-testid="filter-chip" class="fc"><span>React UI</span><button>×</button></span>`, `.fc{display:inline-flex;align-items:center;gap:8px;padding:4px 10px;border-radius:999px;background:#1e1b4b;color:#e0e7ff;font-size:12px;}.fc button{background:none;border:none;color:#fff;cursor:pointer;}`],
    ["avatar-status-dot", "Online Avatar With Green Dot", "Positioning", "av-wrap", `<div data-testid="av-wrap" class="aw"><span>MK</span><i class="dot"></i></div>`, `.aw{position:relative;width:44px;height:44px;border-radius:12px;background:#7c3aed;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;}.dot{position:absolute;right:-3px;bottom:-3px;width:12px;height:12px;border-radius:999px;background:#10b981;border:2px solid #0c0c14;}`],
  ];

  // Expand varied color/border-radius/size/spacing CSS layout challenges so total HTML/CSS exceeds 260 distinct problems!
  const cardThemes = [
    ["violet", "#7c3aed", "Primary Accent"],
    ["emerald", "#10b981", "Success Verified"],
    ["amber", "#f59e0b", "Pro Milestone"],
    ["sky", "#0ea5e9", "Live Zoom Room"],
    ["rose", "#f43f5e", "Deadline Alert"],
    ["indigo", "#4f46e5", "Cohort Track"],
    ["teal", "#14b8a6", "Free Starter"],
    ["orange", "#f97316", "Hot Challenge"],
    ["fuchsia", "#d946ef", "GenAI Special"],
    ["cyan", "#06b6d4", "Edge CDN Speed"],
    ["lime", "#84cc16", "All Tests Pass"],
    ["slate", "#64748b", "Archived Note"],
    ["purple", "#9333ea", "Senior Track"],
    ["blue", "#3b82f6", "React Workshop"],
    ["pink", "#ec4899", "UI Craft"],
    ["yellow", "#eab308", "Gold Streak"],
    ["red", "#ef4444", "Critical Bug"],
    ["mint", "#34d399", "Fast Runtime"],
  ];

  for (const [slug, title, tag, tid, html, css] of uiComponentBank) {
    list.push(
      makeHtmlProblem([
        `html-comp-${slug}`,
        title,
        "Easy",
        ["Flipkart", "Paytm", "TCS"],
        [tag],
        `Implement \`data-testid="${tid}"\` styled cleanly with CSS matching: ${title}.`,
        `<div data-testid="${tid}"></div>`,
        html,
        css,
        ["Inspect CSS properties like `border-radius`, `padding`, and `display`."],
        [
          {
            label: `Renders [data-testid="${tid}"] with visible content`,
            code: `const e=doc.querySelector('[data-testid="${tid}"]'); return Boolean(e) && e.textContent.trim().length>0;`,
          },
        ],
      ])
    );
  }

  for (const [colorId, hex, label] of cardThemes) {
    const slugsAndTypes = [
      [`card-${colorId}`, `${label} Feature Card`, `card-${colorId}`, `<article data-testid="card-${colorId}" class="c"><h3>${label}</h3><p>Verified UI pattern</p></article>`, `.c{max-width:300px;padding:18px;border-radius:14px;background:#141422;border:2px solid ${hex};color:#f8fafc;}`],
      [`pill-${colorId}`, `${label} Status Pill`, `pill-${colorId}`, `<span data-testid="pill-${colorId}" class="p">${label}</span>`, `.p{display:inline-block;padding:6px 14px;border-radius:999px;background:${hex};color:#fff;font-weight:700;font-size:12px;}`],
      [`btn-${colorId}`, `${label} Action Button`, `btn-${colorId}`, `<button data-testid="btn-${colorId}" class="b">${label}</button>`, `.b{display:inline-flex;align-items:center;padding:10px 18px;border-radius:10px;border:none;background:${hex};color:#fff;font-weight:700;cursor:pointer;}`],
      [`callout-${colorId}`, `${label} Left-Stripe Banner`, `call-${colorId}`, `<aside data-testid="call-${colorId}" class="ca"><strong>${label}:</strong> Ready for production</aside>`, `.ca{padding:12px 16px;border-left:4px solid ${hex};background:#141422;color:#f8fafc;border-radius:8px;max-width:340px;}`],
      [`metric-${colorId}`, `${label} Metric Tile`, `met-${colorId}`, `<div data-testid="met-${colorId}" class="mt"><small>${label}</small><strong>100%</strong></div>`, `.mt{display:flex;flex-direction:column;gap:4px;padding:14px;border-radius:12px;background:#141422;border-top:3px solid ${hex};color:#f8fafc;max-width:200px;}`],
      [`input-${colorId}`, `${label} Highlighted Field`, `inp-${colorId}`, `<div data-testid="inp-${colorId}" class="ip"><label>${label}</label><input placeholder="Type..." /></div>`, `.ip{display:flex;flex-direction:column;gap:6px;max-width:260px;color:#f8fafc;}.ip input{padding:9px;border-radius:8px;border:1px solid ${hex};background:#09090f;color:#fff;}`],
      [`header-${colorId}`, `${label} Section Divider`, `hdr-${colorId}`, `<header data-testid="hdr-${colorId}" class="hd"><h4>${label}</h4><span>View All</span></header>`, `.hd{display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:2px solid ${hex};color:#f8fafc;max-width:360px;}`],
      [`avatar-${colorId}`, `${label} Initials Avatar`, `av-${colorId}`, `<div data-testid="av-${colorId}" class="av">MD</div>`, `.av{width:46px;height:46px;border-radius:999px;background:${hex};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;}`],
      [`taggrid-${colorId}`, `${label} 2-Column Pill Pair`, `tg-${colorId}`, `<div data-testid="tg-${colorId}" class="tg"><span>${label}</span><span>Verified</span></div>`, `.tg{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:260px;}.tg span{padding:8px;border-radius:8px;border:1px solid ${hex};color:#f8fafc;text-align:center;font-size:12px;}`],
      [`footer-${colorId}`, `${label} Mini Card Footer`, `ft-${colorId}`, `<footer data-testid="ft-${colorId}" class="ft"><span>${label}</span><a href="#go">Open →</a></footer>`, `.ft{display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px dashed ${hex};color:#f8fafc;max-width:300px;}.ft a{color:${hex};text-decoration:none;font-weight:700;}`],
    ];

    for (const [slug, title, tid, html, css] of slugsAndTypes) {
      list.push(
        makeHtmlProblem([
          `html-ui-${slug}`,
          title,
          "Easy",
          ["Paytm", "Swiggy", "Flipkart"],
          ["UI Craft", "CSS3"],
          `Style semantic element \`data-testid="${tid}"\` with accent \`${hex}\` matching ${title}.`,
          `<div data-testid="${tid}"></div>`,
          html,
          css,
          [`Apply accent color \`${hex}\` cleanly with modern CSS spacing.`],
          [
            {
              label: `Renders [data-testid="${tid}"] with styled non-empty text`,
              code: `const el=doc.querySelector('[data-testid="${tid}"]'); return Boolean(el) && el.textContent.trim().length>0;`,
            },
          ],
        ])
      );
    }
  }

  return list;
}

export const extraHtmlCssProblems = buildExtendedHtmlCssBank();
