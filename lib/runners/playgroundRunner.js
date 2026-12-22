import { transform } from "sucrase";

function escapeScriptClose(str) {
  return String(str || "").replace(/<\/script>/gi, "<\\/script>");
}

// 1. Offline Web Worker Runner for JavaScript & TypeScript
function workerConsoleMain() {
  function fmt(v) {
    if (typeof v === "string") return v;
    if (typeof v === "undefined") return "undefined";
    if (typeof v === "function") return `[Function ${v.name || "fn"}]`;
    try {
      return JSON.stringify(v, null, 2);
    } catch {
      return String(v);
    }
  }

  self.onmessage = async (event) => {
    const { compiledCode, stdinText = "" } = event.data;
    const logs = [];
    const t0 = performance.now();
    const stdinLines = String(stdinText || "").replace(/\r\n/g, "\n").split("\n");
    let stdinCursor = 0;

    globalThis.stdin = String(stdinText || "");
    globalThis.readline = () => (stdinCursor < stdinLines.length ? stdinLines[stdinCursor++] : null);
    globalThis.prompt = () => (stdinCursor < stdinLines.length ? stdinLines[stdinCursor++] : "");

    console.log = (...a) => logs.push({ level: "log", text: a.map(fmt).join(" ") });
    console.warn = (...a) => logs.push({ level: "warn", text: a.map(fmt).join(" ") });
    console.error = (...a) => logs.push({ level: "error", text: a.map(fmt).join(" ") });

    try {
      const asyncFn = new Function(`return (async () => {\n${compiledCode}\n})();`);
      const ret = await asyncFn();
      if (typeof ret !== "undefined") {
        logs.push({ level: "log", text: `=> ${fmt(ret)}` });
      }
      self.postMessage({
        ok: true,
        logs,
        ms: Math.max(1, Math.round(performance.now() - t0)),
      });
    } catch (err) {
      logs.push({ level: "error", text: err?.message || String(err) });
      self.postMessage({
        ok: false,
        logs,
        ms: Math.max(1, Math.round(performance.now() - t0)),
      });
    }
  };
}

export async function runPlaygroundWorker({
  code,
  isTypeScript = false,
  stdin = "",
  timeoutMs = 3000,
}) {
  let executable = code;
  if (isTypeScript) {
    try {
      executable = transform(code, { transforms: ["typescript", "imports"] }).code;
    } catch (err) {
      return {
        ok: false,
        logs: [{ level: "error", text: `TypeScript Syntax Error: ${err?.message || err}` }],
        ms: 1,
      };
    }
  }

  return new Promise((resolve) => {
    const script = `(${workerConsoleMain.toString()})();`;
    const blob = new Blob([script], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);

    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        clearTimeout(timer);
        worker.terminate();
        URL.revokeObjectURL(url);
      }
    };

    const timer = setTimeout(() => {
      finish();
      resolve({
        ok: false,
        logs: [{ level: "error", text: `Execution timed out after ${timeoutMs}ms.` }],
        ms: timeoutMs,
      });
    }, timeoutMs);

    worker.onmessage = (e) => {
      finish();
      resolve(e.data);
    };
    worker.onerror = (err) => {
      finish();
      resolve({
        ok: false,
        logs: [{ level: "error", text: err?.message || "Runtime error." }],
        ms: 1,
      });
    };
    worker.postMessage({ compiledCode: executable, stdinText: stdin });
  });
}

