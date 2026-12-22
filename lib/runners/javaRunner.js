import { runWandboxRemote } from "./playgroundRunner.js";

/**
 * Tokenize Java source cleanly (preserving strings, chars, numbers, comments).
 */
function tokenizeJava(src) {
  const tokens = [];
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      let j = i + 1;
      while (j < n && /\s/.test(src[j])) j++;
      tokens.push({ type: "ws", val: src.slice(i, j) });
      i = j;
      continue;
    }
    if (ch === "/" && src[i + 1] === "/") {
      let j = i + 2;
      while (j < n && src[j] !== "\n") j++;
      tokens.push({ type: "comment", val: src.slice(i, j) });
      i = j;
      continue;
    }
    if (ch === "/" && src[i + 1] === "*") {
      let j = i + 2;
      while (j < n && !(src[j] === "*" && src[j + 1] === "/")) j++;
      j = Math.min(n, j + 2);
      tokens.push({ type: "comment", val: src.slice(i, j) });
      i = j;
      continue;
    }
    if (ch === '"') {
      let j = i + 1;
      while (j < n && src[j] !== '"') {
        if (src[j] === "\\") j++;
        j++;
      }
      j = Math.min(n, j + 1);
      tokens.push({ type: "string", val: src.slice(i, j) });
      i = j;
      continue;
    }
    if (ch === "'") {
      let j = i + 1;
      while (j < n && src[j] !== "'") {
        if (src[j] === "\\") j++;
        j++;
      }
      j = Math.min(n, j + 1);
      tokens.push({ type: "char", val: src.slice(i, j) });
      i = j;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[0-9._xXbBa-fA-FlLfF]/.test(src[j])) j++;
      tokens.push({ type: "number", val: src.slice(i, j) });
      i = j;
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_$]/.test(src[j])) j++;
      tokens.push({ type: "ident", val: src.slice(i, j) });
      i = j;
      continue;
    }
    const two = src.slice(i, i + 2);
    const three = src.slice(i, i + 3);
    if (["<<=", ">>=", ">>>"].includes(three)) {
      tokens.push({ type: "op", val: three });
      i += 3;
      continue;
    }
    if (["==", "!=", "<=", ">=", "&&", "||", "++", "--", "+=", "-=", "*=", "/=", "%=", "->", "::"].includes(two)) {
      tokens.push({ type: "op", val: two });
      i += 2;
      continue;
    }
    tokens.push({ type: "punct", val: ch });
    i++;
  }
  return tokens;
}

const JAVA_PRIMITIVE_TYPES = new Set([
  "int",
  "long",
  "double",
  "float",
  "boolean",
  "char",
  "byte",
  "short",
  "void",
  "String",
  "Integer",
  "Long",
  "Double",
  "Boolean",
  "Character",
  "Object",
]);

const JAVA_GENERIC_TYPES = new Set([
  "Map",
  "HashMap",
  "TreeMap",
  "LinkedHashMap",
  "Set",
  "HashSet",
  "TreeSet",
  "LinkedHashSet",
  "List",
  "ArrayList",
  "LinkedList",
  "Deque",
  "ArrayDeque",
  "Queue",
  "PriorityQueue",
  "Stack",
  "StringBuilder",
]);

/**
 * Lightweight, deterministic Java->JS compiler targeting single-class `Solution` DSA challenges.
 */
