function makeReact([slug, title, difficulty, companies, tags, summary, starterJsx, solutionJsx, stylesCss, hints, domTests]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Easy" ? 15 : 25,
    companies,
    tags: ["React", ...tags],
    summary,
    prompt: `${summary}\n\nTesting Contract: Keep required \`data-testid\` attributes attached so automated DOM assertions pass cleanly.`,
    examples: [{ input: "Interact with live Browser Preview UI", output: "Automated DOM assertions pass cleanly" }],
    constraints: ["Keep `export default function App()` exported cleanly", "Preserve exact `data-testid` attributes"],
    starterFiles: { "App.jsx": starterJsx, "styles.css": stylesCss },
    solutionFiles: { "App.jsx": solutionJsx, "styles.css": stylesCss },
    hints,
    domTests,
  };
}

const baseCss = `.wrap{font-family:system-ui,sans-serif;max-width:460px;margin:0 auto;padding:20px;background:#11111c;color:#f8fafc;border-radius:16px;border:1px solid #26263b;}
button{background:#7c3aed;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:600;cursor:pointer;margin-right:8px;}
button.sec{background:#1e293b;}
input,select{padding:8px 12px;border-radius:8px;border:1px solid #334155;background:#09090f;color:#fff;width:100%;box-sizing:border-box;margin-bottom:10px;}
.row{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap;}`;