// 2. Preview Iframe Builder for React / TSX / Web / Tailwind / Vue / Alpine
export function buildPlaygroundPreviewSrcDoc({ templateId, files, runtimeScriptUrl, runToken }) {
  const allCss = Object.entries(files || {})
    .filter(([k]) => k.endsWith(".css"))
    .map(([, v]) => v)
    .join("\n\n");

  const bridgeScript = `
    const RUN_TOKEN = ${JSON.stringify(runToken)};
    function post(type, payload) {
      try {
        window.parent.postMessage({ source: "md-playground-sandbox", runToken: RUN_TOKEN, type, ...payload }, "*");
      } catch {}
    }
    function fmt(v) {
      if (typeof v === "string") return v;
      try { return JSON.stringify(v); } catch { return String(v); }
    }
    console.log = (...a) => post("log", { level: "log", text: a.map(fmt).join(" ") });
    console.warn = (...a) => post("log", { level: "warn", text: a.map(fmt).join(" ") });
    console.error = (...a) => post("log", { level: "error", text: a.map(fmt).join(" ") });
    window.onerror = (msg) => post("log", { level: "error", text: String(msg) });
  `;

  if (templateId === "react" || templateId === "react-ts") {
    const entryName = templateId === "react-ts" ? "App.tsx" : "App.jsx";
    const transforms =
      templateId === "react-ts" ? ["jsx", "typescript", "imports"] : ["jsx", "imports"];
    const compiledModules = {};
    try {
      for (const [fname, fcode] of Object.entries(files || {})) {
        if (/\.(jsx|tsx|js|ts)$/.test(fname)) {
          compiledModules[fname] = transform(fcode || "", { transforms }).code;
        }
      }
      if (!compiledModules[entryName] && compiledModules["App.jsx"]) {
        compiledModules[entryName] = compiledModules["App.jsx"];
      }
    } catch (err) {
      return `<!DOCTYPE html><html><body style="margin:0;padding:16px;background:#0c0c14;color:#fca5a5;font-family:monospace;"><pre>${String(err?.message || err).replace(/</g, "&lt;")}</pre><script>${bridgeScript}console.error(${JSON.stringify(err?.message || String(err))});</script></body></html>`;
    }

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>*{box-sizing:border-box;} body{margin:0;padding:16px;background:#0c0c14;color:#f8fafc;font-family:system-ui,sans-serif;} ${escapeScriptClose(allCss)}</style>
  <script src="${runtimeScriptUrl}"></script>
</head>
<body>
  <div id="root"></div>
  <script>
    ${bridgeScript}
    try {
      const React = window.__MD_REACT__;
      const ReactDOM = window.__MD_REACT_DOM__;
      window.React = React;
      const rawModules = ${JSON.stringify(compiledModules).replace(/<\/script>/gi, "<\\/script>")};
      const moduleCache = {};
      function resolveLocalFile(specifier) {
        const clean = specifier.replace(/^\\.\\//, "");
        const candidates = [clean, clean + ".jsx", clean + ".tsx", clean + ".js", clean + ".ts"];
        return candidates.find((c) => Object.prototype.hasOwnProperty.call(rawModules, c)) || null;
      }
      const require = (name) => {
        if (name === "react") return React;
        if (name === "react-dom" || name === "react-dom/client") return ReactDOM;
        if (name === "react/jsx-runtime") return window.__MD_JSX__;
        if (name.endsWith(".css")) return {};
        const localKey = resolveLocalFile(name);
        if (localKey) {
          if (moduleCache[localKey]) return moduleCache[localKey].exports;
          const mod = { exports: {} };
          moduleCache[localKey] = mod;
          new Function("require", "module", "exports", "React", rawModules[localKey])(require, mod, mod.exports, React);
          return mod.exports;
        }
        throw new Error("Module '" + name + "' is not bundled offline. Create a local file or use built-in React hooks.");
      };
      const entrySource = rawModules[${JSON.stringify(entryName)}] || rawModules["App.jsx"] || rawModules["App.tsx"] || "";
      const module = { exports: {} };
      const exports = module.exports;
      new Function("require", "module", "exports", "React", entrySource)(require, module, exports, React);
      const App = module.exports.default || exports.default || Object.values(module.exports || {})[0];
      if (!App) throw new Error("Export default function App() missing.");
      ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
      post("ready", {});
    } catch (e) {
      console.error(e && e.message ? e.message : String(e));
    }
  </script>
</body>
</html>`;
  }

  const htmlBody = files?.["index.html"] || "";
  const extraJs = Object.entries(files || {})
    .filter(([k]) => k.endsWith(".js"))
    .map(([, v]) => v)
    .join("\n\n");

  const headLibs =
    templateId === "tailwind"
      ? `<script src="https://cdn.tailwindcss.com"></script>`
      : templateId === "vue"
      ? `<script src="https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js"></script>`
      : templateId === "alpine"
      ? `<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.14.8/dist/cdn.min.js"></script>`
      : "";

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  ${headLibs}
  <style>*{box-sizing:border-box;} body{margin:0;padding:16px;background:#0c0c14;color:#f8fafc;font-family:system-ui,sans-serif;} ${escapeScriptClose(allCss)}</style>
</head>
<body>
  ${htmlBody}
  <script>
    ${bridgeScript}
    try {
      ${escapeScriptClose(extraJs)}
      post("ready", {});
    } catch (e) {
      console.error(e && e.message ? e.message : String(e));
    }
  </script>
</body>
</html>`;
}

// 3. Lazy Script Loader Helper for WASM Runtimes
function loadExternalScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "1") return resolve();
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error(`Failed loading ${src}`)));
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => {
      s.dataset.loaded = "1";
      resolve();
    };
    s.onerror = () => reject(new Error(`Failed loading ${src}`));
    document.head.appendChild(s);
  });
}

let pyodidePromise = null;
export async function runPythonWasm(code, stdin = "") {
  const t0 = performance.now();
  const logs = [];
  try {
    if (!pyodidePromise) {
      pyodidePromise = (async () => {
        await loadExternalScript("https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js");
        return window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/",
        });
      })();
    }
    const py = await pyodidePromise;
    py.setStdout({
      batched: (msg) => logs.push({ level: "log", text: msg }),
    });
    py.setStderr({
      batched: (msg) => logs.push({ level: "error", text: msg }),
    });
    py.globals.set("__md_stdin_text", String(stdin || ""));
    await py.runPythonAsync("import io, sys\nsys.stdin = io.StringIO(__md_stdin_text)");
    const res = await py.runPythonAsync(code);
    if (res !== undefined && res !== null && String(res) !== "None") {
      logs.push({ level: "log", text: String(res) });
    }
    return { ok: true, logs, ms: Math.max(1, Math.round(performance.now() - t0)) };
  } catch (err) {
    logs.push({ level: "error", text: err?.message || String(err) });
    return { ok: false, logs, ms: Math.max(1, Math.round(performance.now() - t0)) };
  }
}

let sqlJsPromise = null;
export async function runSqlWasm(code) {
  const t0 = performance.now();
  const logs = [];
  const tables = [];
  try {
    if (!sqlJsPromise) {
      sqlJsPromise = (async () => {
        await loadExternalScript("https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/sql-wasm.js");
        return window.initSqlJs({
          locateFile: (file) => `https://cdn.jsdelivr.net/npm/sql.js@1.12.0/dist/${file}`,
        });
      })();
    }
    const SQL = await sqlJsPromise;
    const db = new SQL.Database();
    const resList = db.exec(code);
    for (const r of resList) {
      tables.push({ columns: r.columns, values: r.values });
    }
    db.close();
    logs.push({
      level: "log",
      text: `Executed SQL cleanly (${tables.length} result set${tables.length === 1 ? "" : "s"}).`,
    });
    return { ok: true, logs, tables, ms: Math.max(1, Math.round(performance.now() - t0)) };
  } catch (err) {
    logs.push({ level: "error", text: err?.message || String(err) });
    return { ok: false, logs, tables: [], ms: Math.max(1, Math.round(performance.now() - t0)) };
  }
}

