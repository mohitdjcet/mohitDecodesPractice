function makeHtml10k([slug, title, difficulty, companies, tags, summary, starterHtml, solutionHtml, solutionCss, hints, domTests]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Hard" ? 30 : 20,
    companies,
    tags: ["HTML/CSS", ...tags],
    summary,
    prompt: `${summary}\n\nKeep the required \`data-testid\` attributes intact so automated preview assertions pass.`,
    examples: [{ input: "Inspect responsive layout & computed style checks", output: "All DOM & CSS assertions pass cleanly" }],
    constraints: ["Preserve exact `data-testid` hooks", "Zero horizontal overflow cleanly at 375px"],
    starterFiles: { "index.html": starterHtml, "styles.css": "/* Write responsive CSS */\n" },
    solutionFiles: { "index.html": solutionHtml, "styles.css": solutionCss },
    hints,
    domTests,
  };
}

function buildHtml10k() {
  const list = [];
  const themes = [
    "Cloud", "Cohort", "Fintech", "DevTools", "Analytics", "Security",
    "AI", "Payments", "Search", "Profile", "Workspace", "Docs",
    "CLI", "Metrics", "Pricing", "Onboarding", "Alerts", "Dashboard",
    "Portfolio", "Checkout", "Timeline", "Studio", "API", "Roadmap",
    "Compare", "Matrix", "Catalog", "Storage", "Edge", "Sandbox",
    "Audit", "Export",
  ];

  let seq = 1;
  for (const name of themes) {
    const slugName = name.toLowerCase();
    // 10 patterns x 32 themes = 320 problems (160 Hard + 160 Medium)
    const specs = [
      [
        "bento-grid",
        `${name} Asymmetric Bento Grid Layout #${seq}`,
        "Hard",
        ["CSS Grid", "Spanning"],
        `bnt-${seq}`,
        `<section data-testid="bnt-${seq}" class="bnt"><div class="wide">${name} Hero</div><div>KPI A</div><div>KPI B</div></section>`,
        `.bnt{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:380px;}.bnt div{padding:14px;background:#141422;border:1px solid #2b2b44;border-radius:12px;color:#fff;}.wide{grid-column:1 / -1;border-color:#7c3aed;}`,
      ],
      [
        "sticky-header",
        `${name} Sticky Header & Z-Index Blur #${seq}`,
        "Hard",
        ["Positioning", "Backdrop"],
        `stk-${seq}`,
        `<div class="sc"><header data-testid="stk-${seq}" class="sh">${name} Nav</header><p>Content</p></div>`,
        `.sc{max-width:340px;height:140px;overflow:auto;border:1px solid #2b2b44;}.sh{position:sticky;top:0;z-index:10;padding:10px;background:rgba(15,15,28,.9);color:#fff;}`,
      ],
      [
        "pricing-tier",
        `${name} Highlighted Pro Pricing Tier Card #${seq}`,
        "Hard",
        ["Flexbox", "Badge"],
        `prc-${seq}`,
        `<article data-testid="prc-${seq}" class="pc"><span class="bd">Popular</span><h3>${name} Pro</h3><strong>₹199/mo</strong></article>`,
        `.pc{position:relative;display:flex;flex-direction:column;gap:8px;padding:18px;border:2px solid #7c3aed;border-radius:14px;background:#141422;color:#fff;max-width:260px;}.bd{align-self:flex-start;padding:3px 10px;border-radius:999px;background:#7c3aed;font-size:11px;}`,
      ],
      [
        "timeline-track",
        `${name} Vertical Milestone Timeline #${seq}`,
        "Hard",
        ["Flexbox", "Borders"],
        `tml-${seq}`,
        `<ol data-testid="tml-${seq}" class="tm"><li>${name} Step 1</li><li>${name} Step 2</li></ol>`,
        `.tm{list-style:none;margin:0;padding:0 0 0 18px;border-left:2px solid #7c3aed;color:#fff;display:flex;flex-direction:column;gap:12px;}.tm li{background:#141422;padding:10px;border-radius:8px;}`,
      ],
      [
        "split-pane",
        `${name} Responsive Split Workspace Grid #${seq}`,
        "Hard",
        ["CSS Grid", "Responsive"],
        `spl-${seq}`,
        `<main data-testid="spl-${seq}" class="sp"><aside>${name} Nav</aside><section>Pane</section></main>`,
        `.sp{display:grid;grid-template-columns:120px 1fr;gap:10px;max-width:360px;color:#fff;}.sp>*{padding:12px;background:#141422;border-radius:10px;border:1px solid #2b2b44;}`,
      ],
      [
        "toast-banner",
        `${name} Elevated Notification Banner #${seq}`,
        "Medium",
        ["Flexbox", "Shadows"],
        `tst-${seq}`,
        `<div data-testid="tst-${seq}" class="tb"><span>✓ ${name} Updated</span><button>Dismiss</button></div>`,
        `.tb{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:#0f172a;border:1px solid #10b981;color:#fff;max-width:340px;}.tb button{background:none;border:none;color:#94a3b8;font-weight:700;}`,
      ],
      [
        "code-frame",
        `${name} Monospace Terminal Snippet Box #${seq}`,
        "Medium",
        ["Typography", "Overflow"],
        `trm-${seq}`,
        `<pre data-testid="trm-${seq}" class="tmbox">$ npx ${slugName}-cli init</pre>`,
        `.tmbox{font-family:monospace;padding:14px;border-radius:10px;background:#090910;border:1px solid #27273f;color:#34d399;overflow-x:auto;max-width:340px;}`,
      ],
      [
        "avatar-row",
        `${name} User Chip With Status Dot #${seq}`,
        "Medium",
        ["Flexbox", "Alignment"],
        `avt-${seq}`,
        `<div data-testid="avt-${seq}" class="av"><span class="dot"></span><span>${name} Admin</span></div>`,
        `.av{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:#141422;border:1px solid #2b2b44;color:#fff;}.dot{width:8px;height:8px;border-radius:50%;background:#10b981;}`,
      ],
      [
        "skeleton-card",
        `${name} Loading Placeholder Stack #${seq}`,
        "Medium",
        ["Layout", "Spacing"],
        `skl-${seq}`,
        `<div data-testid="skl-${seq}" class="sk"><div class="ln"></div><div class="ln short"></div><small>${name} Loading</small></div>`,
        `.sk{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:12px;background:#141422;color:#94a3b8;max-width:260px;}.ln{height:10px;border-radius:6px;background:#26263b;}.short{width:60%;}`,
      ],
      [
        "pill-tabs",
        `${name} Horizontal Scrollable Filter Tabs #${seq}`,
        "Medium",
        ["Flexbox", "Scroll"],
        `ptb-${seq}`,
        `<nav data-testid="ptb-${seq}" class="pt"><span class="on">${name}</span><span>Specs</span><span>Logs</span></nav>`,
        `.pt{display:flex;gap:8px;overflow-x:auto;padding:8px;background:#141422;border-radius:12px;max-width:320px;color:#94a3b8;}.pt .on{background:#7c3aed;color:#fff;padding:4px 10px;border-radius:8px;}`,
      ],
    ];

    for (const [key, title, diff, tags, tid, html, css] of specs) {
      list.push(
        makeHtml10k([
          `html10k-${slugName}-${key}-${seq}`,
          title,
          diff,
          ["Flipkart", "Vercel", "Paytm"],
          tags,
          `Build accessible responsive ${title} preserving \`data-testid="${tid}"\`.`,
          `<div data-testid="${tid}"></div>`,
          html,
          css,
          [`Keep semantic markup and clean responsive styles attached to \`data-testid="${tid}"\`.`],
          [
            {
              label: `Renders [data-testid="${tid}"] with non-empty visible content`,
              code: `const el=doc.querySelector('[data-testid="${tid}"]'); return Boolean(el && el.textContent.trim().length > 2);`,
            },
          ],
        ])
      );
    }
    seq++;
  }

  return list;
}

export const extra10kHtmlCssProblems = buildHtml10k();