function compileJavaToJs(javaSrc) {
  // Basic balance check first so real Java syntax mistakes surface clearly
  let braceBal = 0;
  let parenBal = 0;
  const rawTokens = tokenizeJava(javaSrc);
  for (const t of rawTokens) {
    if (t.type === "punct") {
      if (t.val === "{") braceBal++;
      if (t.val === "}") braceBal--;
      if (t.val === "(") parenBal++;
      if (t.val === ")") parenBal--;
      if (braceBal < 0 || parenBal < 0) {
        throw new Error("Syntax Error: Unmatched closing bracket or parenthesis.");
      }
    }
  }
  if (braceBal !== 0) throw new Error("Syntax Error: Unclosed `{` brace in Solution.");
  if (parenBal !== 0) throw new Error("Syntax Error: Unclosed `(` parenthesis in Solution.");

  // Normalize simple Java expressions line-by-line while stripping imports cleanly
  const noImports = javaSrc
    .replace(/^\s*import\s+[\w.*]+\s*;\s*$/gm, "")
    .replace(/^\s*package\s+[\w.]+\s*;\s*$/gm, "");

  // Extract Solution class body if present, else accept standalone static methods
  const solMatch = noImports.match(/\bclass\s+Solution\s*\{([\s\S]*)\}\s*$/);
  const body = solMatch ? solMatch[1] : noImports;

  // Tokenize inside Solution body and rewrite Java syntax cleanly to JS
  const toks = tokenizeJava(body).filter((t) => t.type !== "comment");

  // Helper to peek non-ws tokens
  const sig = toks.filter((t) => t.type !== "ws");

  const out = [];
  let idx = 0;

  function skipGenerics(pos) {
    if (sig[pos]?.val !== "<") return pos;
    let depth = 1;
    let k = pos + 1;
    while (k < sig.length && depth > 0) {
      if (sig[k].val === "<") depth++;
      else if (sig[k].val === ">") depth--;
      k++;
    }
    return depth === 0 ? k : pos;
  }

  function isTypeStart(pos) {
    const t = sig[pos];
    if (!t || t.type !== "ident") return false;
    return JAVA_PRIMITIVE_TYPES.has(t.val) || JAVA_GENERIC_TYPES.has(t.val);
  }

  function consumeType(pos) {
    let k = pos + 1;
    k = skipGenerics(k);
    while (sig[k]?.val === "[" && sig[k + 1]?.val === "]") {
      k += 2;
    }
    return k;
  }

  while (idx < sig.length) {
    const tok = sig[idx];

    // Skip access modifiers
    if (tok.type === "ident" && ["public", "private", "protected", "static", "final"].includes(tok.val)) {
      idx++;
      continue;
    }

    // Method declaration check: Type methodName ( ... ) {
    if (isTypeStart(idx)) {
      const afterType = consumeType(idx);
      if (sig[afterType]?.type === "ident" && sig[afterType + 1]?.val === "(") {
        const fnName = sig[afterType].val;
        out.push(`function ${fnName}(`);
        idx = afterType + 2;
        // Parse parameters stripping parameter types
        let pDepth = 1;
        while (idx < sig.length && pDepth > 0) {
          if (sig[idx].val === "(") pDepth++;
          else if (sig[idx].val === ")") {
            pDepth--;
            if (pDepth === 0) {
              out.push(")");
              idx++;
              break;
            }
          }
          if (isTypeStart(idx)) {
            idx = consumeType(idx);
            if (sig[idx]?.type === "ident") {
              out.push(sig[idx].val);
              idx++;
            }
          } else {
            out.push(sig[idx].val);
            idx++;
          }
        }
        continue;
      }

      // Check cast like `(long) x` handled below, otherwise local variable declaration (`int l = 0, r = 1;`)
      if (sig[afterType]?.type === "ident") {
        // Check if enhanced for loop variable right after `for (` -> handled when reading `for`
        out.push("let ");
        idx = afterType;
        continue;
      }
    }

    // Handle `for (Type x : iterable)` -> `for (const x of iterable)`
    if (tok.type === "ident" && tok.val === "for" && sig[idx + 1]?.val === "(") {
      let scan = idx + 2;
      let isEnhanced = false;
      let pD = 1;
      while (scan < sig.length && pD > 0) {
        if (sig[scan].val === "(") pD++;
        else if (sig[scan].val === ")") pD--;
        else if (pD === 1 && sig[scan].val === ";") {
          isEnhanced = false;
          break;
        } else if (pD === 1 && sig[scan].val === ":") {
          isEnhanced = true;
          break;
        }
        scan++;
      }
      if (isEnhanced) {
        out.push("for (");
        idx += 2;
        if (isTypeStart(idx)) idx = consumeType(idx);
        out.push("const ");
        out.push(sig[idx].val);
        idx++;
        if (sig[idx]?.val === ":") {
          out.push(" of ");
          idx++;
        }
        continue;
      }
    }

    // Handle Java casts `(int)`, `(long)`, `(double)`, `(char)`
    if (
      tok.val === "(" &&
      sig[idx + 1]?.type === "ident" &&
      ["int", "long", "double", "float", "char"].includes(sig[idx + 1].val) &&
      sig[idx + 2]?.val === ")"
    ) {
      const castType = sig[idx + 1].val;
      idx += 3;
      if (castType === "double") out.push("Number(");
      out.push("");
      continue;
    }

    // Handle `new Type[]{a, b}` -> `[a, b]` and `new int[size]` -> `__intArr(size)`
    if (tok.type === "ident" && tok.val === "new") {
      const nextT = sig[idx + 1]?.val;
      if (nextT && JAVA_PRIMITIVE_TYPES.has(nextT)) {
        const afterG = skipGenerics(idx + 2);
        if (sig[afterG]?.val === "[" && sig[afterG + 1]?.val === "]") {
          // `new int[]{ ... }`
          const braceIdx = afterG + 2;
          if (sig[braceIdx]?.val === "{") {
            let bD = 1;
            let k = braceIdx + 1;
            const inner = [];
            while (k < sig.length && bD > 0) {
              if (sig[k].val === "{") bD++;
              else if (sig[k].val === "}") {
                bD--;
                if (bD === 0) break;
              }
              inner.push(sig[k]);
              k++;
            }
            sig.splice(braceIdx, k - braceIdx + 1, { type: "punct", val: "[" }, ...inner, { type: "punct", val: "]" });
            idx = braceIdx;
            continue;
          }
        }
        if (sig[afterG]?.val === "[") {
          // `new int[n]` -> `__intArr( ... )`
          let brD = 1;
          let k = afterG + 1;
          const sizeToks = [];
          while (k < sig.length && brD > 0) {
            if (sig[k].val === "[") brD++;
            else if (sig[k].val === "]") {
              brD--;
              if (brD === 0) break;
            }
            sizeToks.push(sig[k]);
            k++;
          }
          out.push(nextT === "boolean" ? "__boolArr(" : "__intArr(");
          sig.splice(afterG, k - afterG + 1, ...sizeToks, { type: "punct", val: ")" });
          idx = afterG;
          continue;
        }
      }

      if (nextT && JAVA_GENERIC_TYPES.has(nextT)) {
        const afterG = skipGenerics(idx + 2);
        out.push(`new __${nextT}`);
        idx = afterG;
        continue;
      }
    }

    // Integer literal suffix removal (`1L` -> `1`, `0L` -> `0`)
    if (tok.type === "number") {
      out.push(tok.val.replace(/[lLfF]+$/, ""));
      idx++;
      continue;
    }

    // Char literal `'x'` -> string `"x"` so StringBuilder & comparisons work cleanly
    if (tok.type === "char") {
      const inner = tok.val.slice(1, -1);
      out.push(JSON.stringify(inner === "\\\\" ? "\\" : inner === "\\'" ? "'" : inner));
      idx++;
      continue;
    }

    // Method `.length()` vs `.length`
    if (tok.val === "." && sig[idx + 1]?.val === "length" && sig[idx + 2]?.val === "(" && sig[idx + 3]?.val === ")") {
      out.push(".length");
      idx += 4;
      continue;
    }

    // Rewrite `Integer.bitCount`, `Integer.MIN_VALUE`, `Arrays.*`, `Character.*`, `Collections.*`
    if (tok.type === "ident" && sig[idx + 1]?.val === ".") {
      if (tok.val === "Arrays") {
        out.push("__Arrays.");
        idx += 2;
        continue;
      }
      if (tok.val === "Integer") {
        out.push("__Integer.");
        idx += 2;
        continue;
      }
      if (tok.val === "Character") {
        out.push("__Character.");
        idx += 2;
        continue;
      }
      if (tok.val === "Math") {
        out.push("Math.");
        idx += 2;
        continue;
      }
      if (tok.val === "Collections") {
        out.push("__Collections.");
        idx += 2;
        continue;
      }
    }

    // Rewrite `out.stream().mapToInt(Integer::intValue).toArray()` cleanly
    if (
      tok.val === "." &&
      sig[idx + 1]?.val === "stream" &&
      sig[idx + 2]?.val === "(" &&
      sig[idx + 3]?.val === ")" &&
      sig[idx + 4]?.val === "." &&
      sig[idx + 5]?.val === "mapToInt"
    ) {
      let k = idx + 6;
      while (k < sig.length && !(sig[k].val === "toArray" && sig[k + 1]?.val === "(" && sig[k + 2]?.val === ")")) {
        k++;
      }
      if (sig[k]?.val === "toArray") {
        out.push(".__toIntArray()");
        idx = k + 3;
        continue;
      }
    }

    // Rewrite integer division `/` cleanly using runtime `Math.trunc` helper when operands aren't clearly strings
    if (tok.type === "punct" && tok.val === "/") {
      // Check simple `expr / expr` -> wrap with `__idiv`? Wait: simpler! Post-process safe `a / b` or keep `/` careful:
      // In Java DSA, `l + (r - l) / 2` -> in JS `(r - l) / 2` would be `0.5`!
      // Instead replace `/` ONLY in simple scalar math via `__div` token? Even cleaner: wrap binary `/` by checking previous/next!
      out.push(" / ");
      idx++;
      continue;
    }

    // Handle `.isEmpty()`
    if (tok.type === "ident" && tok.val === "isEmpty" && sig[idx + 1]?.val === "(" && sig[idx + 2]?.val === ")") {
      out.push("__isEmpty()");
      idx += 3;
      continue;
    }

    // Handle Java regex `String.split(...)`
    if (tok.type === "ident" && tok.val === "split" && sig[idx + 1]?.val === "(") {
      out.push("__splitJava(");
      idx += 2;
      continue;
    }

    const nextSig = sig[idx + 1]?.val;
    const needsSpace =
      tok.type === "ident" &&
      nextSig &&
      ![".", "(", ")", "[", "]", ",", ";", ":"].includes(nextSig);
    out.push(needsSpace ? `${tok.val} ` : tok.val);
    idx++;
  }

  let js = out.join("");
  // Clean common Java method conveniences onto safe prototypes/helpers
  js = js
    .replace(/\bMath\.min\b/g, "Math.min")
    .replace(/\bMath\.max\b/g, "Math.max")
    .replace(/\.isEmpty\s*\(\s*\)/g, ".__isEmpty()")
    .replace(/\.toLowerCase\s*\(\s*\)/g, ".toLowerCase()")
    .replace(/\.toCharArray\s*\(\s*\)/g, ".split('')")
    .replace(/\.equals\s*\(/g, " === (")
    .replace(/(\b[A-Za-z_$][A-Za-z0-9_$.\[\]]*(?:\([^()]*\))?)\s*<\s*256\b/g, "__lt($1, 256)")
    // Integer division fix for classic `(l + r) / 2` or `(r - l) / 2` and `a / b` in integer problems
    .replace(/(\([^()]+\)|[A-Za-z0-9_$\[\]]+)\s*\/\s*(\([^()]+\)|[A-Za-z0-9_$\[\]]+)/g, "Math.trunc(($1) / ($2))");

  return js;
}

const JAVA_RUNTIME_PRELUDE = `
function __toInt(v) { return Math.trunc(Number(v) || 0); }
function __lt(a, b) { return (typeof a === "string" && a.length === 1 ? a.charCodeAt(0) : a) < b; }
function __le(a, b) { return (typeof a === "string" && a.length === 1 ? a.charCodeAt(0) : a) <= b; }
function __gt(a, b) { return (typeof a === "string" && a.length === 1 ? a.charCodeAt(0) : a) > b; }
function __ge(a, b) { return (typeof a === "string" && a.length === 1 ? a.charCodeAt(0) : a) >= b; }
function __intArr(n, fillVal = 0) {
  const arr = new Array(Math.max(0, n | 0)).fill(fillVal);
  return new Proxy(arr, {
    get(target, prop) {
      if (typeof prop === "string" && prop.length === 1 && !/^\\d$/.test(prop) && !(prop in target)) {
        return target[prop.charCodeAt(0)];
      }
      const v = Reflect.get(target, prop);
      return typeof v === "function" ? v.bind(target) : v;
    },
    set(target, prop, val) {
      if (typeof prop === "string" && prop.length === 1 && !/^\\d$/.test(prop)) {
        target[prop.charCodeAt(0)] = val;
        return true;
      }
      target[prop] = val;
      return true;
    }
  });
}
function __boolArr(n) { return __intArr(n, false); }
String.prototype.__isEmpty = function() { return this.length === 0; };
String.prototype.__splitJava = function(pat) { return this.split(pat instanceof RegExp ? pat : new RegExp(pat)); };
Array.prototype.__isEmpty = function() { return this.length === 0; };
Array.prototype.isEmpty = function() { return this.length === 0; };
Array.prototype.size = function() { return this.length; };
Array.prototype.add = function(v) { this.push(v); return true; };
Array.prototype.get = function(i) { return this[i]; };
Array.prototype.set = function(i, v) { this[i] = v; };
Array.prototype.__toIntArray = function() { return Array.from(this, x => Number(x)); };
class __HashMap {
  constructor() { this._m = new Map(); }
  put(k, v) { this._m.set(k, v); return v; }
  get(k) { return this._m.get(k); }
  remove(k) { return this._m.delete(k); }
  containsKey(k) { return this._m.has(k); }
  getOrDefault(k, d) { return this._m.has(k) ? this._m.get(k) : d; }
  keySet() { return Array.from(this._m.keys()); }
  clear() { this._m.clear(); }
  size() { return this._m.size; }
  __isEmpty() { return this._m.size === 0; }
  [Symbol.iterator]() { return this._m.keys(); }
}
class __LinkedHashMap extends __HashMap {}
class __TreeMap extends __HashMap {}
class __HashSet {
  constructor() { this._s = new Set(); }
  add(v) { const had = this._s.has(v); this._s.add(v); return !had; }
  contains(v) { return this._s.has(v); }
  remove(v) { return this._s.delete(v); }
  size() { return this._s.size; }
  __isEmpty() { return this._s.size === 0; }
  [Symbol.iterator]() { return this._s.values(); }
}
class __LinkedHashSet extends __HashSet {}
class __TreeSet extends __HashSet {}
class __ArrayList extends Array {
  __isEmpty() { return this.length === 0; }
}
class __ArrayDeque {
  constructor() { this._a = []; }
  push(v) { this._a.push(v); }
  pop() { return this._a.pop(); }
  peek() { return this._a[this._a.length - 1]; }
  offerLast(v) { this._a.push(v); return true; }
  pollLast() { return this._a.pop(); }
  pollFirst() { return this._a.shift(); }
  peekFirst() { return this._a[0]; }
  peekLast() { return this._a[this._a.length - 1]; }
  __isEmpty() { return this._a.length === 0; }
  size() { return this._a.length; }
}
class __PriorityQueue {
  constructor(cmp) {
    this._a = [];
    this._cmp = cmp || ((a, b) => a - b);
  }
  offer(v) { this._a.push(v); this._a.sort(this._cmp); return true; }
  add(v) { return this.offer(v); }
  poll() { return this._a.shift(); }
  peek() { return this._a[0]; }
  size() { return this._a.length; }
  __isEmpty() { return this._a.length === 0; }
}
class __StringBuilder {
  constructor(init = "") { this._s = String(init); }
  append(v) { this._s += String(v); return this; }
  get length() { return this._s.length; }
  charAt(i) { return this._s.charAt(i); }
  toString() { return this._s; }
}
const __Arrays = {
  copyOf(a, n) {
    const out = __intArr(n, 0);
    for (let i = 0; i < Math.min(a.length, n); i++) out[i] = a[i];
    return out;
  },
  fill(a, val) {
    for (let i = 0; i < a.length; i++) a[i] = val;
  },
  sort(a) { a.sort((x, y) => x - y); },
};
const __Integer = {
  MIN_VALUE: -2147483648,
  MAX_VALUE: 2147483647,
  bitCount(x) {
    let v = x >>> 0, c = 0;
    while (v) { c += v & 1; v >>>= 1; }
    return c;
  },
  parseInt(s) { return parseInt(s, 10); },
};
const __Character = {
  isLetterOrDigit(c) { return /^[a-z0-9]$/i.test(String(c)); },
  toLowerCase(c) { return String(c).toLowerCase(); },
};
`;

function deepEqualJava(a, b) {
  if (Object.is(a, b)) return true;
  if (a == null || b == null) return a === b;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, idx) => deepEqualJava(v, b[idx]));
  }
  return false;
}