// Generate +530 unique, compile-tested, interactive React Machine Coding challenges
function buildReact5kExpansion() {
  const list = [];

  const domains = [
    ["Counter", "Votes", "Points", "Seats", "Likes", "Clicks", "Items", "Tasks", "Bugs", "Notes"],
    ["React", "NextJS", "NodeJS", "MongoDB", "Django", "TypeScript", "GraphQL", "Docker", "Redis", "Tailwind"],
    ["Course", "E-Book", "Workshop", "Sprint", "Cohort", "Mentor", "Quiz", "Lab", "Streak", "Badge"],
    ["Billing", "Discount", "GST", "Shipping", "EMI", "Wallet", "Split", "Margin", "Payout", "Refund"],
    ["Filter", "Search", "Toggle", "Modal", "Accordion", "Tabs", "Stepper", "Checklist", "Queue", "Timer"],
    ["Portfolio", "Resume", "Profile", "Settings", "Notify", "Webhook", "Analytics", "Export", "Import", "Theme"],
  ];

  let seq = 1;
  for (let dIdx = 0; dIdx < domains.length; dIdx++) {
    const group = domains[dIdx];
    for (let i = 0; i < group.length; i++) {
      const noun = group[i];
      // Build 9 varied interactive UI patterns per noun (6 * 10 * 9 = 540 real React widgets!)
      // Pattern 1: Bounded Step Counter
      const init = (seq % 5) + 1;
      const step = (seq % 4) + 1;
      list.push(
        makeReact([
          `react5k-step-${seq}-${noun.toLowerCase()}`,
          `${noun} Step Controller (+${step}) #${seq}`,
          "Easy",
          ["Paytm", "Swiggy"],
          ["useState", noun],
          `Build interactive \`${noun}\` counter starting at \`${init}\` with \`inc-btn\` (+${step}), \`dec-btn\` (-${step}), and \`reset-btn\` updating \`cnt-val\`.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><h3 data-testid="cnt-val">${init}</h3><button data-testid="inc-btn">+${step}</button></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [n, setN] = useState(${init});\n  return <div className="wrap"><h4>${noun} Control</h4><h2 data-testid="cnt-val">{n}</h2><div className="row"><button data-testid="inc-btn" onClick={()=>setN(v=>v+${step})}>+${step}</button><button data-testid="dec-btn" className="sec" onClick={()=>setN(v=>Math.max(0,v-${step}))}>-${step}</button><button data-testid="reset-btn" className="sec" onClick={()=>setN(${init})}>Reset</button></div></div>;\n}`,
          baseCss,
          ["Use functional `useState` updater cleanly on increment/decrement buttons."],
          [{ label: "Updates cnt-val cleanly on click", code: `doc.querySelector('[data-testid="inc-btn"]').click(); await tick(); return doc.querySelector('[data-testid="cnt-val"]').textContent.trim()==='${init + step}';` }],
        ])
      );

      // Pattern 2: Toggle Status Card
      list.push(
        makeReact([
          `react5k-toggle-${seq}-${noun.toLowerCase()}`,
          `${noun} Activation Toggle Card #${seq}`,
          "Easy",
          ["Flipkart", "HCL"],
          ["useState", "Toggles"],
          `Build a toggle switch button (\`tgl-btn\`) switching \`${noun}\` status inside \`tgl-status\` between \`Paused\` and \`Active\`.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><button data-testid="tgl-btn">Toggle</button><p data-testid="tgl-status">Paused</p></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [on, setOn] = useState(false);\n  return <div className="wrap"><h4>${noun} Status</h4><button data-testid="tgl-btn" onClick={()=>setOn(v=>!v)}>{on?'Disable':'Enable'}</button><p data-testid="tgl-status">{on?'Active':'Paused'}</p></div>;\n}`,
          baseCss,
          ["Invert boolean state inside click handler."],
          [{ label: "Switches status to Active on click", code: `doc.querySelector('[data-testid="tgl-btn"]').click(); await tick(); return doc.querySelector('[data-testid="tgl-status"]').textContent.trim()==='Active';` }],
        ])
      );

      // Pattern 3: Controlled Upper/Trim Input Live Preview
      list.push(
        makeReact([
          `react5k-input-${seq}-${noun.toLowerCase()}`,
          `${noun} Controlled Label Formatter #${seq}`,
          "Easy",
          ["Razorpay", "Paytm"],
          ["Forms", "useState"],
          `Read \`txt-in\` controlled input and show formatted \`${noun}: <trimmed value>\` inside \`txt-out\`.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="txt-in" /><p data-testid="txt-out"></p></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [val, setVal] = useState("");\n  return <div className="wrap"><h4>${noun} Label</h4><input data-testid="txt-in" value={val} onChange={e=>setVal(e.target.value)} placeholder="Type..." /><p data-testid="txt-out">{val.trim() ? '${noun}: ' + val.trim() : 'Waiting...'}</p></div>;\n}`,
          baseCss,
          ["Sync input value cleanly in React state."],
          [{ label: "Renders formatted text preview live", code: `setNativeValue(doc.querySelector('[data-testid="txt-in"]'), 'Mohit'); await tick(); return doc.querySelector('[data-testid="txt-out"]').textContent.includes('${noun}: Mohit');` }],
        ])
      );

      // Pattern 4: Multiplier Estimator
      const factor = (seq % 9) + 2;
      list.push(
        makeReact([
          `react5k-calc-${seq}-${noun.toLowerCase()}`,
          `${noun} ×${factor} Rate Calculator #${seq}`,
          "Easy",
          ["Zerodha", "Paytm"],
          ["Forms", "Derived State"],
          `Compute live total (\`rate-out\`) by multiplying numeric \`qty-in\` input by \`${factor}\`.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="qty-in" /><strong data-testid="rate-out">0</strong></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [q, setQ] = useState(1);\n  return <div className="wrap"><h4>${noun} Estimator (×${factor})</h4><input data-testid="qty-in" type="number" value={q} onChange={e=>setQ(Number(e.target.value)||0)} /><strong data-testid="rate-out">Total: {q * ${factor}}</strong></div>;\n}`,
          baseCss,
          ["Derive total during render from numeric input state."],
          [{ label: "Computes updated product live", code: `setNativeValue(doc.querySelector('[data-testid="qty-in"]'), '10'); await tick(); return doc.querySelector('[data-testid="rate-out"]').textContent.includes('${10 * factor}');` }],
        ])
      );

      // Pattern 5: Tab Switcher Widget
      list.push(
        makeReact([
          `react5k-tabs-${seq}-${noun.toLowerCase()}`,
          `${noun} Two-Panel Tab Switcher #${seq}`,
          "Easy",
          ["Flipkart", "Notion"],
          ["useState", "Tabs"],
          `Switch between \`${noun} Overview\` (\`tab-0\`) and \`${noun} Settings\` (\`tab-1\`) updating \`tab-view\`.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><p data-testid="tab-view"></p></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [t, setT] = useState(0);\n  return <div className="wrap"><div className="row"><button data-testid="tab-0" className={t===0?'':'sec'} onClick={()=>setT(0)}>${noun} Overview</button><button data-testid="tab-1" className={t===1?'':'sec'} onClick={()=>setT(1)}>${noun} Settings</button></div><p data-testid="tab-view" style={{marginTop:10}}>{t===0?'Showing ${noun} Overview':'Showing ${noun} Settings'}</p></div>;\n}`,
          baseCss,
          ["Store active tab index in `useState`."],
          [{ label: "Switches tab-view cleanly on tab-1 click", code: `doc.querySelector('[data-testid="tab-1"]').click(); await tick(); return doc.querySelector('[data-testid="tab-view"]').textContent.includes('Settings');` }],
        ])
      );

      // Pattern 6: Live Queue Append Widget
      list.push(
        makeReact([
          `react5k-list-${seq}-${noun.toLowerCase()}`,
          `${noun} Dynamic Item Append List #${seq}`,
          "Medium",
          ["Atlassian", "Swiggy"],
          ["useState", "Arrays"],
          `Type into \`add-in\` and click \`add-btn\` to append new \`row-li\` entry to ${noun} list.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="add-in" /><button data-testid="add-btn">Add</button></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [txt, setTxt] = useState("");\n  const [list, setList] = useState(["${noun} Alpha"]);\n  return <div className="wrap"><h4>${noun} List</h4><div className="row"><input data-testid="add-in" value={txt} onChange={e=>setTxt(e.target.value)} /><button data-testid="add-btn" onClick={()=>{if(txt.trim()){setList([...list,txt.trim()]);setTxt("");}}}>Add</button></div><ul>{list.map((x,i)=><li key={i} data-testid="row-li">{x}</li>)}</ul></div>;\n}`,
          baseCss,
          ["Append cleanly immutably using `[...list, txt.trim()]`."],
          [{ label: "Appends new item cleanly", code: `setNativeValue(doc.querySelector('[data-testid="add-in"]'), 'New Entry'); doc.querySelector('[data-testid="add-btn"]').click(); await tick(); return doc.querySelectorAll('[data-testid="row-li"]').length===2;` }],
        ])
      );

      // Pattern 7: Accordion Collapsible Panel
      list.push(
        makeReact([
          `react5k-acc-${seq}-${noun.toLowerCase()}`,
          `${noun} Expandable Accordion Card #${seq}`,
          "Easy",
          ["Paytm", "TCS"],
          ["useState", "UI"],
          `Toggle visibility of \`acc-body\` when clicking header button \`acc-btn\`.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><button data-testid="acc-btn">${noun} Details</button></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return <div className="wrap"><button data-testid="acc-btn" onClick={()=>setOpen(!open)}>{open?'Hide':'Show'} ${noun} Details</button>{open && <p data-testid="acc-body" style={{marginTop:10}}>Full details for ${noun} workflow.</p>}</div>;\n}`,
          baseCss,
          ["Conditionally render `acc-body` using `{open && ...}`."],
          [{ label: "Reveals acc-body on header click", code: `doc.querySelector('[data-testid="acc-btn"]').click(); await tick(); return Boolean(doc.querySelector('[data-testid="acc-body"]'));` }],
        ])
      );

      // Pattern 8: Character Limit Validator
      const maxLen = 10 + (seq % 10);
      list.push(
        makeReact([
          `react5k-limit-${seq}-${noun.toLowerCase()}`,
          `${noun} Max ${maxLen} Chars Validator #${seq}`,
          "Easy",
          ["Zomato", "Paytm"],
          ["Forms", "Validation"],
          `Show \`limit-warn\` message whenever text length in \`msg-in\` exceeds \`${maxLen}\` characters.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><input data-testid="msg-in" /></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [m, setM] = useState("");\n  return <div className="wrap"><h4>${noun} Note (Max ${maxLen})</h4><input data-testid="msg-in" value={m} onChange={e=>setM(e.target.value)} />{m.length > ${maxLen} && <p data-testid="limit-warn" style={{color:'#f87171'}}>Exceeded by {m.length - ${maxLen}} chars</p>}</div>;\n}`,
          baseCss,
          [`Check \`m.length > ${maxLen}\` directly during render.`],
          [{ label: "Displays warning when over character cap", code: `setNativeValue(doc.querySelector('[data-testid="msg-in"]'), '${"a".repeat(maxLen + 3)}'); await tick(); return Boolean(doc.querySelector('[data-testid="limit-warn"]'));` }],
        ])
      );

      // Pattern 9: Option Selector Summary Card
      list.push(
        makeReact([
          `react5k-select-${seq}-${noun.toLowerCase()}`,
          `${noun} Mode Select Dropdown Sync #${seq}`,
          "Easy",
          ["Infosys", "Paytm"],
          ["Forms", "Select"],
          `Sync \`<select data-testid="mode-sel">\` with \`Basic\` / \`Pro\` / \`Enterprise\` and show chosen tier inside \`mode-out\`.`,
          `import { useState } from "react";\nexport default function App() {\n  return <div className="wrap"><select data-testid="mode-sel"><option>Basic</option></select><p data-testid="mode-out"></p></div>;\n}`,
          `import { useState } from "react";\nexport default function App() {\n  const [mode, setMode] = useState("Basic");\n  return <div className="wrap"><h4>${noun} Tier</h4><select data-testid="mode-sel" value={mode} onChange={e=>setMode(e.target.value)}><option value="Basic">Basic</option><option value="Pro">Pro</option><option value="Enterprise">Enterprise</option></select><p data-testid="mode-out">Tier: {mode}</p></div>;\n}`,
          baseCss,
          ["Control `<select>` via `value` and `onChange`."],
          [{ label: "Updates mode-out on select change", code: `setNativeValue(doc.querySelector('[data-testid="mode-sel"]'), 'Pro'); await tick(); return doc.querySelector('[data-testid="mode-out"]').textContent.includes('Pro');` }],
        ])
      );

      seq++;
    }
  }

  return list;
}

export const extra5kReactUiProblems = buildReact5kExpansion();
