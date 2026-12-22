function makeReact10k([slug, title, difficulty, companies, tags, summary, starterJsx, solutionJsx, stylesCss, hints, domTests]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Hard" ? 40 : 25,
    companies,
    tags: ["React", ...tags],
    summary,
    prompt: `${summary}\n\nKeep all required \`data-testid\` attributes so live DOM interactions pass automated assertions.`,
    examples: [{ input: "Interact cleanly inside Live Browser Preview", output: "Automated DOM assertions pass cleanly" }],
    constraints: ["Keep `export default function App()` exported cleanly", "Preserve exact `data-testid` attributes"],
    starterFiles: { "App.jsx": starterJsx, "styles.css": stylesCss },
    solutionFiles: { "App.jsx": solutionJsx, "styles.css": stylesCss },
    hints,
    domTests,
  };
}

const css10k = `.wrap{font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;padding:20px;background:#11111c;color:#f8fafc;border-radius:16px;border:1px solid #26263b;}
button{background:#7c3aed;color:#fff;border:none;padding:7px 12px;border-radius:8px;font-weight:600;cursor:pointer;margin-right:6px;}
button.sec{background:#1e293b;}
input,select{padding:8px 10px;border-radius:8px;border:1px solid #334155;background:#09090f;color:#fff;width:100%;box-sizing:border-box;margin-bottom:8px;}
.card{border:1px solid #2b2b44;border-radius:10px;padding:10px;margin-top:8px;background:#161626;}`;