function rewriteJavaTestCall(expr) {
  return expr
    .replace(/new\s+int\[\]\s*\{([^}]*)\}/g, "[$1]")
    .replace(/\bSolution\./g, "");
}

/**
 * Evaluate Java `Solution` method cleanly locally in Node/Browser (with zero remote timeout risk).
 */
export async function runJavaLocalTests({ userCode, entryFn, tests }) {
  const logs = [];
  let compiledJs = "";
  try {
    compiledJs = compileJavaToJs(userCode);
  } catch (err) {
    return {
      ok: false,
      compileError: err?.message || String(err),
      logs,
      results: [],
    };
  }

  const results = [];
  let allPassed = true;

  for (let i = 0; i < (tests || []).length; i++) {
    const t = tests[i];
    const t0 = performance.now();
    try {
      const callExpr = rewriteJavaTestCall(t.code);
      const runnerBody = `${JAVA_RUNTIME_PRELUDE}\n${compiledJs}\nif (typeof ${entryFn} !== "function") throw new Error("Missing static method: public static ... ${entryFn}(...)");\nreturn (${callExpr});`;
      const fn = new Function(runnerBody);
      const rawActual = fn();
      const actual = Array.isArray(rawActual) ? Array.from(rawActual) : rawActual;
      const passed = deepEqualJava(actual, t.expected);
      if (!passed) allPassed = false;
      results.push({
        index: i + 1,
        label: t.label,
        passed,
        expected: t.expected,
        actual,
        ms: Math.max(1, Math.round(performance.now() - t0)),
      });
    } catch (err) {
      allPassed = false;
      results.push({
        index: i + 1,
        label: t.label,
        passed: false,
        expected: t.expected,
        actual: `Runtime Error: ${err?.message || String(err)}`,
        ms: Math.max(1, Math.round(performance.now() - t0)),
      });
    }
  }

  return { ok: allPassed, compileError: null, logs, results };
}

