function makeHtml([slug, title, difficulty, companies, tags, summary, starterHtml, solutionHtml, solutionCss, hints, domTests]) {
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
    constraints: ["Preserve required `data-testid` attributes", "Use modern semantic CSS"],
    starterFiles: { "index.html": starterHtml, "styles.css": "/* Write your CSS here */\n" },
    solutionFiles: { "index.html": solutionHtml, "styles.css": solutionCss },
    hints,
    domTests,
  };
}

// Generate +360 unique HTML5 / CSS3 layout & component challenges
function buildHtml5kExpansion() {
  const list = [];

  const topics = [
    "Analytics", "Checkout", "Mentorship", "Cohort", "E-Books", "Roadmap",
    "Leaderboard", "Certificates", "Webhooks", "Database", "Security", "Cache",
    "Pipeline", "Notifications", "Search", "Profile", "Calendar", "Billing",
    "Support", "Settings", "Deployment", "CLI", "EdgeCDN", "Playground",
    "Compiler", "Sandbox", "Interview", "Streak", "Revision", "Feedback",
    "Workshop", "Recording", "Syllabus", "Frontend", "Backend", "FullStack",
  ];

  let idx = 1;
  for (const topic of topics) {
    const slugTopic = topic.toLowerCase();
    // 10 distinct layout components per topic = 360 unique HTML/CSS challenges
    const patterns = [
      ["flex-row", "Flex Header Strip", `hdr-${idx}`, `display:flex`, `<header data-testid="hdr-${idx}" class="bar"><strong>${topic}</strong><span>Live</span></header>`, `.bar{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#141422;border:1px solid #2b2b44;border-radius:12px;color:#fff;max-width:360px;}`],
      ["grid-2col", "2-Column Metric Grid", `g2-${idx}`, `display:grid`, `<section data-testid="g2-${idx}" class="g2"><div>${topic} A</div><div>${topic} B</div></section>`, `.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:320px;}.g2 div{padding:12px;background:#141422;border:1px solid #7c3aed;border-radius:10px;color:#fff;text-align:center;}`],
      ["grid-3col", "3-Column Feature Trio", `g3-${idx}`, `display:grid`, `<section data-testid="g3-${idx}" class="g3"><span>${topic} 1</span><span>${topic} 2</span><span>${topic} 3</span></section>`, `.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:380px;}.g3 span{padding:10px;background:#141422;border:1px solid #334155;border-radius:8px;color:#fff;text-align:center;font-size:12px;}`],
      ["pill-tag", "Status Pill Badge", `pill-${idx}`, `border-radius`, `<span data-testid="pill-${idx}" class="pl">${topic} Active</span>`, `.pl{display:inline-block;padding:5px 14px;border-radius:999px;background:#7c3aed;color:#fff;font-size:12px;font-weight:700;}`],
      ["card-cta", "Summary Action Card", `crd-${idx}`, `flex-direction`, `<article data-testid="crd-${idx}" class="ca"><h4>${topic} Module</h4><p>Interactive practice guide</p><button>Explore</button></article>`, `.ca{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:14px;background:#141422;border:1px solid #2b2b44;color:#fff;max-width:280px;}.ca button{padding:8px;border:none;border-radius:8px;background:#4f46e5;color:#fff;font-weight:700;}`],
      ["alert-stripe", "Left-Border Callout", `alt-${idx}`, `border-left`, `<aside data-testid="alt-${idx}" class="al"><strong>${topic} Tip:</strong> Keep edge latency near 0ms.</aside>`, `.al{padding:12px 16px;border-left:4px solid #10b981;background:#141422;color:#f8fafc;border-radius:8px;max-width:340px;}`],
      ["progress-bar", "Progress Track Widget", `prg-${idx}`, `overflow`, `<div data-testid="prg-${idx}" class="pw"><label>${topic} 75%</label><div class="tr"><div class="fl"></div></div></div>`, `.pw{max-width:280px;color:#fff;font-size:12px;}.tr{margin-top:6px;height:8px;background:#1e293b;border-radius:999px;overflow:hidden;}.fl{width:75%;height:100%;background:#7c3aed;}`],
      ["stat-tile", "KPI Counter Tile", `kpi-${idx}`, `flex-direction`, `<div data-testid="kpi-${idx}" class="kp"><small>${topic} Score</small><strong>98%</strong></div>`, `.kp{display:flex;flex-direction:column;gap:4px;padding:14px 18px;border-radius:12px;background:#141422;border:1px solid #2b2b44;color:#fff;max-width:180px;}.kp strong{font-size:24px;color:#a78bfa;}`],
      ["btn-pair", "Primary/Secondary Actions", `btns-${idx}`, `display:flex`, `<div data-testid="btns-${idx}" class="bp"><button class="sec">${topic} Reset</button><button class="pri">Save</button></div>`, `.bp{display:flex;gap:10px;max-width:280px;}.bp button{flex:1;padding:9px;border-radius:8px;border:none;font-weight:700;color:#fff;}.sec{background:#1e293b;}.pri{background:#7c3aed;}`],
      ["footer-strip", "Bottom Link Row", `ftr-${idx}`, `display:flex`, `<footer data-testid="ftr-${idx}" class="ft"><span>${topic} Docs</span><a href="#more">View →</a></footer>`, `.ft{display:flex;justify-content:space-between;align-items:center;padding:12px;border-top:1px solid #2b2b44;color:#cbd5e1;max-width:340px;}.ft a{color:#a78bfa;text-decoration:none;font-weight:700;}`],
    ];

    for (const [pSlug, pTitle, tid, hintRule, html, css] of patterns) {
      list.push(
        makeHtml([
          `html5k-${slugTopic}-${pSlug}-${idx}`,
          `${topic} ${pTitle} #${idx}`,
          "Easy",
          ["Paytm", "Swiggy", "Flipkart"],
          [topic, pSlug.includes("grid") ? "CSS Grid" : "Flexbox"],
          `Style \`data-testid="${tid}"\` with semantic markup & modern CSS (${hintRule}) for ${topic} ${pTitle}.`,
          `<div data-testid="${tid}"></div>`,
          html,
          css,
          [`Apply clean layout CSS (\`${hintRule}\`) while keeping \`data-testid="${tid}"\`.`],
          [
            {
              label: `Renders [data-testid="${tid}"] with styled text`,
              code: `const el=doc.querySelector('[data-testid="${tid}"]'); return Boolean(el) && el.textContent.trim().length>0;`,
            },
          ],
        ])
      );
    }

    idx++;
  }

  return list;
}

export const extra5kHtmlCssProblems = buildHtml5kExpansion();
