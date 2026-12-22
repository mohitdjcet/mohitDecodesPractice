import { runPythonWasm } from "./playgroundRunner.js";

/**
 * Execute user Python code against problem test cases cleanly in Pyodide WebAssembly.
 */
export async function runPythonTests({ userCode, entryFn, tests }) {
  const payloadTests = (tests || []).map((t, idx) => ({
    index: idx + 1,
    label: t.label,
    code: t.code,
    expected: t.expected,
  }));

  const harness = `
import json, time

__md_results = []
__md_all_ok = True
__md_user_ns = {}
__md_compile_err = None

try:
    exec(${JSON.stringify(userCode || "")}, __md_user_ns)
    if ${JSON.stringify(entryFn || "")} not in __md_user_ns:
        raise NameError("Required function def ${entryFn}(...) is missing.")
except Exception as __e:
    __md_compile_err = f"{type(__e).__name__}: {__e}"
    __md_all_ok = False

if __md_compile_err is None:
    for __t in json.loads(${JSON.stringify(JSON.stringify(payloadTests))}):
        __t0 = time.perf_counter()
        try:
            __actual = eval(__t["code"], __md_user_ns)
            __passed = (__actual == __t["expected"]) and (type(__actual) is type(__t["expected"]) or isinstance(__actual, (int, float)) and isinstance(__t["expected"], (int, float)) and not isinstance(__actual, bool) and not isinstance(__t["expected"], bool))
            if not __passed:
                __md_all_ok = False
            __md_results.append({
                "index": __t["index"],
                "label": __t["label"],
                "passed": bool(__passed),
                "expected": __t["expected"],
                "actual": __actual,
                "ms": max(1, int((time.perf_counter() - __t0) * 1000))
            })
        except Exception as __te:
            __md_all_ok = False
            __md_results.append({
                "index": __t["index"],
                "label": __t["label"],
                "passed": False,
                "expected": __t["expected"],
                "actual": f"Runtime Error: {type(__te).__name__}: {__te}",
                "ms": max(1, int((time.perf_counter() - __t0) * 1000))
            })

print("__MD_PY_RESULT__:" + json.dumps({
    "ok": __md_all_ok,
    "compileError": __md_compile_err,
    "results": __md_results
}))
`;

  const raw = await runPythonWasm(harness);
  const logs = [];
  let parsed = null;

  for (const item of raw.logs || []) {
    const txt = String(item.text || "");
    const idx = txt.indexOf("__MD_PY_RESULT__:");
    if (idx !== -1) {
      const before = txt.slice(0, idx).trim();
      if (before) logs.push({ level: item.level || "log", text: before });
      const jsonStr = txt.slice(idx + "__MD_PY_RESULT__:".length).trim().split("\n")[0];
      try {
        parsed = JSON.parse(jsonStr);
      } catch {
        // ignore malformed fallback
      }
    } else {
      logs.push(item);
    }
  }

  if (parsed) {
    return {
      ok: Boolean(parsed.ok),
      compileError: parsed.compileError || null,
      logs,
      results: parsed.results || [],
    };
  }

  return {
    ok: false,
    compileError:
      raw.logs?.find((l) => l.level === "error")?.text ||
      "Python WASM runtime failed to load. Check network access for Pyodide or retry.",
    logs,
    results: [],
  };
}
