import { transform } from "sucrase";

function escapeClosingScript(str) {
  return String(str || "").replace(/<\/script>/gi, "<\\/script>");
}

export function buildPreviewSrcDoc({
  problem,
  files,
  runTests = false,
  runtimeScriptUrl = "/vendor/react-runtime.js",
  runToken = "default",
}) {
  const isReact = problem?.type === "react";
  const cssCode = files?.["styles.css"] || "";
  const domTestsJson = escapeClosingScript(JSON.stringify(problem?.domTests || []));
  const safeToken = JSON.stringify(runToken);

  let compiledReactJs = "";
  let compileErrorMsg = "";

  if (isReact) {
    try {
      const jsxSource = files?.["App.jsx"] || "";
      compiledReactJs = transform(jsxSource, {
        transforms: ["jsx", "imports"],
      }).code;
    } catch (err) {
      compileErrorMsg = err?.message || String(err);
    }
  }

  const sharedHelpersScript = `
    const RUN_TOKEN = ${safeToken};
    function send(type, payload) {
      try {
        window.parent.postMessage({ source: "md-preview-sandbox", runToken: RUN_TOKEN, type, ...payload }, "*");
      } catch {}
    }
    const origLog = console.log;
    const origWarn = console.warn;
    const origErr = console.error;
    function fmt(v) {
      if (typeof v === "string") return v;
      try { return JSON.stringify(v); } catch { return String(v); }
    }
    console.log = (...a) => { origLog(...a); send("log", { level: "log", text: a.map(fmt).join(" ") }); };
    console.warn = (...a) => { origWarn(...a); send("log", { level: "warn", text: a.map(fmt).join(" ") }); };
    console.error = (...a) => { origErr(...a); send("log", { level: "error", text: a.map(fmt).join(" ") }); };
    window.onerror = (msg) => { send("error", { message: String(msg) }); };

    function tick(ms = 24) {
      return new Promise((r) => setTimeout(r, ms));
    }

    function setNativeValue(el, value) {
      if (!el) return;
      const proto = el.tagName === "TEXTAREA"
        ? HTMLTextAreaElement.prototype
        : el.tagName === "SELECT"
        ? HTMLSelectElement.prototype
        : HTMLInputElement.prototype;
      const desc = Object.getOwnPropertyDescriptor(proto, "value");
      if (desc && desc.set) desc.set.call(el, value);
      else el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }

    async function executeDomTests() {
      const tests = ${domTestsJson};
      const results = [];
      for (let i = 0; i < tests.length; i++) {
        const t = tests[i];
        const t0 = performance.now();
        try {
          const fn = new Function(
            "doc",
            "win",
            "tick",
            "setNativeValue",
            "getComputedStyle",
            "return (async () => {\\n" + t.code + "\\n})();"
          );
          const passed = Boolean(await fn(document, window, tick, setNativeValue, window.getComputedStyle.bind(window)));
          results.push({
            index: i + 1,
            label: t.label,
            passed,
            expected: "true",
            actual: String(passed),
            ms: Math.max(1, Math.round(performance.now() - t0)),
            error: null,
          });
        } catch (err) {
          results.push({
            index: i + 1,
            label: t.label,
            passed: false,
            expected: "true",
            actual: "Error: " + (err && err.message ? err.message : String(err)),
            ms: Math.max(1, Math.round(performance.now() - t0)),
            error: err && err.message ? err.message : String(err),
          });
        }
      }
      send("test-results", {
        ok: results.length > 0 && results.every((r) => r.passed),
        results,
      });
    }
  `;

  if (isReact) {
    if (compileErrorMsg) {
      return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><style>body{margin:0;padding:16px;font-family:monospace;background:#0f0f17;color:#fca5a5;}</style></head>
<body>
  <pre id="compile-err">${compileErrorMsg.replace(/</g, "&lt;")}</pre>
  <script>
    ${sharedHelpersScript}
    send("error", { message: ${JSON.stringify(compileErrorMsg)} });
    ${runTests ? `send("test-results", { ok: false, compileError: ${JSON.stringify(compileErrorMsg)}, results: [] });` : ""}
  </script>
</body>
</html>`;
    }

    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, -apple-system, sans-serif; background: #0c0c14; color: #f8fafc; min-height: 100vh; }
    ${escapeClosingScript(cssCode)}
  </style>
  <script src="${runtimeScriptUrl}"></script>
</head>
<body>
  <div id="root"></div>
  <script>
    ${sharedHelpersScript}
    (async function bootReactSandbox() {
      try {
        const React = window.__MD_REACT__;
        const ReactDOM = window.__MD_REACT_DOM__;
        if (!React || !ReactDOM) {
          throw new Error("React sandbox runtime failed to load.");
        }
        window.React = React;
        const require = (modName) => {
          if (modName === "react") return React;
          if (modName === "react-dom") return ReactDOM;
          if (modName === "react-dom/client") return ReactDOM;
          if (modName === "react/jsx-runtime") return window.__MD_JSX__;
          throw new Error("Module '" + modName + "' is not available in offline browser sandbox.");
        };
        const module = { exports: {} };
        const exports = module.exports;
        const userFactory = new Function("require", "module", "exports", "React", ${JSON.stringify(
          escapeClosingScript(compiledReactJs)
        )});
        userFactory(require, module, exports, React);
        const AppComp = module.exports.default || exports.default || Object.values(module.exports || {})[0];
        if (!AppComp) {
          throw new Error("Make sure App.jsx has a default export component: export default function App()");
        }
        const rootEl = document.getElementById("root");
        const root = ReactDOM.createRoot(rootEl);
        root.render(React.createElement(AppComp));
        await tick(40);
        send("ready", { ok: true });
        ${runTests ? "await executeDomTests();" : ""}
      } catch (err) {
        const msg = err && err.message ? err.message : String(err);
        document.getElementById("root").innerHTML = '<pre style="color:#fca5a5;white-space:pre-wrap;font-family:monospace;">' + msg.replace(/</g, "&lt;") + '</pre>';
        send("error", { message: msg });
        ${runTests ? 'send("test-results", { ok: false, compileError: msg, results: [] });' : ""}
      }
    })();
  </script>
</body>
</html>`;
  }

  // HTML / CSS Sandbox
  const htmlCode = files?.["index.html"] || "";
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: system-ui, -apple-system, sans-serif; background: #0c0c14; color: #f8fafc; min-height: 100vh; }
    ${escapeClosingScript(cssCode)}
  </style>
</head>
<body>
  ${htmlCode}
  <script>
    ${sharedHelpersScript}
    (async function bootHtmlSandbox() {
      await tick(30);
      send("ready", { ok: true });
      ${runTests ? "await executeDomTests();" : ""}
    })();
  </script>
</body>
</html>`;
}
