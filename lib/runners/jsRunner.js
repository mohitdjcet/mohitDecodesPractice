export function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (typeof a !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const keysA = Object.keys(a).sort();
  const keysB = Object.keys(b).sort();
  if (keysA.length !== keysB.length) return false;
  for (let i = 0; i < keysA.length; i++) {
    if (keysA[i] !== keysB[i]) return false;
    if (!deepEqual(a[keysA[i]], b[keysB[i]])) return false;
  }
  return true;
}

function workerMain() {
  function formatArg(v) {
    if (typeof v === "string") return v;
    if (typeof v === "undefined") return "undefined";
    if (typeof v === "function") return `[Function ${v.name || "anonymous"}]`;
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  }

  function isDeepEqual(a, b) {
    if (Object.is(a, b)) return true;
    if (typeof a !== typeof b || a === null || b === null) return false;
    if (typeof a !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!isDeepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b).sort();
    if (keysA.length !== keysB.length) return false;
    for (let i = 0; i < keysA.length; i++) {
      if (keysA[i] !== keysB[i]) return false;
      if (!isDeepEqual(a[keysA[i]], b[keysB[i]])) return false;
    }
    return true;
  }

  self.onmessage = async (event) => {
    const { userCode, entryFn, tests } = event.data;
    const logs = [];
    const origLog = console.log;
    const origWarn = console.warn;
    const origError = console.error;

    console.log = (...args) =>
      logs.push({ level: "log", text: args.map(formatArg).join(" ") });
    console.warn = (...args) =>
      logs.push({ level: "warn", text: args.map(formatArg).join(" ") });
    console.error = (...args) =>
      logs.push({ level: "error", text: args.map(formatArg).join(" ") });

    try {
      const mod = { exports: {} };
      const cleanCode = String(userCode || "");
      const autoExportSuffix = entryFn
        ? `\nif (!module.exports.${entryFn} && typeof ${entryFn} === "function") module.exports.${entryFn} = ${entryFn};`
        : "";

      const compiled = new Function("module", "exports", cleanCode + autoExportSuffix);
      compiled(mod, mod.exports);

      const exportedEntries = Object.entries(mod.exports || {});
      if (exportedEntries.length === 0) {
        self.postMessage({
          ok: false,
          compileError: `No function exported. Keep module.exports = { ${
            entryFn || "solution"
          } }; at the bottom.`,
          results: [],
          logs,
        });
        return;
      }

      const argNames = exportedEntries.map(([k]) => k);
      const argVals = exportedEntries.map(([, v]) => v);
      const results = [];

      for (let i = 0; i < (tests || []).length; i++) {
        const t = tests[i];
        const tStart = performance.now();
        try {
          const testRunnerFactory = new Function(
            ...argNames,
            `return (async () => {\n${t.code}\n})();`
          );
          const actual = await testRunnerFactory(...argVals);
          const passed = isDeepEqual(actual, t.expected);
          results.push({
            index: i + 1,
            label: t.label,
            passed,
            expected: formatArg(t.expected),
            actual: formatArg(actual),
            ms: Math.max(1, Math.round(performance.now() - tStart)),
            error: null,
          });
        } catch (err) {
          results.push({
            index: i + 1,
            label: t.label,
            passed: false,
            expected: formatArg(t.expected),
            actual: "Error: " + (err && err.message ? err.message : String(err)),
            ms: Math.max(1, Math.round(performance.now() - tStart)),
            error: err && err.message ? err.message : String(err),
          });
        }
      }

      self.postMessage({
        ok: results.length > 0 && results.every((r) => r.passed),
        compileError: null,
        results,
        logs,
      });
    } catch (err) {
      self.postMessage({
        ok: false,
        compileError: err && err.message ? err.message : String(err),
        results: [],
        logs,
      });
    } finally {
      console.log = origLog;
      console.warn = origWarn;
      console.error = origError;
    }
  };
}

export function runJsTests({ userCode, entryFn, tests, timeoutMs = 2500 }) {
  return new Promise((resolve) => {
    if (typeof Worker === "undefined") {
      resolve({
        ok: false,
        compileError: "Web Worker is unavailable in this browser environment.",
        results: [],
        logs: [],
      });
      return;
    }

    const script = `(${workerMain.toString()})();`;
    const blob = new Blob([script], { type: "application/javascript" });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);

    let finished = false;
    const cleanup = () => {
      if (!finished) {
        finished = true;
        clearTimeout(timer);
        worker.terminate();
        URL.revokeObjectURL(workerUrl);
      }
    };

    const timer = setTimeout(() => {
      cleanup();
      resolve({
        ok: false,
        compileError: `Execution timed out after ${timeoutMs}ms (possible infinite loop).`,
        results: [],
        logs: [{ level: "error", text: `Execution terminated after ${timeoutMs}ms timeout.` }],
      });
    }, timeoutMs);

    worker.onmessage = (event) => {
      cleanup();
      resolve(event.data);
    };

    worker.onerror = (err) => {
      cleanup();
      resolve({
        ok: false,
        compileError: err?.message || "Runtime error while running code.",
        results: [],
        logs: [],
      });
    };

    worker.postMessage({ userCode, entryFn, tests });
  });
}
