import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { transform } from "sucrase";
import { runJavaLocalTests } from "../lib/runners/javaRunner.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDataDir = path.join(rootDir, "public", "data");
const outProblemsDir = path.join(outDataDir, "problems");

function deepEqual(a, b) {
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

async function runJsSolutionTests(problem) {
  const mod = { exports: {} };
  const context = vm.createContext({
    module: mod,
    exports: mod.exports,
    console: { log: () => {}, warn: () => {}, error: () => {} },
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Promise,
    Date,
    Math,
    JSON,
    Map,
    Set,
    WeakMap,
    WeakSet,
    Symbol,
    Proxy,
    Reflect,
    Error,
    TypeError,
    RangeError,
    Array,
    Object,
    String,
    Number,
    Boolean,
    RegExp,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    structuredClone,
  });

  const wrapped = `(function(module, exports){\n${problem.solutionCode}\n})`;
  const fn = vm.runInContext(wrapped, context, { timeout: 2000 });
  fn(mod, mod.exports);

  const exportedEntries = Object.entries(mod.exports);
  if (exportedEntries.length === 0) {
    throw new Error(`No exports found in ${problem.slug}`);
  }

  for (const [tIdx, test] of (problem.tests || []).entries()) {
    const argNames = exportedEntries.map(([k]) => k);
    const argVals = exportedEntries.map(([, v]) => v);
    const testBody = `return (async function(${argNames.join(",")}) {\n${test.code}\n})`;
    const makeRunner = vm.runInContext(`(function(){ ${testBody} })`, context, {
      timeout: 2000,
    });
    const asyncFn = makeRunner();
    const actual = await asyncFn(...argVals);
    if (!deepEqual(actual, test.expected)) {
      throw new Error(
        `Test #${tIdx + 1} (${test.label}) failed for ${problem.slug}: expected ${JSON.stringify(
          test.expected
        )}, got ${JSON.stringify(actual)}`
      );
    }
  }
}

function validateReactProblem(problem) {
  const jsx = problem.solutionFiles?.["App.jsx"];
  const starter = problem.starterFiles?.["App.jsx"];
  const css = problem.solutionFiles?.["styles.css"];
  if (!jsx || !starter || css === undefined) {
    throw new Error(`Missing React starter/solution files in ${problem.slug}`);
  }
  const compiled = transform(jsx, {
    transforms: ["jsx", "imports"],
  });
  if (!compiled.code || !compiled.code.includes("exports.default")) {
    throw new Error(`React solution did not export default in ${problem.slug}`);
  }
  transform(starter, { transforms: ["jsx", "imports"] });
  if (!Array.isArray(problem.domTests) || problem.domTests.length === 0) {
    throw new Error(`Missing domTests in ${problem.slug}`);
  }
  for (const [idx, dt] of problem.domTests.entries()) {
    // Check syntax of test script
    new Function("doc", "win", "tick", "setNativeValue", `return (async () => { ${dt.code} })();`);
    const matches = [...dt.code.matchAll(/data-testid=["']([^"']+)["']/g)].map((m) => m[1]);
    for (const testId of matches) {
      const dynamicPrefix = testId.replace(/\d+$/, "");
      if (!jsx.includes(testId) && !jsx.includes(dynamicPrefix)) {
        throw new Error(
          `React test #${idx + 1} expects data-testid="${testId}" missing in ${problem.slug} App.jsx`
        );
      }
    }
  }
}

function validateHtmlCssProblem(problem) {
  const html = problem.solutionFiles?.["index.html"];
  const css = problem.solutionFiles?.["styles.css"];
  const starterHtml = problem.starterFiles?.["index.html"];
  if (!html || css === undefined || !starterHtml) {
    throw new Error(`Missing HTML/CSS files in ${problem.slug}`);
  }
  if (!Array.isArray(problem.domTests) || problem.domTests.length === 0) {
    throw new Error(`Missing domTests in ${problem.slug}`);
  }
  for (const [idx, dt] of problem.domTests.entries()) {
    new Function("doc", "win", "tick", "getComputedStyle", `return (async () => { ${dt.code} })();`);
    const matches = [...dt.code.matchAll(/data-testid=["']([^"']+)["']/g)].map((m) => m[1]);
    for (const testId of matches) {
      if (!html.includes(testId)) {
        throw new Error(
          `HTML/CSS test #${idx + 1} expects data-testid="${testId}" missing in ${problem.slug} index.html`
        );
      }
    }
  }
}

function validateMcqProblem(problem) {
  if (!Array.isArray(problem.options) || problem.options.length !== 4) {
    throw new Error(`MCQ options must have 4 entries in ${problem.slug}`);
  }
  if (
    typeof problem.correctIndex !== "number" ||
    problem.correctIndex < 0 ||
    problem.correctIndex > 3
  ) {
    throw new Error(`Invalid correctIndex in ${problem.slug}`);
  }
  if (!problem.explanation || problem.explanation.trim().length < 10) {
    throw new Error(`Missing explanation in ${problem.slug}`);
  }
}

async function main() {
  const indexRaw = fs.readFileSync(path.join(outDataDir, "problems-index.json"), "utf8");
  const index = JSON.parse(indexRaw);
  if (!Array.isArray(index) || index.length < 10200) {
    throw new Error(`Expected >= 10200 index items, found ${index?.length}`);
  }

  let passed = 0;
  const failures = [];
  const pythonBatch = [];

  for (const entry of index) {
    const filePath = path.join(outProblemsDir, `${entry.slug}.json`);
    if (!fs.existsSync(filePath)) {
      failures.push(`Missing JSON file for ${entry.slug}`);
      continue;
    }
    const problem = JSON.parse(fs.readFileSync(filePath, "utf8"));
    try {
      if (problem.type === "js" || problem.type === "dsa") {
        await runJsSolutionTests(problem);
        passed++;
      } else if (problem.type === "java") {
        const javaOut = await runJavaLocalTests({
          userCode: problem.solutionCode,
          entryFn: problem.entryFn,
          tests: problem.tests,
        });
        if (!javaOut.ok) {
          const msg =
            javaOut.compileError ||
            javaOut.results?.find((r) => !r.passed)?.actual ||
            "Java assertion mismatch";
          throw new Error(String(msg));
        }
        passed++;
      } else if (problem.type === "python") {
        pythonBatch.push(problem);
      } else if (problem.type === "react") {
        validateReactProblem(problem);
        passed++;
      } else if (problem.type === "html-css") {
        validateHtmlCssProblem(problem);
        passed++;
      } else if (problem.type === "mcq") {
        validateMcqProblem(problem);
        passed++;
      } else {
        throw new Error(`Unknown type ${problem.type}`);
      }
    } catch (err) {
      failures.push(`${problem.slug}: ${err.message}`);
    }
  }

  if (pythonBatch.length > 0) {
    const pyCheck = `
import json, sys
items = json.loads(sys.stdin.read())
fails = []
ok_cnt = 0
for item in items:
    ns = {}
    try:
        exec(item["solutionCode"], ns)
        all_ok = True
        for idx, t in enumerate(item.get("tests", [])):
            actual = eval(t["code"], ns)
            if actual != t["expected"]:
                fails.append(f"{item['slug']} #{idx + 1}: exp={t['expected']} got={actual}")
                all_ok = False
                break
        if all_ok:
            ok_cnt += 1
    except Exception as e:
        fails.append(f"{item['slug']}: {e}")
print(json.dumps({"ok": ok_cnt, "fails": fails}))
`;
    const pyRes = spawnSync("python3", ["-c", pyCheck], {
      input: JSON.stringify(pythonBatch),
      encoding: "utf8",
      maxBuffer: 20 * 1024 * 1024,
    });
    if (pyRes.status !== 0) {
      failures.push(`Python validator crashed: ${pyRes.stderr || pyRes.status}`);
    } else {
      const parsedPy = JSON.parse(pyRes.stdout || "{}");
      passed += Number(parsedPy.ok || 0);
      for (const f of parsedPy.fails || []) failures.push(f);
    }
  }

  if (failures.length > 0) {
    console.error(`Validation failed on ${failures.length} problems:`);
    for (const f of failures.slice(0, 25)) console.error(" -", f);
    process.exit(1);
  }

  console.log(`ALL ${passed} / ${index.length} problems passed automated validation with 0 errors!`);
}

main();