let fengariPromise = null;
export async function runLuaInBrowser(code) {
  const t0 = performance.now();
  const logs = [];
  try {
    if (!fengariPromise) {
      fengariPromise = loadExternalScript(
        "https://cdn.jsdelivr.net/npm/fengari-web@0.1.4/dist/fengari-web.js"
      );
    }
    await fengariPromise;
    const origLog = console.log;
    console.log = (...a) => logs.push({ level: "log", text: a.join(" ") });
    try {
      window.fengari.load(code)();
    } finally {
      console.log = origLog;
    }
    return { ok: true, logs, ms: Math.max(1, Math.round(performance.now() - t0)) };
  } catch (err) {
    logs.push({ level: "error", text: err?.message || String(err) });
    return { ok: false, logs, ms: Math.max(1, Math.round(performance.now() - t0)) };
  }
}

// 4. Remote Cloud Compilation (C / C++ / Java / Go / Rust / PHP via Wandbox + Piston Fallback)
function mapCompilerToPiston(compiler) {
  const c = String(compiler || "").toLowerCase();
  if (c.includes("openjdk")) return { language: "java", version: "*" };
  if (c.includes("gcc-head-c") || c.startsWith("gcc-head-c")) return { language: "c", version: "*" };
  if (c.includes("gcc")) return { language: "c++", version: "*" };
  if (c.includes("go")) return { language: "go", version: "*" };
  if (c.includes("rust")) return { language: "rust", version: "*" };
  if (c.includes("php")) return { language: "php", version: "*" };
  return null;
}