function buildReact10k() {
  const list = [];
  const modules = [
    "Billing", "Sprint", "Cohort", "Webhook", "Analytics", "Pipeline",
    "Catalog", "Security", "Search", "Router", "Profile", "Inbox",
    "Resume", "Telemetry", "Cache", "Queue", "Audit", "Schema",
    "Deploy", "Tickets", "Inventory", "Invoices", "Roadmap", "Reviews",
    "Filters", "Editor", "Preview", "Notes", "Plugins", "Workspace",
  ];

  let idx = 1;
  for (const mod of modules) {
    const slugMod = mod.toLowerCase();
    const n1 = (idx % 5) + 2;

    // 7 distinct complex/medium React machine-coding patterns x 2 cycles or 14 patterns -> 30 * 14 = 420 problems (240 Hard + 180 Medium)!
    // 1. Hard: Multi-Step Validated Wizard (Step 1 -> Error Guard -> Step 2)
    list.push(
      makeReact10k([
        `react10k-wizard-${idx}-${slugMod}`,
        `${mod} Multi-Step Validated Wizard #${idx}`,
        "Hard",
        ["Razorpay", "Atlassian"],
        ["State Machine", "Validation"],
        `Build 2-step \`${mod}\` wizard starting at step 1 (\`step-badge\`). Clicking \`next-btn\` without typing >= 3 chars in \`name-inp\` shows \`err-msg\`; valid input advances to step 2 cleanly.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><span data-testid="step-badge">1</span><input data-testid="name-inp"/><button data-testid="next-btn">Next</button></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [step,setStep]=useState(1);\n  const [val,setVal]=useState("");\n  const [err,setErr]=useState("");\n  const go=()=>{ if(val.trim().length<3){setErr("Min 3 chars");return;} setErr(""); setStep(2); };\n  return <div className="wrap"><div data-testid="step-badge">Step {step}</div>{step===1?(<><input data-testid="name-inp" value={val} onChange={e=>setVal(e.target.value)}/>{err&&<p data-testid="err-msg">{err}</p>}<button data-testid="next-btn" onClick={go}>Next</button></>):(<div data-testid="done-panel">${mod} Ready: {val}</div>)}</div>;\n}`,
        css10k,
        ["Validate trimmed length before incrementing step state."],
        [{ label: "Blocks invalid step then advances cleanly", code: `doc.querySelector('[data-testid="next-btn"]').click(); await tick(); if(!doc.querySelector('[data-testid="err-msg"]'))return false; setNativeValue(doc.querySelector('[data-testid="name-inp"]'),'Mohit'); await tick(); doc.querySelector('[data-testid="next-btn"]').click(); await tick(); return Boolean(doc.querySelector('[data-testid="done-panel"]'));` }],
      ]),
      // 2. Hard: Undo / Redo Counter Stack
      makeReact10k([
        `react10k-undo-redo-${idx}-${slugMod}`,
        `${mod} Undo & Redo Command History #${idx}`,
        "Hard",
        ["Figma", "Google"],
        ["Undo Stack", "useReducer"],
        `Implement \`inc-btn\` (+${n1}), \`undo-btn\`, and \`redo-btn\` tracking history timeline cleanly on \`cur-val\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><h2 data-testid="cur-val">0</h2><button data-testid="inc-btn">+${n1}</button><button data-testid="undo-btn">Undo</button><button data-testid="redo-btn">Redo</button></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [hist,setHist]=useState([0]);\n  const [ptr,setPtr]=useState(0);\n  const push=(v)=>{ const next=hist.slice(0,ptr+1).concat(v); setHist(next); setPtr(next.length-1); };\n  return <div className="wrap"><h2 data-testid="cur-val">{hist[ptr]}</h2><button data-testid="inc-btn" onClick={()=>push(hist[ptr]+${n1})}>+${n1}</button><button data-testid="undo-btn" className="sec" onClick={()=>setPtr(p=>Math.max(0,p-1))}>Undo</button><button data-testid="redo-btn" className="sec" onClick={()=>setPtr(p=>Math.min(hist.length-1,p+1))}>Redo</button></div>;\n}`,
        css10k,
        ["Slice redo branch cleanly whenever new mutation occurs after undo."],
        [{ label: "Applies inc then undo then redo accurately", code: `doc.querySelector('[data-testid="inc-btn"]').click(); await tick(); if(doc.querySelector('[data-testid="cur-val"]').textContent.trim()!=='${n1}')return false; doc.querySelector('[data-testid="undo-btn"]').click(); await tick(); if(doc.querySelector('[data-testid="cur-val"]').textContent.trim()!=='0')return false; doc.querySelector('[data-testid="redo-btn"]').click(); await tick(); return doc.querySelector('[data-testid="cur-val"]').textContent.trim()==='${n1}';` }],
      ]),
      // 3. Hard: Nested Tree Expand/Collapse Explorer
      makeReact10k([
        `react10k-tree-explorer-${idx}-${slugMod}`,
        `${mod} Collapsible Nested File Tree #${idx}`,
        "Hard",
        ["Vercel", "CodeSandbox"],
        ["Recursion", "Trees"],
        `Render parent folder toggle \`folder-btn\` revealing nested child leaf \`leaf-node\` cleanly on expand.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><button data-testid="folder-btn">${mod}</button></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [open,setOpen]=useState(false);\n  return <div className="wrap"><button data-testid="folder-btn" onClick={()=>setOpen(o=>!o)}>{open?"▾":"▸"} ${mod} Folder</button>{open&&<div className="card" data-testid="leaf-node">index.tsx · config.json</div>}</div>;\n}`,
        css10k,
        ["Model recursive tree nodes with clean boolean expanded map."],
        [{ label: "Toggles nested leaf visibility cleanly", code: `if(doc.querySelector('[data-testid="leaf-node"]'))return false; doc.querySelector('[data-testid="folder-btn"]').click(); await tick(); return Boolean(doc.querySelector('[data-testid="leaf-node"]'));` }],
      ]),
      // 4. Hard: Kanban Task Promotion Board
      makeReact10k([
        `react10k-kanban-mover-${idx}-${slugMod}`,
        `${mod} Kanban Column Transfer Board #${idx}`,
        "Hard",
        ["Linear", "Jira"],
        ["State", "Lists"],
        `Move \`task-1\` from \`todo-col\` into \`done-col\` when clicking \`move-btn\` updating \`done-cnt\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><div data-testid="todo-col"><button data-testid="move-btn">Move</button></div><div data-testid="done-col"><span data-testid="done-cnt">0</span></div></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [done,setDone]=useState([]);\n  const [todo,setTodo]=useState(["${mod} Task A"]);\n  const mv=(t)=>{ setTodo(x=>x.filter(y=>y!==t)); setDone(x=>[...x,t]); };\n  return <div className="wrap"><div className="card" data-testid="todo-col">Todo ({todo.length}) {todo.map(t=><button key={t} data-testid="move-btn" onClick={()=>mv(t)}>Complete {t}</button>)}</div><div className="card" data-testid="done-col">Done: <strong data-testid="done-cnt">{done.length}</strong></div></div>;\n}`,
        css10k,
        ["Update both source and target arrays atomically inside single handler."],
        [{ label: "Transfers task cleanly into Done column", code: `doc.querySelector('[data-testid="move-btn"]').click(); await tick(); return doc.querySelector('[data-testid="done-cnt"]').textContent.trim()==='1';` }],
      ]),
      // 5. Hard: Sortable Priority Table
      makeReact10k([
        `react10k-sortable-table-${idx}-${slugMod}`,
        `${mod} Derived Sort Toggle Table #${idx}`,
        "Hard",
        ["TanStack", "Flipkart"],
        ["useMemo", "Sorting"],
        `Sort numeric rows \`[30, 10, 20]\` descending/ascending smoothly using \`sort-btn\` updating \`first-row\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><button data-testid="sort-btn">Sort</button><div data-testid="first-row">30</div></div>;}`,
        `import { useMemo, useState } from "react";\nexport default function App(){\n  const [asc,setAsc]=useState(false);\n  const rows=useMemo(()=>[${n1 * 3}, ${n1}, ${n1 * 2}].sort((a,b)=>asc?a-b:b-a),[asc]);\n  return <div className="wrap"><button data-testid="sort-btn" onClick={()=>setAsc(v=>!v)}>Sort ({asc?"ASC":"DESC"})</button>{rows.map((v,i)=><div className="card" key={v} data-testid={i===0?"first-row":undefined}>{v}</div>)}</div>;\n}`,
        css10k,
        ["Sort copied array inside `useMemo` without mutating source constants."],
        [{ label: "Reorders top row on sort toggle", code: `doc.querySelector('[data-testid="sort-btn"]').click(); await tick(); return doc.querySelector('[data-testid="first-row"]').textContent.trim()==='${n1}';` }],
      ]),
      // 6. Hard: Live Search + Tag Chip Filter Matrix
      makeReact10k([
        `react10k-multi-filter-${idx}-${slugMod}`,
        `${mod} Search & Tag Filter Matrix #${idx}`,
        "Hard",
        ["Amazon", "Algolia"],
        ["Derived State", "Filtering"],
        `Filter \`items\` using live input \`q-inp\` AND \`tag-btn\` updating visible count \`match-cnt\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><input data-testid="q-inp"/><button data-testid="tag-btn">Pro</button><span data-testid="match-cnt">2</span></div>;}`,
        `import { useState } from "react";\nconst DATA=[{name:"Alpha ${mod}",pro:true},{name:"Beta",pro:false}];\nexport default function App(){\n  const [q,setQ]=useState(""); const [onlyPro,setOnlyPro]=useState(false);\n  const res=DATA.filter(d=>(!onlyPro||d.pro)&&d.name.toLowerCase().includes(q.toLowerCase()));\n  return <div className="wrap"><input data-testid="q-inp" value={q} onChange={e=>setQ(e.target.value)}/><button data-testid="tag-btn" onClick={()=>setOnlyPro(v=>!v)}>Pro Only</button><div data-testid="match-cnt">{res.length}</div></div>;\n}`,
        css10k,
        ["Compute filtered slice during render from both query & chip state cleanly."],
        [{ label: "Applies combined query & pro chip filter", code: `setNativeValue(doc.querySelector('[data-testid="q-inp"]'),'alpha'); doc.querySelector('[data-testid="tag-btn"]').click(); await tick(); return doc.querySelector('[data-testid="match-cnt"]').textContent.trim()==='1';` }],
      ]),
      // 7. Hard: Debounced Status Sync Pill
      makeReact10k([
        `react10k-autosave-dirty-${idx}-${slugMod}`,
        `${mod} Dirty Form Draft & Manual Flush #${idx}`,
        "Hard",
        ["Notion", "Google Docs"],
        ["State", "Forms"],
        `Track unsaved edits via \`save-status\` ("Saved" vs "Unsaved") updating cleanly on input and \`save-btn\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><input data-testid="draft-inp"/><span data-testid="save-status">Saved</span><button data-testid="save-btn">Save</button></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [val,setVal]=useState(""); const [dirty,setDirty]=useState(false);\n  return <div className="wrap"><input data-testid="draft-inp" value={val} onChange={e=>{setVal(e.target.value);setDirty(true);}}/><span data-testid="save-status">{dirty?"Unsaved":"Saved"}</span><button data-testid="save-btn" onClick={()=>setDirty(false)}>Save</button></div>;\n}`,
        css10k,
        ["Keep clean dirty flag separate from saved snapshot."],
        [{ label: "Marks Unsaved on edit then Saved on Save", code: `setNativeValue(doc.querySelector('[data-testid="draft-inp"]'),'hi'); await tick(); if(doc.querySelector('[data-testid="save-status"]').textContent.trim()!=='Unsaved')return false; doc.querySelector('[data-testid="save-btn"]').click(); await tick(); return doc.querySelector('[data-testid="save-status"]').textContent.trim()==='Saved';` }],
      ]),
      // 8. Hard: Modal Escape & Confirm Drawer
      makeReact10k([
        `react10k-confirm-modal-${idx}-${slugMod}`,
        `${mod} Accessible Confirm Dialog Overlay #${idx}`,
        "Hard",
        ["Meta", "Paytm"],
        ["Modal", "A11y"],
        `Open \`modal-box\` via \`open-btn\` and track confirmed action count cleanly via \`confirm-btn\` -> \`ok-cnt\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><button data-testid="open-btn">Open</button><span data-testid="ok-cnt">0</span></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [open,setOpen]=useState(false); const [cnt,setCnt]=useState(0);\n  return <div className="wrap"><button data-testid="open-btn" onClick={()=>setOpen(true)}>Open ${mod}</button><span data-testid="ok-cnt">{cnt}</span>{open&&<div className="card" role="dialog" data-testid="modal-box"><p>Confirm ${mod}?</p><button data-testid="confirm-btn" onClick={()=>{setCnt(c=>c+1);setOpen(false);}}>Confirm</button></div>}</div>;\n}`,
        css10k,
        ["Render conditional dialog cleanly with role='dialog' and state close callback."],
        [{ label: "Opens dialog and increments counter on confirm", code: `doc.querySelector('[data-testid="open-btn"]').click(); await tick(); if(!doc.querySelector('[data-testid="modal-box"]'))return false; doc.querySelector('[data-testid="confirm-btn"]').click(); await tick(); return doc.querySelector('[data-testid="ok-cnt"]').textContent.trim()==='1';` }],
      ]),
      // 9. Medium: Tab Panel Switcher
      makeReact10k([
        `react10k-tab-switch-${idx}-${slugMod}`,
        `${mod} Accessible Tab Panel Switcher #${idx}`,
        "Medium",
        ["Swiggy", "Flipkart"],
        ["Tabs", "useState"],
        `Switch between Tab A and Tab B cleanly rendering \`tab-body\` content.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><button data-testid="tab-b">Tab B</button><div data-testid="tab-body">A</div></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [t,setT]=useState("A");\n  return <div className="wrap"><button data-testid="tab-a" onClick={()=>setT("A")}>Overview</button><button data-testid="tab-b" onClick={()=>setT("B")}>Specs</button><div className="card" data-testid="tab-body">{t==="A"?"${mod} Overview":"${mod} Specs Panel"}</div></div>;\n}`,
        css10k,
        ["Store selected tab key cleanly in state."],
        [{ label: "Switches active panel text cleanly", code: `doc.querySelector('[data-testid="tab-b"]').click(); await tick(); return doc.querySelector('[data-testid="tab-body"]').textContent.includes('Specs Panel');` }],
      ]),
      // 10. Medium: Select All Checklist
      makeReact10k([
        `react10k-bulk-select-${idx}-${slugMod}`,
        `${mod} Bulk Checkboxes Toggle All #${idx}`,
        "Medium",
        ["CRED", "Razorpay"],
        ["Forms", "Arrays"],
        `Toggle all 3 rows via \`all-btn\` updating \`sel-cnt\` from 0 to 3.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><button data-testid="all-btn">Select All</button><span data-testid="sel-cnt">0</span></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [sel,setSel]=useState([]);\n  const items=["${mod} 1","${mod} 2","${mod} 3"];\n  return <div className="wrap"><button data-testid="all-btn" onClick={()=>setSel(s=>s.length===3?[]:items)}>Toggle All</button><div data-testid="sel-cnt">{sel.length}</div></div>;\n}`,
        css10k,
        ["Derive all-selected boolean cleanly from array lengths."],
        [{ label: "Toggles all 3 rows cleanly", code: `doc.querySelector('[data-testid="all-btn"]').click(); await tick(); return doc.querySelector('[data-testid="sel-cnt"]').textContent.trim()==='3';` }],
      ]),
      // 11. Medium: Character Limit Live Meter
      makeReact10k([
        `react10k-char-meter-${idx}-${slugMod}`,
        `${mod} Bounded Input Remaining Counter #${idx}`,
        "Medium",
        ["X / Twitter", "LinkedIn"],
        ["Controlled Input"],
        `Show remaining characters out of ${n1 * 20} inside \`rem-cnt\` updating as user types into \`bio-inp\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><input data-testid="bio-inp"/><span data-testid="rem-cnt">${n1 * 20}</span></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [v,setV]=useState(""); const max=${n1 * 20};\n  return <div className="wrap"><input data-testid="bio-inp" value={v} onChange={e=>setV(e.target.value.slice(0,max))}/><span data-testid="rem-cnt">{max-v.length}</span></div>;\n}`,
        css10k,
        ["Slice input cleanly at max threshold before setting state."],
        [{ label: "Updates remaining counter live", code: `setNativeValue(doc.querySelector('[data-testid="bio-inp"]'),'hello'); await tick(); return doc.querySelector('[data-testid="rem-cnt"]').textContent.trim()==='${n1 * 20 - 5}';` }],
      ]),
      // 12. Medium: Star Rating Selector
      makeReact10k([
        `react10k-star-rating-${idx}-${slugMod}`,
        `${mod} Interactive 5-Star Rating Picker #${idx}`,
        "Medium",
        ["Zomato", "Swiggy"],
        ["Interactive UI"],
        `Allow picking star \`star-4\` updating \`rating-val\` to \`4 / 5\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><button data-testid="star-4">4</button><span data-testid="rating-val">0 / 5</span></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [r,setR]=useState(0);\n  return <div className="wrap">{[1,2,3,4,5].map(n=><button key={n} data-testid={"star-"+n} onClick={()=>setR(n)}>{n}★</button>)}<div data-testid="rating-val">{r} / 5</div></div>;\n}`,
        css10k,
        ["Render buttons cleanly via `[1,2,3,4,5].map`."],
        [{ label: "Selects 4 star rating accurately", code: `doc.querySelector('[data-testid="star-4"]').click(); await tick(); return doc.querySelector('[data-testid="rating-val"]').textContent.trim()==='4 / 5';` }],
      ]),
      // 13. Medium: Dynamic Tag Pill Adder
      makeReact10k([
        `react10k-tag-adder-${idx}-${slugMod}`,
        `${mod} Chip Tag Creator & Deduper #${idx}`,
        "Medium",
        ["Linear", "Notion"],
        ["Arrays", "Forms"],
        `Add non-duplicate tags via \`tag-inp\` + \`add-tag\` updating \`tag-cnt\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><input data-testid="tag-inp"/><button data-testid="add-tag">Add</button><span data-testid="tag-cnt">0</span></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [inp,setInp]=useState(""); const [tags,setTags]=useState([]);\n  const add=()=>{ const t=inp.trim(); if(t&&!tags.includes(t))setTags([...tags,t]); setInp(""); };\n  return <div className="wrap"><input data-testid="tag-inp" value={inp} onChange={e=>setInp(e.target.value)}/><button data-testid="add-tag" onClick={add}>Add</button><div data-testid="tag-cnt">{tags.length}</div></div>;\n}`,
        css10k,
        ["Guard empty & duplicate strings before updating tags array."],
        [{ label: "Adds unique tag pill cleanly", code: `setNativeValue(doc.querySelector('[data-testid="tag-inp"]'),'React'); doc.querySelector('[data-testid="add-tag"]').click(); await tick(); return doc.querySelector('[data-testid="tag-cnt"]').textContent.trim()==='1';` }],
      ]),
      // 14. Medium: Accordion Expand Toggle
      makeReact10k([
        `react10k-faq-accordion-${idx}-${slugMod}`,
        `${mod} Single-Open FAQ Accordion Item #${idx}`,
        "Medium",
        ["Razorpay", "Paytm"],
        ["Accordion", "UI"],
        `Expand FAQ answer \`ans-body\` cleanly when clicking \`q-btn\`.`,
        `import { useState } from "react";\nexport default function App(){return <div className="wrap"><button data-testid="q-btn">Toggle</button></div>;}`,
        `import { useState } from "react";\nexport default function App(){\n  const [open,setOpen]=useState(false);\n  return <div className="wrap"><button data-testid="q-btn" onClick={()=>setOpen(o=>!o)}>How does ${mod} scale?</button>{open&&<p className="card" data-testid="ans-body">Edge-cached static architecture keeps latency near 0ms.</p>}</div>;\n}`,
        css10k,
        ["Toggle boolean state cleanly on heading button click."],
        [{ label: "Reveals answer paragraph cleanly", code: `doc.querySelector('[data-testid="q-btn"]').click(); await tick(); return Boolean(doc.querySelector('[data-testid="ans-body"]'));` }],
      ])
    );

    idx++;
  }

  return list;
}

export const extra10kReactUiProblems = buildReact10k();