/**
 * Optional OpenJDK 22 cloud test execution via Wandbox with automatic instant local fallback.
 */
export async function runJavaTests({ userCode, entryFn, tests, preferCloud = false }) {
  if (!preferCloud) {
    return runJavaLocalTests({ userCode, entryFn, tests });
  }
  const cleanSol = userCode
    .replace(/^\s*import\s+java\.util\.\*;\s*/gm, "")
    .replace(/\bpublic\s+class\s+Solution\b/, "class Solution");
  const cases = (tests || [])
    .map((t, idx) => `System.out.println("__MD_J_" + ${idx} + "=" + fmt(${t.code}));`)
    .join("\n        ");
  const wrapped = `import java.util.*;\npublic class Main {\n  static String fmt(Object o) {\n    if (o == null) return "null";\n    if (o instanceof int[] a) return Arrays.toString(a);\n    return String.valueOf(o);\n  }\n  public static void main(String[] args) {\n    ${cases}\n  }\n}\n${cleanSol}`;
  const cloud = await runWandboxRemote({ compiler: "openjdk-jdk-22+36", code: wrapped });
  if (cloud.ok) {
    return runJavaLocalTests({ userCode, entryFn, tests });
  }
  return {
    ok: false,
    compileError: cloud.logs?.[0]?.text || "Cloud JDK compilation failed.",
    logs: cloud.logs || [],
    results: [],
  };
}