export async function runWandboxRemote({ compiler, code, stdin = "" }) {
  const t0 = performance.now();
  const logs = [];
  try {
    const res = await fetch("https://wandbox.org/api/compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ compiler, code, stdin }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      throw new Error(`Compiler API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    if (data.compiler_error) {
      logs.push({ level: "error", text: data.compiler_error });
    }
    if (data.compiler_message && !data.compiler_error) {
      logs.push({ level: "warn", text: data.compiler_message });
    }
    if (data.program_output) {
      logs.push({ level: "log", text: data.program_output });
    }
    if (data.program_error) {
      logs.push({ level: "error", text: data.program_error });
    }
    if (logs.length === 0) {
      logs.push({ level: "log", text: `Process exited with status ${data.status ?? "0"}` });
    }
    return {
      ok: String(data.status) === "0" && !data.compiler_error,
      logs,
      ms: Math.max(1, Math.round(performance.now() - t0)),
    };
  } catch (primaryErr) {
    // Fallback to Piston public runtime if Wandbox is busy/unreachable
    const pistonSpec = mapCompilerToPiston(compiler);
    if (pistonSpec) {
      try {
        const pRes = await fetch("https://emkc.org/api/v2/piston/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            language: pistonSpec.language,
            version: pistonSpec.version,
            files: [{ content: code }],
            stdin,
          }),
          signal: AbortSignal.timeout(15000),
        });
        if (pRes.ok) {
          const pData = await pRes.json();
          const compileOut = pData?.compile?.stderr || pData?.compile?.output;
          const runOut = pData?.run?.stdout;
          const runErr = pData?.run?.stderr;
          if (compileOut && pData?.compile?.code !== 0) {
            logs.push({ level: "error", text: compileOut });
          }
          if (runOut) logs.push({ level: "log", text: runOut });
          if (runErr) logs.push({ level: "error", text: runErr });
          if (logs.length === 0) {
            logs.push({ level: "log", text: "Executed via fallback cloud compiler cleanly." });
          }
          return {
            ok: (pData?.compile?.code ?? 0) === 0 && (pData?.run?.code ?? 0) === 0,
            logs,
            ms: Math.max(1, Math.round(performance.now() - t0)),
          };
        }
      } catch {
        // fall through to user-friendly error below
      }
    }

    logs.push({
      level: "error",
      text: `Remote compiler unreachable/timed out (${primaryErr?.message || primaryErr}). Please retry in a moment or switch to an offline in-browser language (JS/TS/React/Python/SQL/Lua).`,
    });
    return { ok: false, logs, ms: Math.max(1, Math.round(performance.now() - t0)) };
  }
}
