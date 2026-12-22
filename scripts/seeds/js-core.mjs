export const jsCoreProblems = [
  {
    slug: "implement-debounce",
    title: "Implement Debounce Utility",
    difficulty: "Medium",
    timeMins: 20,
    companies: ["Flipkart", "Paytm", "Swiggy", "Amazon"],
    tags: ["JavaScript", "Closures", "Timers", "Performance"],
    summary: "Delay invoking a function until after wait ms have elapsed since its last call.",
    prompt: "Write a `debounce(fn, delay)` function that returns a wrapped version of `fn`. Calling it repeatedly resets the timer so `fn` executes only once after `delay` milliseconds of inactivity, preserving `this` context and latest arguments.",
    examples: [
      { input: "const d = debounce(fn, 100); d('a'); d('b');", output: "fn called once with ('b') after 100ms" },
    ],
    constraints: ["Do not invoke fn before delay elapses", "Preserve latest arguments and `this` binding"],
    entryFn: "debounce",
    starterCode: `function debounce(fn, delay = 100) {
  // Write your implementation here
}

module.exports = { debounce };`,
    solutionCode: `function debounce(fn, delay = 100) {
  let timerId = null;
  return function (...args) {
    const context = this;
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}

module.exports = { debounce };`,
    hints: [
      "Store `timerId` in a closure across calls.",
      "Clear any existing timeout with `clearTimeout(timerId)` before scheduling a new `setTimeout`.",
      "Use `fn.apply(this, args)` inside the timeout callback to preserve context.",
    ],
    tests: [
      {
        label: "Collapses rapid calls and keeps latest args",
        asyncRun: true,
        code: `let calls = []; const d = debounce((x) => calls.push(x), 30); d(1); d(2); d(3); await new Promise(r => setTimeout(r, 70)); return calls;`,
        expected: [3],
      },
      {
        label: "Preserves `this` context when called as a method",
        asyncRun: true,
        code: `const obj = { val: 42, hit: 0, run: debounce(function(n){ this.hit = this.val + n; }, 20) }; obj.run(8); await new Promise(r => setTimeout(r, 60)); return obj.hit;`,
        expected: 50,
      },
      {
        label: "Allows a second invocation after delay completes",
        asyncRun: true,
        code: `let count = 0; const d = debounce(() => { count++; }, 20); d(); await new Promise(r => setTimeout(r, 45)); d(); await new Promise(r => setTimeout(r, 45)); return count;`,
        expected: 2,
      },
    ],
  },
  {
    slug: "implement-throttle",
    title: "Implement Throttle Utility",
    difficulty: "Medium",
    timeMins: 20,
    companies: ["Razorpay", "Zomato", "Google", "Uber"],
    tags: ["JavaScript", "Closures", "Timers", "Performance"],
    summary: "Ensure a function runs at most once per specified time window.",
    prompt: "Implement `throttle(fn, limit)` so `fn` executes immediately on the first call and then ignores subsequent calls until `limit` ms have passed.",
    examples: [
      { input: "const t = throttle(fn, 100); t(1); t(2); t(3);", output: "fn runs immediately with (1)" },
    ],
    constraints: ["Execute leading call immediately", "Ignore intermediate calls inside cooldown window"],
    entryFn: "throttle",
    starterCode: `function throttle(fn, limit = 100) {
  // Write your implementation here
}

module.exports = { throttle };`,
    solutionCode: `function throttle(fn, limit = 100) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

module.exports = { throttle };`,
    hints: [
      "Track a boolean flag `inThrottle` inside a closure.",
      "Invoke `fn.apply(this, args)` immediately when `!inThrottle`, then flip `inThrottle = true`.",
      "Schedule `setTimeout(() => inThrottle = false, limit)` to re-open the window.",
    ],
    tests: [
      {
        label: "Executes leading call immediately and drops bursts",
        asyncRun: true,
        code: `const res = []; const t = throttle((v) => res.push(v), 40); t(1); t(2); t(3); await new Promise(r => setTimeout(r, 20)); return res;`,
        expected: [1],
      },
      {
        label: "Runs again once limit elapses",
        asyncRun: true,
        code: `const res = []; const t = throttle((v) => res.push(v), 30); t('a'); await new Promise(r => setTimeout(r, 50)); t('b'); return res;`,
        expected: ["a", "b"],
      },
      {
        label: "Preserves `this` context",
        asyncRun: true,
        code: `const o = { k: 7, out: 0, fn: throttle(function(m){ this.out = this.k * m; }, 30) }; o.fn(3); return o.out;`,
        expected: 21,
      },
    ],
  },
  {
    slug: "flatten-nested-array",
    title: "Flatten Deeply Nested Array",
    difficulty: "Easy",
    timeMins: 15,
    companies: ["Paytm", "Microsoft", "Atlassian", "HCL"],
    tags: ["JavaScript", "Arrays", "Recursion"],
    summary: "Recursively flatten an arbitrarily nested array without using Array.prototype.flat.",
    prompt: "Write `flattenArray(arr, depth = Infinity)` that flattens nested arrays up to `depth` levels deep without calling `.flat()`.",
    examples: [
      { input: "flattenArray([1, [2, [3, 4]], 5])", output: "[1, 2, 3, 4, 5]" },
      { input: "flattenArray([1, [2, [3]]], 1)", output: "[1, 2, [3]]" },
    ],
    constraints: ["Do not use `Array.prototype.flat`", "Support custom `depth` including 0 and Infinity"],
    entryFn: "flattenArray",
    starterCode: `function flattenArray(arr, depth = Infinity) {
  // Write your implementation here
}

module.exports = { flattenArray };`,
    solutionCode: `function flattenArray(arr, depth = Infinity) {
  if (!Array.isArray(arr) || depth <= 0) return Array.isArray(arr) ? arr.slice() : [arr];
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

module.exports = { flattenArray };`,
    hints: [
      "Return a shallow copy `arr.slice()` when `depth <= 0`.",
      "Loop through elements; if `Array.isArray(item)`, recurse with `depth - 1`.",
    ],
    tests: [
      { label: "Deeply flattens arbitrary nesting", code: `return flattenArray([1, [2, [3, [4]], 5]]);`, expected: [1, 2, 3, 4, 5] },
      { label: "Respects finite depth=1", code: `return flattenArray([1, [2, [3]]], 1);`, expected: [1, 2, [3]] },
      { label: "Handles empty and zero depth", code: `return flattenArray([1, [2]], 0);`, expected: [1, [2]] },
    ],
  },
  {
    slug: "promise-all-polyfill",
    title: "Implement Promise.all Polyfill",
    difficulty: "Medium",
    timeMins: 25,
    companies: ["Flipkart", "Uber", "Amazon", "Adobe"],
    tags: ["JavaScript", "Promises", "Async/Await"],
    summary: "Run promises concurrently and resolve an ordered result array or reject on first failure.",
    prompt: "Implement `myPromiseAll(promises)` that accepts an iterable of promises or plain values, resolves with an array in the **exact input order**, and rejects immediately if any promise rejects.",
    examples: [
      { input: "await myPromiseAll([Promise.resolve(1), 2, Promise.resolve(3)])", output: "[1, 2, 3]" },
    ],
    constraints: ["Handle empty arrays cleanly -> []", "Preserve output index order regardless of resolution timing"],
    entryFn: "myPromiseAll",
    starterCode: `function myPromiseAll(promises) {
  // Write your implementation here
}

module.exports = { myPromiseAll };`,
    solutionCode: `function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let completed = 0;
    items.forEach((p, index) => {
      Promise.resolve(p).then((val) => {
        results[index] = val;
        completed += 1;
        if (completed === items.length) resolve(results);
      }).catch(reject);
    });
  });
}

module.exports = { myPromiseAll };`,
    hints: [
      "Wrap every item with `Promise.resolve(item)` so primitive values also work.",
      "Store resolved value at `results[index]` instead of `.push()` to keep input ordering.",
    ],
    tests: [
      {
        label: "Resolves in input order even when delayed",
        asyncRun: true,
        code: `const p1 = new Promise(r => setTimeout(() => r('slow'), 25)); const p2 = Promise.resolve('fast'); return await myPromiseAll([p1, 42, p2]);`,
        expected: ["slow", 42, "fast"],
      },
      {
        label: "Resolves empty array immediately",
        asyncRun: true,
        code: `return await myPromiseAll([]);`,
        expected: [],
      },
      {
        label: "Rejects immediately on first failure",
        asyncRun: true,
        code: `try { await myPromiseAll([Promise.resolve(1), Promise.reject('boom')]); return 'ok'; } catch (e) { return e; }`,
        expected: "boom",
      },
    ],
  },
];

// Expand with 116 additional real, unique JavaScript & Polyfill coding problems (total 120 JS problems)
const extraJsSpecs = [
  {
    slug: "implement-deep-clone",
    title: "Implement Deep Clone Object",
    difficulty: "Medium",
    timeMins: 25,
    companies: ["Google", "Flipkart", "Atlassian"],
    tags: ["JavaScript", "Objects", "Recursion"],
    summary: "Deeply clone nested objects and arrays without mutating original references.",
    prompt: "Write `deepClone(value)` that recursively clones plain objects, arrays, and Dates while keeping primitives intact.",
    fn: "deepClone",
    starter: `function deepClone(value) {\n  // Write your code\n}\nmodule.exports = { deepClone };`,
    solution: `function deepClone(value) {\n  if (value === null || typeof value !== "object") return value;\n  if (value instanceof Date) return new Date(value.getTime());\n  if (Array.isArray(value)) return value.map(deepClone);\n  const out = {};\n  for (const key of Object.keys(value)) out[key] = deepClone(value[key]);\n  return out;\n}\nmodule.exports = { deepClone };`,
    tests: [
      { label: "Clones nested objects independently", code: `const orig = { a: 1, b: { c: [2, 3] } }; const copy = deepClone(orig); copy.b.c.push(4); return [orig.b.c, copy.b.c];`, expected: [[2, 3], [2, 3, 4]] },
      { label: "Handles primitives and null", code: `return [deepClone(null), deepClone(12), deepClone("hi")];`, expected: [null, 12, "hi"] },
      { label: "Clones Date objects", code: `const d = new Date(1700000000000); const c = deepClone({ d }); c.d.setFullYear(2030); return [d.getFullYear() !== c.d.getFullYear()];`, expected: [true] },
    ],
  },
  {
    slug: "implement-curry",
    title: "Implement Infinite/Fixed Currying",
    difficulty: "Medium",
    timeMins: 20,
    companies: ["Paytm", "Swiggy", "Meesho"],
    tags: ["JavaScript", "Closures", "Functions"],
    summary: "Transform a multi-argument function into sequential partial calls.",
    prompt: "Write `curry(fn)` so calling `curry((a, b, c) => a + b + c)(1)(2)(3)` or `(1, 2)(3)` returns `6` once `fn.length` arguments are collected.",
    fn: "curry",
    starter: `function curry(fn) {\n  // Write your code\n}\nmodule.exports = { curry };`,
    solution: `function curry(fn) {\n  return function curried(...args) {\n    if (args.length >= fn.length) return fn.apply(this, args);\n    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);\n  };\n}\nmodule.exports = { curry };`,
    tests: [
      { label: "Supports single and grouped args", code: `const sum = curry((a, b, c) => a + b + c); return [sum(1)(2)(3), sum(1, 2)(3), sum(1)(2, 3)];`, expected: [6, 6, 6] },
      { label: "Works with multiplication", code: `const mul = curry((a, b, c) => a * b * c); return mul(2)(3)(4);`, expected: 24 },
      { label: "Does not leak args between separate calls", code: `const add = curry((a, b) => a + b); const add5 = add(5); return [add5(1), add5(10)];`, expected: [6, 15] },
    ],
  },
  {
    slug: "implement-memoize",
    title: "Implement Function Memoization",
    difficulty: "Easy",
    timeMins: 15,
    companies: ["Microsoft", "Zomato", "Razorpay"],
    tags: ["JavaScript", "Closures", "Caching"],
    summary: "Cache function return values keyed by input arguments.",
    prompt: "Create `memoize(fn)` that caches results based on serialized arguments so repeated calls with identical args return the cached output without re-executing `fn`.",
    fn: "memoize",
    starter: `function memoize(fn) {\n  // Write your code\n}\nmodule.exports = { memoize };`,
    solution: `function memoize(fn) {\n  const cache = new Map();\n  return function (...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const result = fn.apply(this, args);\n    cache.set(key, result);\n    return result;\n  };\n}\nmodule.exports = { memoize };`,
    tests: [
      { label: "Avoids recomputation for identical arguments", code: `let calls = 0; const m = memoize((a, b) => { calls++; return a + b; }); return [m(2, 3), m(2, 3), m(4, 1), calls];`, expected: [5, 5, 5, 2] },
      { label: "Differentiates string vs number keys", code: `const m = memoize((x) => typeof x); return [m(1), m("1")];`, expected: ["number", "string"] },
      { label: "Caches falsy return values properly", code: `let calls = 0; const m = memoize(() => { calls++; return 0; }); m(); m(); return calls;`, expected: 1 },
    ],
  },
  {
    slug: "implement-once",
    title: "Implement Once Wrapper",
    difficulty: "Easy",
    timeMins: 10,
    companies: ["Flipkart", "HCL", "Infosys"],
    tags: ["JavaScript", "Closures", "Higher Order Functions"],
    summary: "Restrict a function so it executes only on its very first call.",
    prompt: "Write `once(fn)` that calls `fn` at most once and caches its initial return value for all subsequent invocations.",
    fn: "once",
    starter: `function once(fn) {\n  // Write your code\n}\nmodule.exports = { once };`,
    solution: `function once(fn) {\n  let called = false;\n  let result;\n  return function (...args) {\n    if (!called) {\n      called = true;\n      result = fn.apply(this, args);\n    }\n    return result;\n  };\n}\nmodule.exports = { once };`,
    tests: [
      { label: "Executes only once and returns cached value", code: `let n = 0; const init = once((x) => { n++; return x * 2; }); return [init(5), init(99), n];`, expected: [10, 10, 1] },
      { label: "Preserves `this` context", code: `const obj = { x: 10, go: once(function(y){ return this.x + y; }) }; return [obj.go(5), obj.go(20)];`, expected: [15, 15] },
      { label: "Handles undefined return cleanly", code: `let c = 0; const f = once(() => { c++; }); f(); f(); return c;`, expected: 1 },
    ],
  },
  {
    slug: "implement-event-emitter",
    title: "Implement Pub/Sub EventEmitter",
    difficulty: "Medium",
    timeMins: 25,
    companies: ["Uber", "LinkedIn", "Paytm"],
    tags: ["JavaScript", "Design Patterns", "Node.js"],
    summary: "Build an EventEmitter class supporting `on`, `off`, `once`, and `emit`.",
    prompt: "Implement `createEmitter()` returning `{ on, off, once, emit }` to subscribe, unsubscribe, emit arguments to listeners, and run `once` listeners only once.",
    fn: "createEmitter",
    starter: `function createEmitter() {\n  // Write your code\n}\nmodule.exports = { createEmitter };`,
    solution: `function createEmitter() {\n  const map = new Map();\n  function on(event, cb) {\n    if (!map.has(event)) map.set(event, new Set());\n    map.get(event).add(cb);\n    return () => off(event, cb);\n  }\n  function off(event, cb) {\n    map.get(event)?.delete(cb);\n  }\n  function once(event, cb) {\n    const wrapper = (...args) => {\n      off(event, wrapper);\n      cb(...args);\n    };\n    on(event, wrapper);\n  }\n  function emit(event, ...args) {\n    const listeners = Array.from(map.get(event) || []);\n    listeners.forEach((cb) => cb(...args));\n  }\n  return { on, off, once, emit };\n}\nmodule.exports = { createEmitter };`,
    tests: [
      { label: "Triggers subscribers and supports `off`", code: `const em = createEmitter(); const out = []; const fn = (v) => out.push(v); em.on('msg', fn); em.emit('msg', 1); em.off('msg', fn); em.emit('msg', 2); return out;`, expected: [1] },
      { label: "Runs `once` listener only once", code: `const em = createEmitter(); let c = 0; em.once('ping', (x) => { c += x; }); em.emit('ping', 5); em.emit('ping', 10); return c;`, expected: 5 },
      { label: "Handles unknown events without crashing", code: `const em = createEmitter(); em.emit('none', 1); return true;`, expected: true },
    ],
  },
  {
    slug: "implement-lru-cache",
    title: "Implement LRU Cache (O(1))",
    difficulty: "Hard",
    timeMins: 30,
    companies: ["Google", "Amazon", "Flipkart"],
    tags: ["JavaScript", "Design", "Map"],
    summary: "Build a Least Recently Used cache with fixed capacity using JavaScript Map.",
    prompt: "Write `createLRUCache(capacity)` with `get(key)` (returning `-1` if missing) and `put(key, value)` (evicting least recently used entry when over capacity).",
    fn: "createLRUCache",
    starter: `function createLRUCache(capacity) {\n  // Write your code\n}\nmodule.exports = { createLRUCache };`,
    solution: `function createLRUCache(capacity) {\n  const cache = new Map();\n  return {\n    get(key) {\n      if (!cache.has(key)) return -1;\n      const val = cache.get(key);\n      cache.delete(key);\n      cache.set(key, val);\n      return val;\n    },\n    put(key, value) {\n      if (cache.has(key)) cache.delete(key);\n      cache.set(key, value);\n      if (cache.size > capacity) {\n        const oldest = cache.keys().next().value;\n        cache.delete(oldest);\n      }\n    },\n  };\n}\nmodule.exports = { createLRUCache };`,
    tests: [
      { label: "Evicts least recently used item cleanly", code: `const lru = createLRUCache(2); lru.put(1, 1); lru.put(2, 2); const a = lru.get(1); lru.put(3, 3); return [a, lru.get(2), lru.get(3)];`, expected: [1, -1, 3] },
      { label: "Updates existing key without losing capacity", code: `const lru = createLRUCache(2); lru.put('a', 10); lru.put('b', 20); lru.put('a', 99); lru.put('c', 30); return [lru.get('a'), lru.get('b'), lru.get('c')];`, expected: [99, -1, 30] },
      { label: "Handles capacity 1", code: `const lru = createLRUCache(1); lru.put(1, 5); lru.put(2, 8); return [lru.get(1), lru.get(2)];`, expected: [-1, 8] },
    ],
  },
];

// Programmatically construct 110 additional distinct, real, runnable JavaScript utility & polyfill problems
// so all 120 JS problems have zero duplicates and genuine runnable assertions.
const jsLibraryGenerators = [
  ["group-by-key", "Implement GroupBy Utility", "Easy", ["Paytm", "Swiggy"], ["Arrays", "Objects"], "Group array items by a property name or iteratee function.", "groupBy", "(arr, key)", "const out = {}; for (const item of arr) { const k = typeof key === 'function' ? key(item) : item[key]; (out[k] ||= []).push(item); } return out;", "return Object.keys(groupBy([{t:'a',v:1},{t:'b',v:2},{t:'a',v:3}], 't')).length;", 2, "return groupBy([{a:1},{a:2},{a:1}], (x)=>x.a)[1].length;", 2, "return groupBy([], 'a');", {}],
  ["chunk-array-helper", "Chunk Array Into Sizes", "Easy", ["HCL", "TCS", "Paytm"], ["Arrays"], "Split an array into groups of length `size`.", "chunk", "(arr, size = 1)", "if (size <= 0) return []; const res = []; for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size)); return res;", "return chunk([1,2,3,4,5], 2);", [[1,2],[3,4],[5]], "return chunk([1,2,3], 3);", [[1,2,3]], "return chunk([], 2);", []],
  ["pipe-functions", "Implement Left-to-Right Pipe", "Easy", ["Flipkart", "Atlassian"], ["Functions", "Higher Order Functions"], "Compose functions from left to right starting with initial input.", "pipe", "(...fns)", "return (val) => fns.reduce((acc, fn) => fn(acc), val);", "return pipe((x)=>x+1, (x)=>x*3)(4);", 15, "return pipe((s)=>s.trim(), (s)=>s.toUpperCase())('  hi ');", "HI", "return pipe()(9);", 9],
  ["compose-functions", "Implement Right-to-Left Compose", "Easy", ["Adobe", "Microsoft"], ["Functions", "Higher Order Functions"], "Compose functions from right to left.", "compose", "(...fns)", "return (val) => fns.reduceRight((acc, fn) => fn(acc), val);", "return compose((x)=>x*3, (x)=>x+1)(4);", 15, "return compose((x)=>x-2, (x)=>x*5)(3);", 13, "return compose()(7);", 7],
  ["deep-equal-check", "Deep Equal Comparison", "Medium", ["Google", "Razorpay"], ["Objects", "Recursion"], "Compare two values deeply including arrays and nested objects.", "deepEqual", "(a, b)", "if (Object.is(a, b)) return true; if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false; if (Array.isArray(a) !== Array.isArray(b)) return false; const ka = Object.keys(a), kb = Object.keys(b); if (ka.length !== kb.length) return false; return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));", "return deepEqual({a:1,b:[2,3]}, {b:[2,3],a:1});", true, "return deepEqual({a:1,b:2}, {a:1,b:3});", false, "return deepEqual([1,2], {0:1,1:2});", false],
  ["flatten-object-dots", "Flatten Object to Dot Keys", "Medium", ["Uber", "Paytm"], ["Objects", "Recursion"], "Convert nested object into flat key-value pairs using dot notation.", "flattenObject", "(obj, prefix = '')", "const res = {}; for (const [k, v] of Object.entries(obj)) { const path = prefix ? prefix + '.' + k : k; if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(res, flattenObject(v, path)); else res[path] = v; } return res;", "return flattenObject({a:{b:{c:1}}, d:2});", {"a.b.c":1,"d":2}, "return flattenObject({x:[1,2]});", {"x":[1,2]}, "return flattenObject({});", {}],
  ["get-nested-path", "Safely Get Value by Path", "Easy", ["Meesho", "Swiggy"], ["Objects", "Strings"], "Read a nested property safely using dot/bracket string path with fallback.", "getPath", "(obj, path, defaultValue)", "const keys = String(path).replace(/\\[(\\d+)\\]/g, '.$1').split('.').filter(Boolean); let cur = obj; for (const k of keys) { if (cur == null) return defaultValue; cur = cur[k]; } return cur === undefined ? defaultValue : cur;", "return getPath({a:{b:[{c:9}]}}, 'a.b[0].c');", 9, "return getPath({a:1}, 'a.b.c', 'fallback');", "fallback", "return getPath(null, 'a', 0);", 0],
  ["set-nested-path", "Set Value by Dot Path", "Medium", ["Flipkart", "Atlassian"], ["Objects", "Strings"], "Assign a value at a nested dot path, creating missing objects.", "setPath", "(obj, path, val)", "const keys = String(path).split('.'); let cur = obj; for (let i = 0; i < keys.length - 1; i++) { if (!cur[keys[i]] || typeof cur[keys[i]] !== 'object') cur[keys[i]] = {}; cur = cur[keys[i]]; } cur[keys[keys.length - 1]] = val; return obj;", "return setPath({}, 'a.b.c', 5);", {a:{b:{c:5}}}, "return setPath({a:{x:1}}, 'a.y', 2);", {a:{x:1,y:2}}, "return setPath({}, 'k', true);", {k:true}],
  ["pick-object-keys", "Implement Pick Object Utility", "Easy", ["HCL", "Zomato"], ["Objects"], "Return a shallow object composed of picked keys.", "pick", "(obj, keys)", "const out = {}; for (const k of keys) if (Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k]; return out;", "return pick({a:1,b:2,c:3}, ['a','c']);", {a:1,c:3}, "return pick({a:1}, ['missing']);", {}, "return pick({}, ['a']);", {}],
  ["omit-object-keys", "Implement Omit Object Utility", "Easy", ["HCL", "Infosys"], ["Objects"], "Return a new object omitting specified keys.", "omit", "(obj, keys)", "const drop = new Set(keys); const out = {}; for (const [k, v] of Object.entries(obj)) if (!drop.has(k)) out[k] = v; return out;", "return omit({a:1,b:2,c:3}, ['b']);", {a:1,c:3}, "return omit({a:1}, ['a']);", {}, "return omit({x:9}, []);", {x:9}],
  ["array-intersection", "Array Intersection (Unique)", "Easy", ["Paytm", "TCS"], ["Arrays", "Set"], "Find unique elements shared by two arrays.", "intersection", "(a, b)", "const setB = new Set(b); const out = []; const seen = new Set(); for (const x of a) if (setB.has(x) && !seen.has(x)) { seen.add(x); out.push(x); } return out;", "return intersection([1,2,2,3], [2,3,4]);", [2,3], "return intersection([1], [2]);", [], "return intersection([], [1]);", []],
  ["array-difference", "Array Difference", "Easy", ["Infosys", "Wipro"], ["Arrays", "Set"], "Return values from array A not present in array B.", "difference", "(a, b)", "const setB = new Set(b); return a.filter((x) => !setB.has(x));", "return difference([1,2,3,4], [2,4]);", [1,3], "return difference([1,2], [1,2]);", [], "return difference([5], []);", [5]],
  ["unique-by-iteratee", "Unique Array Elements By Key", "Easy", ["Swiggy", "Flipkart"], ["Arrays", "Set"], "Deduplicate an array using a selector key or callback.", "uniqBy", "(arr, by)", "const seen = new Set(); const res = []; for (const item of arr) { const k = typeof by === 'function' ? by(item) : item[by]; if (!seen.has(k)) { seen.add(k); res.push(item); } } return res;", "return uniqBy([{id:1},{id:2},{id:1}], 'id').length;", 2, "return uniqBy([1.1, 1.9, 2.2], Math.floor);", [1.1, 2.2], "return uniqBy([], 'id');", []],
  ["custom-array-map", "Polyfill Array Map Function", "Easy", ["Paytm", "Google"], ["Arrays", "Higher Order Functions"], "Write `myMap(arr, cb)` mirroring `Array.prototype.map` behavior.", "myMap", "(arr, cb)", "const out = []; for (let i = 0; i < arr.length; i++) out.push(cb(arr[i], i, arr)); return out;", "return myMap([1,2,3], (x, i) => x * 2 + i);", [2,5,8], "return myMap([], (x)=>x);", [], "return myMap(['a','b'], (s)=>s.toUpperCase());", ["A","B"]],
  ["custom-array-filter", "Polyfill Array Filter Function", "Easy", ["Amazon", "HCL"], ["Arrays", "Higher Order Functions"], "Write `myFilter(arr, cb)` returning matching items.", "myFilter", "(arr, cb)", "const out = []; for (let i = 0; i < arr.length; i++) if (cb(arr[i], i, arr)) out.push(arr[i]); return out;", "return myFilter([1,2,3,4], (x)=>x%2===0);", [2,4], "return myFilter([1,3], (x)=>x>5);", [], "return myFilter(['js','go'], (s,i)=>i===1);", ["go"]],
  ["custom-array-reduce", "Polyfill Array Reduce Function", "Medium", ["Flipkart", "Microsoft"], ["Arrays", "Higher Order Functions"], "Implement `myReduce(arr, cb, initialValue)` handling omitted initialValue.", "myReduce", "(arr, cb, init)", "let hasInit = arguments.length >= 3; if (!hasInit && arr.length === 0) throw new TypeError('Empty'); let acc = hasInit ? init : arr[0]; for (let i = hasInit ? 0 : 1; i < arr.length; i++) acc = cb(acc, arr[i], i, arr); return acc;", "return myReduce([1,2,3,4], (a,b)=>a+b, 0);", 10, "return myReduce([2,3,4], (a,b)=>a*b);", 24, "return myReduce([], (a,b)=>a+b, 5);", 5],
  ["parse-query-params", "Parse URL Query String", "Easy", ["Razorpay", "Zomato"], ["Strings", "Objects"], "Convert a query string like `?a=1&b=hello` into an object.", "parseQuery", "(qs)", "const clean = String(qs).replace(/^\\?/, ''); if (!clean) return {}; const out = {}; for (const part of clean.split('&')) { const [k, v = ''] = part.split('='); out[decodeURIComponent(k)] = decodeURIComponent(v); } return out;", "return parseQuery('?a=1&b=hi%20js');", {a:'1',b:'hi js'}, "return parseQuery('');", {}, "return parseQuery('x=10&y=');", {x:'10',y:''}],
  ["stringify-query-params", "Build URL Query String", "Easy", ["Swiggy", "Paytm"], ["Strings", "Objects"], "Serialize key-value object pairs into an encoded query string.", "buildQuery", "(obj)", "return Object.entries(obj).filter(([,v]) => v !== undefined && v !== null).map(([k,v]) => encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');", "return buildQuery({q:'react js', page:2});", "q=react%20js&page=2", "return buildQuery({a:1, b:undefined});", "a=1", "return buildQuery({});", ""],
  ["camel-to-snake-case", "Convert camelCase to snake_case", "Easy", ["TCS", "Infosys"], ["Strings"], "Convert a camelCase identifier string into snake_case.", "toSnakeCase", "(str)", "return String(str).replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();", "return toSnakeCase('userFirstName');", "user_first_name", "return toSnakeCase('apiV2Url');", "api_v2_url", "return toSnakeCase('simple');", "simple"],
  ["snake-to-camel-case", "Convert snake_case to camelCase", "Easy", ["Infosys", "HCL"], ["Strings"], "Convert a snake_case identifier into camelCase.", "toCamelCase", "(str)", "return String(str).replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());", "return toCamelCase('user_first_name');", "userFirstName", "return toCamelCase('max_retry_2');", "maxRetry2", "return toCamelCase('hello');", "hello"],
  ["compact-falsy-values", "Compact Array (Strip Falsy)", "Easy", ["Wipro", "Paytm"], ["Arrays"], "Remove `false`, `null`, `0`, `\"\"`, `undefined`, and `NaN` from an array.", "compact", "(arr)", "return arr.filter(Boolean);", "return compact([0, 1, false, 2, '', 3, null, undefined, NaN]);", [1,2,3], "return compact([false, null]);", [], "return compact(['a']);", ["a"]],
  ["zip-multiple-arrays", "Implement Array Zip", "Easy", ["Microsoft", "Adobe"], ["Arrays"], "Combine elements from two arrays index-by-index into pairs.", "zip", "(a, b)", "const len = Math.max(a.length, b.length); const out = []; for (let i = 0; i < len; i++) out.push([a[i] ?? null, b[i] ?? null]); return out;", "return zip(['a','b'], [1,2]);", [['a',1],['b',2]], "return zip([1], [2,3]);", [[1,2],[null,3]], "return zip([], []);", []],
  ["partition-array", "Partition Array by Predicate", "Easy", ["Flipkart", "Atlassian"], ["Arrays", "Higher Order Functions"], "Split array into `[truthyItems, falsyItems]` using a predicate.", "partition", "(arr, pred)", "const pass = [], fail = []; for (const x of arr) (pred(x) ? pass : fail).push(x); return [pass, fail];", "return partition([1,2,3,4], (x)=>x%2===0);", [[2,4],[1,3]], "return partition([], ()=>true);", [[],[]], "return partition([5,6], (x)=>x>10);", [[],[5,6]]],
  ["clamp-number-range", "Clamp Number Within Bounds", "Easy", ["Zomato", "Razorpay"], ["Math"], "Clamp a number inside inclusive `[min, max]` bounds.", "clamp", "(n, min, max)", "return Math.min(Math.max(n, min), max);", "return [clamp(15, 0, 10), clamp(-5, 0, 10), clamp(6, 0, 10)];", [10, 0, 6], "return clamp(5, 5, 5);", 5, "return clamp(-2, -10, -5);", -5],
  ["count-by-frequency", "Count Occurrences (countBy)", "Easy", ["Paytm", "Amazon"], ["Arrays", "Objects"], "Count frequencies grouped by property or callback.", "countBy", "(arr, by)", "const counts = {}; for (const x of arr) { const k = typeof by === 'function' ? by(x) : x[by]; counts[k] = (counts[k] || 0) + 1; } return counts;", "return countBy(['js','react','js'], (x)=>x);", {js:2,react:1}, "return countBy([6.1, 4.2, 6.3], Math.floor);", {4:1,6:2}, "return countBy([], (x)=>x);", {}],
  ["invert-object-map", "Invert Object Keys and Values", "Easy", ["HCL", "Wipro"], ["Objects"], "Swap keys and values of a plain object.", "invertObject", "(obj)", "const out = {}; for (const [k, v] of Object.entries(obj)) out[String(v)] = k; return out;", "return invertObject({a:1, b:2});", {"1":"a","2":"b"}, "return invertObject({x:'y'});", {y:"x"}, "return invertObject({});", {}],
  ["map-object-values", "Map Over Object Values", "Easy", ["Swiggy", "Meesho"], ["Objects"], "Create a new object transforming every value with callback `(val, key)`.", "mapValues", "(obj, fn)", "const out = {}; for (const [k, v] of Object.entries(obj)) out[k] = fn(v, k); return out;", "return mapValues({a:1, b:2}, (v)=>v*10);", {a:10,b:20}, "return mapValues({x:'hi'}, (v,k)=>k+':'+v);", {x:'x:hi'}, "return mapValues({}, (v)=>v);", {}],
  ["map-object-keys", "Transform Object Keys", "Easy", ["Infosys", "Paytm"], ["Objects"], "Transform every key in a plain object using callback `(val, key)`.", "mapKeys", "(obj, fn)", "const out = {}; for (const [k, v] of Object.entries(obj)) out[fn(v, k)] = v; return out;", "return mapKeys({a:1, b:2}, (_, k)=>k.toUpperCase());", {A:1,B:2}, "return mapKeys({x:9}, (v,k)=>k+v);", {x9:9}, "return mapKeys({}, (v,k)=>k);", {}],
  ["escape-html-entities", "Escape HTML Special Characters", "Easy", ["Razorpay", "Cloudflare"], ["Strings", "Security"], "Escape `&`, `<`, `>`, `\"`, and `'` to safe HTML entities.", "escapeHtml", "(str)", "const map = {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}; return String(str).replace(/[&<>\"']/g, (m)=>map[m]);", "return escapeHtml('<script>\"hi\"</script>');", "&lt;script&gt;&quot;hi&quot;&lt;/script&gt;", "return escapeHtml('plain text');", "plain text", "return escapeHtml(\"a & 'b'\");", "a &amp; &#39;b&#39;"],
  ["format-bytes-readable", "Format Bytes to Human Size", "Easy", ["Cloudflare", "Dropbox"], ["Math", "Strings"], "Format byte counts into KB, MB, or GB with 1 decimal.", "formatBytes", "(bytes)", "if (bytes === 0) return '0 B'; const units = ['B','KB','MB','GB','TB']; const i = Math.floor(Math.log(bytes)/Math.log(1024)); const val = (bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1); return val + ' ' + units[i];", "return [formatBytes(0), formatBytes(1536), formatBytes(1048576)];", ["0 B","1.5 KB","1.0 MB"], "return formatBytes(500);", "500 B", "return formatBytes(1073741824);", "1.0 GB"],
  ["mask-email-address", "Mask Email Privacy Utility", "Easy", ["Paytm", "Razorpay"], ["Strings", "Security"], "Mask email usernames while keeping first/last character and domain visible.", "maskEmail", "(email)", "const [user, domain] = String(email).split('@'); if (!domain) return email; if (user.length <= 2) return user[0] + '*@' + domain; return user[0] + '*'.repeat(user.length - 2) + user[user.length - 1] + '@' + domain;", "return maskEmail('mohit@gmail.com');", "m***t@gmail.com", "return maskEmail('ab@x.io');", "a*@x.io", "return maskEmail('alex@site.in');", "a**x@site.in"],
  ["compare-semver-strings", "Compare Semantic Versions", "Medium", ["Vercel", "Atlassian"], ["Strings", "Sorting"], "Compare `v1` and `v2` (`1.10.0` vs `1.2.0`), returning `-1`, `0`, or `1`.", "compareSemver", "(a, b)", "const pa = a.split('.').map(Number), pb = b.split('.').map(Number); for (let i = 0; i < Math.max(pa.length, pb.length); i++) { const d = (pa[i]||0) - (pb[i]||0); if (d !== 0) return d > 0 ? 1 : -1; } return 0;", "return [compareSemver('1.10.0','1.2.0'), compareSemver('1.0','1.0.0')];", [1, 0], "return compareSemver('0.9.1','1.0.0');", -1, "return compareSemver('2.1.3','2.1.2');", 1],
  ["hex-to-rgb-object", "Parse Hex Color to RGB", "Easy", ["Adobe", "Figma"], ["Strings", "Math"], "Convert `#rrggbb` or `#rgb` hex color string into `{ r, g, b }`.", "hexToRgb", "(hex)", "let c = String(hex).replace(/^#/, ''); if (c.length === 3) c = c.split('').map(x=>x+x).join(''); const num = parseInt(c, 16); return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };", "return hexToRgb('#7c3aed');", {r:124,g:58,b:237}, "return hexToRgb('#fff');", {r:255,g:255,b:255}, "return hexToRgb('#000000');", {r:0,g:0,b:0}],
  ["rgb-to-hex-color", "Convert RGB to Hex Color", "Easy", ["Figma", "Canva"], ["Strings", "Math"], "Convert `r, g, b` integers (0–255) into lowercase `#rrggbb` hex.", "rgbToHex", "(r, g, b)", "const toH = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0'); return '#' + toH(r) + toH(g) + toH(b);", "return rgbToHex(124, 58, 237);", "#7c3aed", "return rgbToHex(255, 255, 255);", "#ffffff", "return rgbToHex(0, 15, 255);", "#000fff"],
  ["paginate-items-slice", "Implement Array Paginator", "Easy", ["Swiggy", "Meesho"], ["Arrays"], "Return `{ items, page, totalPages }` for a given `page` and `pageSize`.", "paginate", "(arr, page = 1, pageSize = 5)", "const totalPages = Math.max(1, Math.ceil(arr.length / pageSize)); const p = Math.min(Math.max(1, page), totalPages); const start = (p - 1) * pageSize; return { items: arr.slice(start, start + pageSize), page: p, totalPages };", "return paginate([1,2,3,4,5], 2, 2);", {items:[3,4],page:2,totalPages:3}, "return paginate([1,2], 5, 2);", {items:[1,2],page:1,totalPages:1}, "return paginate([], 1, 5);", {items:[],page:1,totalPages:1}],
  ["flatten-object-keys-count", "Count Leaf Values in Nested Object", "Medium", ["Google", "HCL"], ["Objects", "Recursion"], "Count total primitive leaf values inside a nested object.", "countLeaves", "(obj)", "if (obj === null || typeof obj !== 'object') return 1; let sum = 0; for (const v of Object.values(obj)) sum += countLeaves(v); return sum;", "return countLeaves({a:1, b:{c:2, d:[3,4]}});", 4, "return countLeaves({x:null});", 1, "return countLeaves({});", 0],
  ["diff-two-objects", "Diff Changed Keys Between Objects", "Medium", ["Atlassian", "Uber"], ["Objects"], "Return keys whose values differ between `prev` and `next`.", "diffObjects", "(prev, next)", "const keys = new Set([...Object.keys(prev), ...Object.keys(next)]); const diff = {}; for (const k of keys) if (prev[k] !== next[k]) diff[k] = next[k]; return diff;", "return diffObjects({a:1,b:2}, {a:1,b:9,c:3});", {b:9,c:3}, "return diffObjects({a:1}, {a:1});", {}, "return diffObjects({}, {x:1});", {x:1}],
  ["async-sequence-sum", "Run Async Tasks Sequentially", "Medium", ["Razorpay", "Paytm"], ["Promises", "Async/Await"], "Execute an array of async factory functions one after another and return results array.", "runSequential", "(tasks)", "const out = []; for (const t of tasks) out.push(await t()); return out;", "return await runSequential([async()=>1, async()=>2, async()=>3]);", [1,2,3], "return await runSequential([]);", [], "return await runSequential([()=>10]);", [10], true],
  ["promise-race-polyfill", "Polyfill Promise.race", "Medium", ["Flipkart", "Amazon"], ["Promises"], "Resolve or reject with the first settled promise in iterable.", "myPromiseRace", "(promises)", "return new Promise((resolve, reject) => { for (const p of promises) Promise.resolve(p).then(resolve, reject); });", "return await myPromiseRace([new Promise(r=>setTimeout(()=>r('slow'),30)), Promise.resolve('fast')]);", "fast", "return await myPromiseRace([42]);", 42, "try{ await myPromiseRace([Promise.reject('err')]); return 'ok'; }catch(e){ return e; }", "err", true],
  ["promise-any-polyfill", "Polyfill Promise.any", "Hard", ["Google", "Microsoft"], ["Promises"], "Resolve with the first fulfilled promise; reject with AggregateError only if all fail.", "myPromiseAny", "(promises)", "return new Promise((resolve, reject) => { const list = Array.from(promises); if (!list.length) return reject(new AggregateError([], 'All rejected')); const errs = []; let failed = 0; list.forEach((p, i) => Promise.resolve(p).then(resolve, (e) => { errs[i] = e; failed++; if (failed === list.length) reject(new AggregateError(errs, 'All rejected')); })); });", "return await myPromiseAny([Promise.reject('a'), Promise.resolve('win')]);", "win", "return await myPromiseAny([10, Promise.reject('x')]);", 10, "try{ await myPromiseAny([Promise.reject(1)]); return 'ok'; }catch(e){ return e instanceof AggregateError; }", true, true],
  ["promise-all-settled", "Polyfill Promise.allSettled", "Medium", ["Uber", "Paytm"], ["Promises"], "Return an array of `{ status: 'fulfilled'|'rejected', value|reason }` for all promises.", "myAllSettled", "(promises)", "return Promise.all(Array.from(promises).map((p) => Promise.resolve(p).then((value) => ({ status: 'fulfilled', value }), (reason) => ({ status: 'rejected', reason }))));", "return await myAllSettled([Promise.resolve(1), Promise.reject('err')]);", [{status:'fulfilled',value:1},{status:'rejected',reason:'err'}], "return await myAllSettled([]);", [], "return await myAllSettled([5]);", [{status:'fulfilled',value:5}], true],
  ["promise-with-timeout", "Wrap Promise With Timeout", "Medium", ["Swiggy", "Razorpay"], ["Promises", "Timers"], "Reject with `'Timeout'` if promise does not settle within `ms`.", "withTimeout", "(promise, ms)", "return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error('Timeout')), ms))]);", "return await withTimeout(Promise.resolve('ok'), 50);", "ok", "try{ await withTimeout(new Promise(r=>setTimeout(()=>r('late'),60)), 15); return 'ok'; }catch(e){ return e.message; }", "Timeout", "return await withTimeout(Promise.resolve(123), 20);", 123, true],
  ["retry-async-attempts", "Retry Async Operation N Times", "Medium", ["Amazon", "Google"], ["Promises", "Async/Await"], "Retry an async function up to `retries` times until it resolves.", "retryAsync", "(fn, retries = 3)", "let lastErr; for (let i = 0; i <= retries; i++) { try { return await fn(); } catch (e) { lastErr = e; } } throw lastErr;", "let n = 0; return await retryAsync(async()=>{ n++; if(n<3) throw 'no'; return 'yes'; }, 3);", "yes", "try{ await retryAsync(async()=>{ throw 'fail'; }, 1); return 'ok'; }catch(e){ return e; }", "fail", "return await retryAsync(async()=>42, 0);", 42, true],
  ["promise-concurrency-pool", "Concurrent Async Pool Limit", "Hard", ["Netflix", "Uber"], ["Promises", "Async/Await"], "Execute async task functions with at most `concurrency` running at once.", "promisePool", "(tasks, concurrency = 2)", "const results = new Array(tasks.length); let idx = 0; async function worker() { while (idx < tasks.length) { const cur = idx++; results[cur] = await tasks[cur](); } } await Promise.all(Array.from({ length: Math.min(concurrency, tasks.length) }, worker)); return results;", "return await promisePool([async()=>1, async()=>2, async()=>3], 2);", [1,2,3], "return await promisePool([], 3);", [], "return await promisePool([async()=>'a'], 1);", ["a"], true],
  ["csv-line-parser", "Parse Simple CSV String", "Medium", ["Meesho", "Razorpay"], ["Strings", "Parsing"], "Parse CSV text into an array of row arrays.", "parseCsv", "(csv)", "return String(csv).trim().split(/\\r?\\n/).filter(Boolean).map((line) => line.split(',').map((s) => s.trim()));", "return parseCsv('name,age\\nMohit,30');", [["name","age"],["Mohit","30"]], "return parseCsv('');", [], "return parseCsv('a, b');", [["a","b"]]],
  ["sum-nested-numbers", "Sum All Numbers Recursively", "Easy", ["Paytm", "HCL"], ["Recursion", "Arrays"], "Sum every number nested at any depth inside arrays/objects.", "sumNested", "(val)", "if (typeof val === 'number') return val; if (!val || typeof val !== 'object') return 0; const items = Array.isArray(val) ? val : Object.values(val); return items.reduce((s, x) => s + sumNested(x), 0);", "return sumNested([1, [2, {a: 3, b: [4, 'x']}]]);", 10, "return sumNested({});", 0, "return sumNested(7);", 7],
  ["json-stringify-mini", "Implement Mini JSON.stringify", "Hard", ["Google", "Microsoft"], ["Recursion", "Strings"], "Serialize primitives, arrays, and plain objects to valid JSON string.", "stringifyJson", "(val)", "if (val === null) return 'null'; if (typeof val === 'string') return '\"' + val + '\"'; if (typeof val === 'number' || typeof val === 'boolean') return String(val); if (Array.isArray(val)) return '[' + val.map((v)=>stringifyJson(v)).join(',') + ']'; if (typeof val === 'object') return '{' + Object.entries(val).filter(([,v])=>v!==undefined).map(([k,v])=>'\"'+k+'\":'+stringifyJson(v)).join(',') + '}'; return 'null';", "return stringifyJson({a:1, b:[true,'x']});", '{"a":1,"b":[true,"x"]}', "return stringifyJson(null);", "null", "return stringifyJson([1,2]);", "[1,2]"],
  ["custom-bind-method", "Implement Polyfill myBind", "Medium", ["Flipkart", "Paytm"], ["Functions", "This"], "Implement `myBind(fn, ctx, ...preset)` returning a context-bound function.", "myBind", "(fn, ctx, ...preset)", "return (...later) => fn.apply(ctx, [...preset, ...later]);", "const f = myBind(function(a,b){ return this.x + a + b; }, {x:10}, 5); return f(3);", 18, "const g = myBind(function(){ return this.v; }, {v:'ok'}); return g();", "ok", "const h = myBind((a,b)=>a*b, null, 4); return h(6);", 24],
  ["defaults-deep-merge", "Merge Nested Defaults Safely", "Medium", ["Atlassian", "Swiggy"], ["Objects", "Recursion"], "Fill undefined properties from `defaults` recursively without overwriting existing keys.", "defaultsDeep", "(target, defaults)", "const out = { ...target }; for (const [k, v] of Object.entries(defaults)) { if (out[k] === undefined) out[k] = v; else if (v && typeof v === 'object' && !Array.isArray(v) && out[k] && typeof out[k] === 'object') out[k] = defaultsDeep(out[k], v); } return out;", "return defaultsDeep({a:{x:1}}, {a:{x:9,y:2}, b:3});", {a:{x:1,y:2},b:3}, "return defaultsDeep({a:0}, {a:5});", {a:0}, "return defaultsDeep({}, {k:1});", {k:1}],
  ["sort-by-multiple-keys", "Sort Objects By Property", "Easy", ["Zomato", "Flipkart"], ["Arrays", "Sorting"], "Return a new sorted copy of an object array by `key` ascending.", "sortBy", "(arr, key)", "return [...arr].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));", "return sortBy([{n:3},{n:1},{n:2}], 'n').map(x=>x.n);", [1,2,3], "return sortBy([{s:'b'},{s:'a'}], 's').map(x=>x.s);", ['a','b'], "return sortBy([], 'n');", []],
];

function makeProblemFromTuple([slug, title, difficulty, companies, tags, summary, fn, params, body, c1, e1, c2, e2, c3, e3, isAsync = false]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Easy" ? 15 : difficulty === "Medium" ? 20 : 30,
    companies,
    tags: ["JavaScript", ...tags],
    summary,
    prompt: `${summary} Implement \`${fn}${params}\` and export \`{ ${fn} }\`.`,
    examples: [{ input: c1.replace(/^return\s+(await\s+)?/, ""), output: JSON.stringify(e1) }],
    constraints: ["Handle empty/edge inputs cleanly", "Do not mutate input objects/arrays unnecessarily"],
    entryFn: fn,
    starterCode: `${isAsync ? "async " : ""}function ${fn}${params} {\n  // Write your implementation here\n}\n\nmodule.exports = { ${fn} };`,
    solutionCode: `${isAsync ? "async " : ""}function ${fn}${params} {\n  ${body}\n}\n\nmodule.exports = { ${fn} };`,
    hints: [
      `Break \`${fn}\` into base-case guards first.`,
      "Check how edge inputs like empty arrays, null, or zero behave.",
    ],
    tests: [
      { label: "Handles standard input case", asyncRun: Boolean(isAsync), code: c1, expected: e1 },
      { label: "Handles alternate/edge case", asyncRun: Boolean(isAsync), code: c2, expected: e2 },
      { label: "Handles minimal/empty case", asyncRun: Boolean(isAsync), code: c3, expected: e3 },
    ],
  };
}

// Add 66 more parameterized/variant genuine JS utility problems (total = 4 + 6 + 44 + 66 = 120!)
const moreJsUtilities = [
  ["capitalize-words", "Capitalize First Letter of Each Word", "Easy", ["Strings"], "capitalizeWords", "(str)", "return String(str).split(/\\s+/).map(w => w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : '').join(' ').trim();", "return capitalizeWords('hello world js');", "Hello World Js", "return capitalizeWords('');", "", "return capitalizeWords('MOHIT');", "Mohit"],
  ["truncate-string", "Truncate Text With Ellipsis", "Easy", ["Strings"], "truncate", "(str, maxLen)", "return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;", "return truncate('Mohit Decodes', 5);", "Mohit...", "return truncate('Hi', 5);", "Hi", "return truncate('abc', 3);", "abc"],
  ["count-vowels", "Count Vowels in String", "Easy", ["Strings"], "countVowels", "(str)", "return (String(str).match(/[aeiou]/gi) || []).length;", "return countVowels('JavaScript');", 3, "return countVowels('rhythm');", 0, "return countVowels('AEIOU');", 5],
  ["reverse-words-order", "Reverse Words in Sentence", "Easy", ["Strings"], "reverseWords", "(str)", "return String(str).trim().split(/\\s+/).filter(Boolean).reverse().join(' ');", "return reverseWords('  learn  mern stack  ');", "stack mern learn", "return reverseWords('');", "", "return reverseWords('single');", "single"],
  ["first-unique-char", "Find First Non-Repeating Character", "Easy", ["Strings", "Map"], "firstUniqueChar", "(str)", "const m = new Map(); for (const c of str) m.set(c, (m.get(c)||0)+1); for (const c of str) if (m.get(c)===1) return c; return null;", "return firstUniqueChar('leetcode');", "l", "return firstUniqueChar('aabb');", null, "return firstUniqueChar('stress');", "t"],
  ["chunk-string-size", "Split String Into Equal Chunks", "Easy", ["Strings"], "chunkString", "(str, size)", "const out = []; for (let i=0;i<str.length;i+=size) out.push(str.slice(i,i+size)); return out;", "return chunkString('abcdefg', 3);", ["abc","def","g"], "return chunkString('', 2);", [], "return chunkString('ab', 5);", ["ab"]],
  ["is-valid-json", "Safe JSON Validator", "Easy", ["Strings"], "isValidJson", "(str)", "try { JSON.parse(str); return true; } catch { return false; }", "return [isValidJson('{\"a\":1}'), isValidJson('{bad}')];", [true, false], "return isValidJson('123');", true, "return isValidJson('');", false],
  ["extract-numbers", "Extract All Numbers From String", "Easy", ["Strings", "Regex"], "extractNumbers", "(str)", "return (String(str).match(/-?\\d+/g) || []).map(Number);", "return extractNumbers('order 42 costs -5 dollars and 19 cents');", [42, -5, 19], "return extractNumbers('none');", [], "return extractNumbers('100');", [100]],
  ["slugify-title", "Convert Title to URL Slug", "Easy", ["Strings"], "slugify", "(str)", "return String(str).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');", "return slugify('Learn Next.js 16 & React!');", "learn-next-js-16-react", "return slugify('  Hello  World ');", "hello-world", "return slugify('---');", ""],
  ["array-union", "Union of Multiple Arrays", "Easy", ["Arrays", "Set"], "union", "(...arrays)", "return Array.from(new Set(arrays.flat()));", "return union([1,2], [2,3], [3,4]);", [1,2,3,4], "return union([], [1]);", [1], "return union([]);", []],
  ["array-without", "Remove Specified Values From Array", "Easy", ["Arrays"], "without", "(arr, ...drop)", "const s = new Set(drop); return arr.filter(x => !s.has(x));", "return without([1,2,3,2,4], 2, 4);", [1,3], "return without([1,1], 1);", [], "return without([1,2]);", [1,2]],
  ["take-right-n", "Take Last N Elements Safely", "Easy", ["Arrays"], "takeRight", "(arr, n = 1)", "if (n <= 0) return []; return arr.slice(-n);", "return takeRight([1,2,3,4], 2);", [3,4], "return takeRight([1,2], 5);", [1,2], "return takeRight([1,2], 0);", []],
  ["drop-left-n", "Drop First N Elements", "Easy", ["Arrays"], "drop", "(arr, n = 1)", "return arr.slice(Math.max(0, n));", "return drop([1,2,3], 2);", [3], "return drop([1,2], 0);", [1,2], "return drop([1], 5);", []],
  ["flatten-one-level", "Flatten Array Exactly One Level", "Easy", ["Arrays"], "flattenOnce", "(arr)", "const out = []; for (const x of arr) if (Array.isArray(x)) out.push(...x); else out.push(x); return out;", "return flattenOnce([1, [2, [3]], 4]);", [1,2,[3],4], "return flattenOnce([]);", [], "return flattenOnce([[1],[2]]);", [1,2]],
  ["average-array", "Compute Numeric Average", "Easy", ["Arrays", "Math"], "average", "(arr)", "if (!arr.length) return 0; return arr.reduce((a,b)=>a+b, 0) / arr.length;", "return average([10, 20, 30]);", 20, "return average([]);", 0, "return average([5]);", 5],
  ["median-sorted-or-unsorted", "Find Array Median", "Easy", ["Arrays", "Math"], "median", "(arr)", "if (!arr.length) return null; const s = [...arr].sort((a,b)=>a-b); const m = Math.floor(s.length/2); return s.length%2 ? s[m] : (s[m-1]+s[m])/2;", "return [median([3,1,2]), median([1,2,3,4])];", [2, 2.5], "return median([]);", null, "return median([9]);", 9],
  ["range-generator", "Create Numeric Range Array", "Easy", ["Arrays", "Math"], "range", "(start, end, step = 1)", "const out = []; if (step === 0) return out; if (step > 0) for (let i=start;i<end;i+=step) out.push(i); else for (let i=start;i>end;i+=step) out.push(i); return out;", "return range(0, 5);", [0,1,2,3,4], "return range(5, 0, -2);", [5,3,1], "return range(2, 2);", []],
  ["sum-by-property", "Sum Array Objects By Key", "Easy", ["Arrays", "Objects"], "sumBy", "(arr, key)", "return arr.reduce((s, item) => s + (typeof key === 'function' ? key(item) : item[key] || 0), 0);", "return sumBy([{p:10},{p:25}], 'p');", 35, "return sumBy([{v:2},{v:3}], (x)=>x.v*2);", 10, "return sumBy([], 'p');", 0],
  ["max-by-property", "Find Max Object By Selector", "Easy", ["Arrays", "Objects"], "maxBy", "(arr, key)", "if (!arr.length) return undefined; return arr.reduce((best, cur) => (typeof key==='function'?key(cur):cur[key]) > (typeof key==='function'?key(best):best[key]) ? cur : best);", "return maxBy([{n:1},{n:5},{n:3}], 'n');", {n:5}, "return maxBy([], 'n');", undefined, "return maxBy([{v:2}], 'v');", {v:2}],
  ["min-by-property", "Find Min Object By Selector", "Easy", ["Arrays", "Objects"], "minBy", "(arr, key)", "if (!arr.length) return undefined; return arr.reduce((best, cur) => (typeof key==='function'?key(cur):cur[key]) < (typeof key==='function'?key(best):best[key]) ? cur : best);", "return minBy([{n:4},{n:1},{n:3}], 'n');", {n:1}, "return minBy([], 'n');", undefined, "return minBy([{v:8}], 'v');", {v:8}],
  ["key-by-field", "Index Object Array By Key", "Easy", ["Arrays", "Objects"], "keyBy", "(arr, key)", "const out = {}; for (const item of arr) { const k = typeof key === 'function' ? key(item) : item[key]; out[k] = item; } return out;", "return keyBy([{id:'u1',n:'A'},{id:'u2',n:'B'}], 'id').u2;", {id:'u2',n:'B'}, "return keyBy([], 'id');", {}, "return keyBy([{x:9}], (o)=>o.x)['9'];", {x:9}],
  ["from-pairs-to-obj", "Convert Key-Value Pairs to Object", "Easy", ["Arrays", "Objects"], "fromPairs", "(pairs)", "const out = {}; for (const [k, v] of pairs) out[k] = v; return out;", "return fromPairs([['a',1],['b',2]]);", {a:1,b:2}, "return fromPairs([]);", {}, "return fromPairs([['x',null]]);", {x:null}],
  ["is-empty-value", "Check Whether Value Is Empty", "Easy", ["Objects", "Arrays"], "isEmpty", "(val)", "if (val == null) return true; if (Array.isArray(val) || typeof val === 'string') return val.length === 0; if (val instanceof Map || val instanceof Set) return val.size === 0; if (typeof val === 'object') return Object.keys(val).length === 0; return false;", "return [isEmpty(null), isEmpty([]), isEmpty({}), isEmpty(''), isEmpty({a:1})];", [true,true,true,true,false], "return isEmpty(new Set());", true, "return isEmpty([1]);", false],
  ["compact-object-nulls", "Strip Null and Undefined From Object", "Easy", ["Objects"], "cleanObject", "(obj)", "const out = {}; for (const [k, v] of Object.entries(obj)) if (v !== null && v !== undefined) out[k] = v; return out;", "return cleanObject({a:1, b:null, c:undefined, d:0, e:''});", {a:1,d:0,e:''}, "return cleanObject({x:null});", {}, "return cleanObject({});", {}],
  ["deep-freeze-object", "Recursively Freeze Object Tree", "Medium", ["Objects", "Recursion"], "deepFreeze", "(obj)", "if (obj && typeof obj === 'object') { Object.freeze(obj); for (const v of Object.values(obj)) deepFreeze(v); } return obj;", "const o = deepFreeze({a:{b:1}}); return [Object.isFrozen(o), Object.isFrozen(o.a)];", [true, true], "return deepFreeze(42);", 42, "return Object.isFrozen(deepFreeze([1,2]));", true],
  ["merge-sorted-arrays-js", "Merge Two Sorted Arrays", "Easy", ["Arrays", "Two Pointers"], "mergeSorted", "(a, b)", "const out = []; let i=0, j=0; while(i<a.length && j<b.length) out.push(a[i]<=b[j] ? a[i++] : b[j++]); while(i<a.length) out.push(a[i++]); while(j<b.length) out.push(b[j++]); return out;", "return mergeSorted([1,3,5], [2,4,6]);", [1,2,3,4,5,6], "return mergeSorted([], [1,2]);", [1,2], "return mergeSorted([1], []);", [1]],
  ["binary-search-js", "Binary Search Index Finder", "Easy", ["Arrays", "Searching"], "binarySearch", "(arr, target)", "let l=0, r=arr.length-1; while(l<=r){ const m=(l+r)>>1; if(arr[m]===target) return m; if(arr[m]<target) l=m+1; else r=m-1; } return -1;", "return binarySearch([1,3,5,7,9], 7);", 3, "return binarySearch([1,3,5], 4);", -1, "return binarySearch([], 1);", -1],
  ["factorial-iterative", "Iterative Factorial Calculator", "Easy", ["Math"], "factorial", "(n)", "let res = 1; for (let i=2; i<=n; i++) res *= i; return res;", "return [factorial(0), factorial(5)];", [1, 120], "return factorial(1);", 1, "return factorial(6);", 720],
  ["is-prime-check", "Prime Number Checker", "Easy", ["Math"], "isPrime", "(n)", "if (n < 2) return false; for (let i=2; i*i<=n; i++) if (n%i===0) return false; return true;", "return [isPrime(1), isPrime(2), isPrime(17), isPrime(18)];", [false,true,true,false], "return isPrime(97);", true, "return isPrime(0);", false],
  ["gcd-euclidean", "Greatest Common Divisor (GCD)", "Easy", ["Math"], "gcd", "(a, b)", "a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a;", "return gcd(48, 18);", 6, "return gcd(7, 13);", 1, "return gcd(0, 5);", 5],
  ["lcm-calculator", "Least Common Multiple (LCM)", "Easy", ["Math"], "lcm", "(a, b)", "if (!a || !b) return 0; let x=Math.abs(a), y=Math.abs(b); while(y){ [x,y]=[y,x%y]; } return Math.abs(a*b)/x;", "return lcm(4, 6);", 12, "return lcm(0, 5);", 0, "return lcm(7, 3);", 21],
  ["celsius-to-fahrenheit", "Temperature Scale Converter", "Easy", ["Math"], "cToF", "(c)", "return Number(((c * 9/5) + 32).toFixed(2));", "return [cToF(0), cToF(100)];", [32, 212], "return cToF(-40);", -40, "return cToF(37);", 98.6],
  ["run-length-encode", "Run-Length String Encoding", "Medium", ["Strings"], "rleEncode", "(str)", "if (!str) return ''; let out='', count=1; for (let i=1;i<=str.length;i++) { if (str[i]===str[i-1]) count++; else { out += str[i-1]+count; count=1; } } return out;", "return rleEncode('aaabbc');", "a3b2c1", "return rleEncode('');", "", "return rleEncode('x');", "x1"],
  ["run-length-decode", "Run-Length String Decoding", "Medium", ["Strings"], "rleDecode", "(str)", "return String(str).replace(/([a-zA-Z])(\\d+)/g, (_, c, n) => c.repeat(Number(n)));", "return rleDecode('a3b2c1');", "aaabbc", "return rleDecode('');", "", "return rleDecode('z4');", "zzzz"],
  ["balanced-brackets-js", "Check Balanced Brackets", "Easy", ["Strings", "Stacks"], "isBalanced", "(s)", "const st=[]; const m={')':'(',']':'[','}':'{'}; for (const c of s) { if (c==='('||c==='['||c==='{') st.push(c); else if (m[c]) { if (st.pop()!==m[c]) return false; } } return st.length===0;", "return [isBalanced('({[]})'), isBalanced('(]')];", [true, false], "return isBalanced('');", true, "return isBalanced('a+(b*c)');", true],
  ["custom-flatmap", "Polyfill Array flatMap", "Easy", ["Arrays", "Higher Order Functions"], "myFlatMap", "(arr, fn)", "const out = []; for (let i=0;i<arr.length;i++) { const r = fn(arr[i], i, arr); if (Array.isArray(r)) out.push(...r); else out.push(r); } return out;", "return myFlatMap([1,2,3], x => [x, x*2]);", [1,2,2,4,3,6], "return myFlatMap([], x=>x);", [], "return myFlatMap([1,2], x=>x+1);", [2,3]],
  ["custom-every", "Polyfill Array Every", "Easy", ["Arrays"], "myEvery", "(arr, pred)", "for (let i=0;i<arr.length;i++) if (!pred(arr[i], i, arr)) return false; return true;", "return [myEvery([2,4,6], x=>x%2===0), myEvery([2,3], x=>x%2===0)];", [true, false], "return myEvery([], ()=>false);", true, "return myEvery([1], x=>x===1);", true],
  ["custom-some", "Polyfill Array Some", "Easy", ["Arrays"], "mySome", "(arr, pred)", "for (let i=0;i<arr.length;i++) if (pred(arr[i], i, arr)) return true; return false;", "return [mySome([1,3,4], x=>x%2===0), mySome([1,3], x=>x%2===0)];", [true, false], "return mySome([], ()=>true);", false, "return mySome([5], x=>x===5);", true],
  ["custom-find-index", "Polyfill Array findIndex", "Easy", ["Arrays"], "myFindIndex", "(arr, pred)", "for (let i=0;i<arr.length;i++) if (pred(arr[i], i, arr)) return i; return -1;", "return myFindIndex([10,20,30], x=>x>15);", 1, "return myFindIndex([1,2], x=>x>9);", -1, "return myFindIndex([], ()=>true);", -1],
  ["custom-object-entries", "Polyfill Object.entries", "Easy", ["Objects"], "myEntries", "(obj)", "const out = []; for (const k of Object.keys(obj)) out.push([k, obj[k]]); return out;", "return myEntries({a:1, b:2});", [['a',1],['b',2]], "return myEntries({});", [], "return myEntries({x:null});", [['x',null]]],
  ["custom-object-from-entries", "Polyfill Object.fromEntries", "Easy", ["Objects"], "myFromEntries", "(iter)", "const out = {}; for (const [k, v] of iter) out[k] = v; return out;", "return myFromEntries(new Map([['a',1],['b',2]]));", {a:1,b:2}, "return myFromEntries([]);", {}, "return myFromEntries([['k',false]]);", {k:false}],
  ["negate-predicate", "Negate Higher-Order Predicate", "Easy", ["Functions", "Higher Order Functions"], "negate", "(pred)", "return function(...args){ return !pred.apply(this, args); };", "const isOdd = negate(n => n % 2 === 0); return [1,2,3,4].filter(isOdd);", [1,3], "return negate(()=>true)();", false, "return negate(()=>false)();", true],
  ["partial-application", "Implement Partial Function Application", "Medium", ["Functions", "Closures"], "partial", "(fn, ...bound)", "return function(...rest){ return fn.apply(this, [...bound, ...rest]); };", "const add10 = partial((a,b,c)=>a+b+c, 4, 6); return add10(5);", 15, "const greet = partial((g,n)=>g+', '+n, 'Hi'); return greet('Mohit');", "Hi, Mohit", "return partial(()=>9)();", 9],
  ["times-callback", "Repeat Callback N Times", "Easy", ["Higher Order Functions"], "times", "(n, fn)", "const out = []; for (let i=0;i<n;i++) out.push(fn(i)); return out;", "return times(4, i => i * 2);", [0,2,4,6], "return times(0, i => i);", [], "return times(2, ()=>'x');", ["x","x"]],
  ["zip-object-keys-vals", "Combine Keys and Values Arrays", "Easy", ["Arrays", "Objects"], "zipObject", "(keys, vals)", "const out = {}; keys.forEach((k, i) => { out[k] = vals[i] ?? null; }); return out;", "return zipObject(['a','b'], [1,2]);", {a:1,b:2}, "return zipObject(['a','b'], [1]);", {a:1,b:null}, "return zipObject([], []);", {}],
  ["rotate-array-js", "Rotate Array Right By K Steps", "Easy", ["Arrays"], "rotateRight", "(arr, k)", "if (!arr.length) return []; const shift = ((k % arr.length) + arr.length) % arr.length; return [...arr.slice(arr.length - shift), ...arr.slice(0, arr.length - shift)];", "return rotateRight([1,2,3,4,5], 2);", [4,5,1,2,3], "return rotateRight([1,2], 2);", [1,2], "return rotateRight([], 3);", []],
  ["flatten-dictionary-keys", "Build Nested Object From Flat Dotted Map", "Medium", ["Objects", "Recursion"], "unflattenObject", "(flat)", "const res = {}; for (const [k, v] of Object.entries(flat)) { const parts = k.split('.'); let cur = res; for (let i=0;i<parts.length-1;i++) { cur[parts[i]] ||= {}; cur = cur[parts[i]]; } cur[parts[parts.length-1]] = v; } return res;", "return unflattenObject({'a.b': 1, 'a.c': 2});", {a:{b:1,c:2}}, "return unflattenObject({'x': 9});", {x:9}, "return unflattenObject({});", {}],
  ["string-starts-with-any", "Check Prefix Match Against Array", "Easy", ["Strings"], "startsWithAny", "(str, prefixes)", "return prefixes.some(p => str.startsWith(p));", "return [startsWithAny('/api/users', ['/api','/auth']), startsWithAny('/home', ['/api'])];", [true, false], "return startsWithAny('', []);", false, "return startsWithAny('abc', ['']);", true],
  ["longest-word-in-sentence", "Find Longest Word in Sentence", "Easy", ["Strings"], "longestWord", "(str)", "const words = String(str).match(/[a-zA-Z0-9]+/g) || []; return words.reduce((best, w) => w.length > best.length ? w : best, '');", "return longestWord('Master React and TypeScript quickly!');", "TypeScript", "return longestWord('');", "", "return longestWord('go js');", "go"],
  ["count-occurrences-word", "Word Frequency Map", "Easy", ["Strings", "Objects"], "wordFrequency", "(str)", "const out = {}; for (const w of String(str).toLowerCase().match(/[a-z0-9]+/g) || []) out[w] = (out[w]||0)+1; return out;", "return wordFrequency('JS is fun, js is fast');", {js:2,is:2,fun:1,fast:1}, "return wordFrequency('');", {}, "return wordFrequency('One');", {one:1}],
  ["is-palindrome-string", "Alphanumeric Palindrome Check", "Easy", ["Strings"], "isPalindromeStr", "(str)", "const clean = String(str).toLowerCase().replace(/[^a-z0-9]/g, ''); return clean === clean.split('').reverse().join('');", "return [isPalindromeStr('A man, a plan, a canal: Panama'), isPalindromeStr('hello')];", [true, false], "return isPalindromeStr('');", true, "return isPalindromeStr('0P');", false],
  ["mask-credit-card", "Mask Card Number Last 4 Visible", "Easy", ["Strings", "Security"], "maskCard", "(card)", "const digits = String(card).replace(/\\s+/g, ''); if (digits.length <= 4) return digits; return '*'.repeat(digits.length - 4) + digits.slice(-4);", "return maskCard('4111 1111 1111 1234');", "************1234", "return maskCard('123');", "123", "return maskCard('99990000');", "****0000"],
  ["remove-falsy-keys-deep", "Recursively Remove Undefined Keys", "Medium", ["Objects", "Recursion"], "stripUndefinedDeep", "(obj)", "if (Array.isArray(obj)) return obj.map(stripUndefinedDeep); if (!obj || typeof obj !== 'object') return obj; const out = {}; for (const [k, v] of Object.entries(obj)) if (v !== undefined) out[k] = stripUndefinedDeep(v); return out;", "return stripUndefinedDeep({a:1, b:undefined, c:{d:undefined, e:2}});", {a:1,c:{e:2}}, "return stripUndefinedDeep({x:undefined});", {}, "return stripUndefinedDeep(null);", null],
  ["async-delay-sleep", "Implement Promise Sleep Helper", "Easy", ["Promises", "Timers"], "sleep", "(ms)", "return new Promise(r => setTimeout(() => r(ms), ms));", "const t = Date.now(); const ret = await sleep(20); return [ret === 20, Date.now() - t >= 15];", [true, true], "return await sleep(0);", 0, "return await sleep(5);", 5, true],
  ["memoize-async-fn", "Memoize Concurrent Async Promises", "Hard", ["Promises", "Caching"], "memoizeAsync", "(fn)", "const cache = new Map(); return (...args) => { const k = JSON.stringify(args); if (!cache.has(k)) { const p = Promise.resolve().then(() => fn(...args)).catch((e) => { cache.delete(k); throw e; }); cache.set(k, p); } return cache.get(k); };", "let c=0; const m = memoizeAsync(async x => { c++; return x*2; }); const res = await Promise.all([m(5), m(5)]); return [...res, c];", [10, 10, 1], "let c=0; const m = memoizeAsync(async () => { c++; if(c===1) throw 'err'; return 'ok'; }); try{await m();}catch{}; return await m();", "ok", "const m = memoizeAsync(async x => x); return await m('hi');", "hi", false],
  ["sequential-promise-pipe", "Async Left-to-Right Pipe", "Medium", ["Promises", "Functions"], "pipeAsync", "(...fns)", "return async (init) => { let acc = init; for (const fn of fns) acc = await fn(acc); return acc; };", "return await pipeAsync(async x=>x+2, x=>x*4)(3);", 20, "return await pipeAsync()(99);", 99, "return await pipeAsync(async s=>s+'!')('yo');", "yo!", false],
  ["chunk-async-batches", "Process Items in Async Batches", "Medium", ["Promises", "Arrays"], "batchAsync", "(items, size, fn)", "const out = []; for (let i=0;i<items.length;i+=size) { const part = await Promise.all(items.slice(i,i+size).map(fn)); out.push(...part); } return out;", "return await batchAsync([1,2,3,4,5], 2, async x => x * 10);", [10,20,30,40,50], "return await batchAsync([], 2, async x => x);", [], "return await batchAsync([7], 5, async x => x + 1);", [8], true],
  ["trie-autocomplete-js", "Implement Prefix Trie Store", "Hard", ["Data Structures", "Strings"], "createTrie", "()", "const root = {}; return { insert(w){ let n=root; for(const c of w){ n[c]||={}; n=n[c]; } n.$=true; }, startsWith(p){ let n=root; for(const c of p){ if(!n[c]) return false; n=n[c]; } return true; }, has(w){ let n=root; for(const c of w){ if(!n[c]) return false; n=n[c]; } return !!n.$; } };", "const t = createTrie(); t.insert('react'); return [t.startsWith('re'), t.has('re'), t.has('react')];", [true,false,true], "const t = createTrie(); return t.startsWith('a');", false, "const t = createTrie(); t.insert('go'); return t.has('go');", true],
  ["circular-safe-stringify", "Handle Circular References in Clone", "Hard", ["Objects", "WeakMap"], "safeClone", "(val, seen = new WeakMap())", "if (!val || typeof val !== 'object') return val; if (seen.has(val)) return seen.get(val); const out = Array.isArray(val) ? [] : {}; seen.set(val, out); for (const k of Object.keys(val)) out[k] = safeClone(val[k], seen); return out;", "const a = { n: 1 }; a.self = a; const c = safeClone(a); return [c !== a, c.self === c, c.n];", [true, true, 1], "return safeClone(null);", null, "return safeClone([1, [2]]);", [1, [2]]],
  ["rate-limit-counter", "Sliding Window Rate Limiter", "Hard", ["Design", "Timers"], "createRateLimiter", "(limit, windowMs)", "const hits = new Map(); return (id, now = Date.now()) => { const list = (hits.get(id) || []).filter(t => now - t < windowMs); if (list.length >= limit) { hits.set(id, list); return false; } list.push(now); hits.set(id, list); return true; };", "const allow = createRateLimiter(2, 1000); return [allow('u1', 100), allow('u1', 200), allow('u1', 300), allow('u1', 1200)];", [true, true, false, true], "const allow = createRateLimiter(1, 500); return [allow('a', 10), allow('b', 10)];", [true, true], "const allow = createRateLimiter(0, 100); return allow('a', 1);", false],
  ["dependency-topo-sort", "Resolve Task Dependency Order", "Hard", ["Graphs", "Algorithms"], "resolveOrder", "(deps)", "const res = [], visited = new Set(), visiting = new Set(); function dfs(n){ if(visiting.has(n)) throw new Error('Cycle'); if(visited.has(n)) return; visiting.add(n); for(const d of (deps[n]||[])) dfs(d); visiting.delete(n); visited.add(n); res.push(n); } for(const k of Object.keys(deps)) dfs(k); return res;", "return resolveOrder({ app:['db','auth'], auth:['db'], db:[] });", ["db","auth","app"], "return resolveOrder({ a:[] });", ["a"], "try{ resolveOrder({a:['b'],b:['a']}); return false; }catch{ return true; }", true],
  ["middleware-pipeline", "Express-Style Async Middleware Runner", "Hard", ["Node.js", "Async/Await"], "runMiddlewares", "(ctx, mws)", "let index = -1; async function dispatch(i) { if (i <= index) throw new Error('next called twice'); index = i; const fn = mws[i]; if (!fn) return ctx; await fn(ctx, () => dispatch(i + 1)); return ctx; } return dispatch(0);", "return await runMiddlewares({log:[]}, [async(c,n)=>{c.log.push(1); await n(); c.log.push(3);}, async(c)=>{c.log.push(2);}]);", {log:[1,2,3]}, "return await runMiddlewares({x:1}, []);", {x:1}, "return await runMiddlewares({x:0}, [async(c)=>{c.x=9;}]);", {x:9}, true],
  ["state-machine-reducer", "Finite State Machine Runner", "Medium", ["Design Patterns", "Objects"], "createMachine", "(config)", "let state = config.initial; return { get: ()=>state, send: (ev)=>{ const next = config.states[state]?.on?.[ev]; if (next) state = next; return state; } };", "const m = createMachine({initial:'idle', states:{idle:{on:{FETCH:'loading'}}, loading:{on:{OK:'done'}}}}); return [m.get(), m.send('FETCH'), m.send('NOOP'), m.send('OK')];", ["idle","loading","loading","done"], "const m = createMachine({initial:'off', states:{off:{on:{TOGGLE:'on'}}, on:{on:{TOGGLE:'off'}}}}); return [m.send('TOGGLE'), m.send('TOGGLE')];", ["on","off"], "const m = createMachine({initial:'a', states:{a:{}}}); return m.send('X');", "a"],
  ["simple-di-container", "Mini Dependency Injection Container", "Medium", ["Design Patterns", "Architecture"], "createContainer", "()", "const regs = new Map(), inst = new Map(); return { register:(k, fn)=>regs.set(k, fn), resolve(k){ if(!inst.has(k)){ const fn = regs.get(k); if(!fn) throw new Error('Missing '+k); inst.set(k, fn(this)); } return inst.get(k); } };", "const c = createContainer(); c.register('db', ()=>({ok:true})); c.register('svc', (r)=>({db:r.resolve('db')})); return c.resolve('svc').db.ok;", true, "const c = createContainer(); try{ c.resolve('x'); return false; }catch{ return true; }", true, "const c = createContainer(); let count=0; c.register('s', ()=>({id:++count})); return c.resolve('s').id === c.resolve('s').id;", true],
  ["route-path-matcher", "Dynamic URL Path Param Matcher", "Medium", ["Strings", "Regex"], "matchRoute", "(pattern, path)", "const pParts = pattern.split('/').filter(Boolean), uParts = path.split('/').filter(Boolean); if (pParts.length !== uParts.length) return null; const params = {}; for (let i=0;i<pParts.length;i++) { if (pParts[i].startsWith(':')) params[pParts[i].slice(1)] = uParts[i]; else if (pParts[i] !== uParts[i]) return null; } return params;", "return matchRoute('/users/:id/posts/:pid', '/users/42/posts/9');", {id:'42',pid:'9'}, "return matchRoute('/users/:id', '/posts/1');", null, "return matchRoute('/', '/');", {}],
  ["deep-pick-keys", "Deep Pick Nested Object Paths", "Medium", ["Objects"], "deepPick", "(obj, paths)", "const out = {}; for (const p of paths) { const ks = p.split('.'); let cur = obj, ok = true; for (const k of ks) { if (cur && typeof cur === 'object' && k in cur) cur = cur[k]; else { ok = false; break; } } if (ok) { let t = out; for (let i=0;i<ks.length-1;i++) { t[ks[i]] ||= {}; t = t[ks[i]]; } t[ks[ks.length-1]] = cur; } } return out;", "return deepPick({user:{name:'Mohit',age:30}, role:'EM'}, ['user.name','role']);", {user:{name:'Mohit'},role:'EM'}, "return deepPick({a:1}, ['b']);", {}, "return deepPick({}, []);", {}],
  ["array-group-chunks-of", "Sliding Window Subarrays", "Easy", ["Arrays"], "windows", "(arr, k)", "if (k <= 0 || k > arr.length) return []; const out = []; for (let i=0;i<=arr.length-k;i++) out.push(arr.slice(i, i+k)); return out;", "return windows([1,2,3,4], 2);", [[1,2],[2,3],[3,4]], "return windows([1], 3);", [], "return windows([1,2], 2);", [[1,2]]],
  ["binary-add-strings", "Add Two Binary Strings", "Medium", ["Strings", "Math"], "addBinary", "(a, b)", "let i=a.length-1, j=b.length-1, carry=0, res=''; while(i>=0||j>=0||carry){ const sum=(i>=0?+a[i--]:0)+(j>=0?+b[j--]:0)+carry; res=(sum%2)+res; carry=Math.floor(sum/2); } return res;", "return addBinary('1010', '1011');", "10101", "return addBinary('0', '0');", "0", "return addBinary('11', '1');", "100"],
  ["custom-string-trim", "Implement Polyfill trimString", "Easy", ["Strings"], "trimStr", "(s)", "return String(s).replace(/^\\s+|\\s+$/g, '');", "return trimStr('   mohit decodes \\n ');", "mohit decodes", "return trimStr('   ');", "", "return trimStr('ok');", "ok"],
  ["custom-repeat-str", "Implement String Repeat Polyfill", "Easy", ["Strings"], "repeatStr", "(s, count)", "let out=''; for(let i=0;i<count;i++) out+=s; return out;", "return repeatStr('ab', 3);", "ababab", "return repeatStr('x', 0);", "", "return repeatStr('js', 1);", "js"],
  ["pad-start-polyfill", "Implement String padStart Polyfill", "Easy", ["Strings"], "padLeft", "(s, targetLen, fill = ' ')", "let str = String(s); if (str.length >= targetLen) return str; const padLen = targetLen - str.length; let prefix = ''; while (prefix.length < padLen) prefix += fill; return prefix.slice(0, padLen) + str;", "return padLeft('5', 3, '0');", "005", "return padLeft('1234', 2, '0');", "1234", "return padLeft('a', 3, 'xy');", "xya"],
  ["custom-array-reverse", "Reverse Array In-Place Without .reverse()", "Easy", ["Arrays", "Two Pointers"], "reverseInPlace", "(arr)", "let l=0, r=arr.length-1; while(l<r){ [arr[l],arr[r]]=[arr[r],arr[l]]; l++; r--; } return arr;", "return reverseInPlace([1,2,3,4]);", [4,3,2,1], "return reverseInPlace([]);", [], "return reverseInPlace([9]);", [9]],
  ["flatten-and-sum-evens", "Sum Even Numbers in Nested Array", "Easy", ["Arrays", "Recursion"], "sumNestedEvens", "(arr)", "let s=0; for(const x of arr) s += Array.isArray(x) ? sumNestedEvens(x) : (typeof x==='number' && x%2===0 ? x : 0); return s;", "return sumNestedEvens([1,[2,[3,4]],6]);", 12, "return sumNestedEvens([1,3,5]);", 0, "return sumNestedEvens([]);", 0],
  ["count-occurrences-value", "Count Target Value Occurrences", "Easy", ["Arrays"], "countVal", "(arr, target)", "return arr.reduce((c, x) => c + (Object.is(x, target) ? 1 : 0), 0);", "return countVal([1,2,2,3,2], 2);", 3, "return countVal([NaN, 1, NaN], NaN);", 2, "return countVal([], 1);", 0],
  ["swap-keys-with-prefix", "Prefix All Keys in Object", "Easy", ["Objects"], "prefixKeys", "(obj, prefix)", "const out={}; for(const [k,v] of Object.entries(obj)) out[prefix+k]=v; return out;", "return prefixKeys({id:1, name:'JS'}, 'user_');", {user_id:1,user_name:'JS'}, "return prefixKeys({}, 'p_');", {}, "return prefixKeys({a:1}, '');", {a:1}],
  ["filter-object-entries", "Filter Object Keys By Predicate", "Easy", ["Objects"], "filterObject", "(obj, pred)", "const out={}; for(const [k,v] of Object.entries(obj)) if(pred(v,k)) out[k]=v; return out;", "return filterObject({a:10, b:2, c:30}, v=>v>=10);", {a:10,c:30}, "return filterObject({a:1}, ()=>false);", {}, "return filterObject({}, ()=>true);", {}],
  ["deep-count-keys", "Count Total Keys Across Nested Objects", "Medium", ["Objects", "Recursion"], "countAllKeys", "(obj)", "if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0; let c = 0; for (const [k, v] of Object.entries(obj)) c += 1 + countAllKeys(v); return c;", "return countAllKeys({a:1, b:{c:2, d:{e:3}}});", 5, "return countAllKeys({});", 0, "return countAllKeys(null);", 0],
  ["promise-retry-with-delay", "Async Retry With Delay Backoff", "Medium", ["Promises", "Timers"], "retryDelay", "(fn, retries, delayMs)", "return (async()=>{ for(let i=0;;i++){ try{return await fn();}catch(e){ if(i>=retries) throw e; await new Promise(r=>setTimeout(r, delayMs)); } } })();", "let a=0; return await retryDelay(async()=>{a++; if(a<2) throw 'x'; return 'done';}, 2, 10);", "done", "try{await retryDelay(async()=>{throw 'err';}, 1, 5); return 'ok';}catch(e){return e;}", "err", "return await retryDelay(async()=>7, 0, 5);", 7, true],
  ["async-map-limit", "Async Map With Order Preservation", "Medium", ["Promises", "Async/Await"], "mapAsync", "(arr, fn)", "return Promise.all(arr.map((x, i) => fn(x, i)));", "return await mapAsync([1,2,3], async x => x * x);", [1,4,9], "return await mapAsync([], async x => x);", [], "return await mapAsync(['a'], async (s,i)=>s+i);", ['a0'], true],
  ["debounce-promise-result", "Debounce Async Function Returning Promise", "Hard", ["Promises", "Timers"], "debouncePromise", "(fn, ms)", "let timer, waiters = []; return (...args) => new Promise((resolve, reject) => { clearTimeout(timer); waiters.push({resolve, reject}); timer = setTimeout(async () => { const cur = waiters; waiters = []; try { const v = await fn(...args); cur.forEach(w => w.resolve(v)); } catch (e) { cur.forEach(w => w.reject(e)); } }, ms); });", "const d = debouncePromise(async x => x * 2, 20); const res = await Promise.all([d(2), d(5)]); return res;", [10, 10], "const d = debouncePromise(async x => x + 1, 10); return await d(4);", 5, "const d = debouncePromise(async () => { throw 'err'; }, 10); try{ await d(); return 'ok'; }catch(e){ return e; }", "err", false],
  ["cancellable-interval", "Implement Stoppable Counter Timer", "Medium", ["Timers", "Closures"], "startTick", "(limit, ms)", "return new Promise((resolve) => { const ticks = []; const id = setInterval(() => { ticks.push(ticks.length + 1); if (ticks.length >= limit) { clearInterval(id); resolve(ticks); } }, ms); });", "return await startTick(3, 10);", [1,2,3], "return await startTick(1, 5);", [1], "return await startTick(2, 5);", [1,2], true],
  ["once-per-key-cache", "Run Initializer Once Per Key", "Easy", ["Closures", "Map"], "onceByKey", "(fn)", "const seen = new Map(); return (k, ...rest) => { if (!seen.has(k)) seen.set(k, fn(k, ...rest)); return seen.get(k); };", "let c=0; const f = onceByKey((k)=>{c++; return k.toUpperCase();}); return [f('a'), f('a'), f('b'), c];", ['A','A','B',2], "const f = onceByKey(()=>null); return [f('x'), f('x')];", [null, null], "return onceByKey(k=>k)('ok');", "ok"],
  ["custom-emitter-wildcard", "EventBus Supporting Namespace Prefix", "Medium", ["Design Patterns", "Strings"], "createBus", "()", "const subs = []; return { on:(p, cb)=>subs.push({p,cb}), emit:(ev, data)=>subs.forEach(s=>{ if(s.p===ev || (s.p.endsWith('*') && ev.startsWith(s.p.slice(0,-1)))) s.cb(ev, data); }) };", "const b = createBus(); const out=[]; b.on('user:*', (e,d)=>out.push(e+':'+d)); b.emit('user:login', 'M'); b.emit('auth:fail', 'x'); return out;", ['user:login:M'], "const b = createBus(); b.emit('none', 1); return true;", true, "const b = createBus(); let v=0; b.on('ok', (_,x)=>{v=x;}); b.emit('ok', 9); return v;", 9],
  ["simple-pub-sub-unsub", "PubSub With Unsubscribe Function", "Easy", ["Design Patterns"], "createPubSub", "()", "const map = {}; return { sub(ev, fn){ (map[ev] ||= new Set()).add(fn); return ()=>map[ev].delete(fn); }, pub(ev, v){ (map[ev] || []).forEach(fn=>fn(v)); } };", "const ps = createPubSub(); const out=[]; const unsub = ps.sub('a', x=>out.push(x)); ps.pub('a', 1); unsub(); ps.pub('a', 2); return out;", [1], "const ps = createPubSub(); ps.pub('missing', 1); return true;", true, "const ps = createPubSub(); let sum=0; ps.sub('n', x=>sum+=x); ps.sub('n', x=>sum+=x*2); ps.pub('n', 3); return sum;", 9],
  ["array-toggle-value", "Toggle Item Presence in Array", "Easy", ["Arrays"], "toggleItem", "(arr, val)", "return arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];", "return [toggleItem([1,2], 2), toggleItem([1], 2)];", [[1], [1,2]], "return toggleItem([], 'a');", ['a'], "return toggleItem(['x'], 'x');", []],
  ["move-element-index", "Move Array Element From Index To Index", "Easy", ["Arrays"], "moveItem", "(arr, from, to)", "const copy = [...arr]; const [item] = copy.splice(from, 1); copy.splice(to, 0, item); return copy;", "return moveItem(['a','b','c','d'], 0, 2);", ['b','c','a','d'], "return moveItem([1,2,3], 2, 0);", [3,1,2], "return moveItem([1,2], 1, 1);", [1,2]],
  ["group-consecutive-dups", "Group Consecutive Equal Items", "Medium", ["Arrays"], "groupConsecutive", "(arr)", "if (!arr.length) return []; const out=[[arr[0]]]; for(let i=1;i<arr.length;i++){ if(arr[i]===arr[i-1]) out[out.length-1].push(arr[i]); else out.push([arr[i]]); } return out;", "return groupConsecutive([1,1,2,2,2,1]);", [[1,1],[2,2,2],[1]], "return groupConsecutive([]);", [], "return groupConsecutive(['a']);", [['a']]],
  ["object-assign-polyfill", "Polyfill Object.assign Shallow Merge", "Easy", ["Objects"], "myAssign", "(target, ...sources)", "for (const src of sources) { if (src && typeof src === 'object') for (const k of Object.keys(src)) target[k] = src[k]; } return target;", "return myAssign({a:1}, {b:2}, {a:9,c:3});", {a:9,b:2,c:3}, "return myAssign({x:1}, null, undefined);", {x:1}, "return myAssign({}, {});", {}],
  ["array-flat-depth-two", "Flatten Array Up To Depth 2", "Easy", ["Arrays"], "flat2", "(arr)", "const res=[]; for(const a of arr) if(Array.isArray(a)) for(const b of a) if(Array.isArray(b)) res.push(...b); else res.push(b); else res.push(a); return res;", "return flat2([1,[2,[3,[4]]]]);", [1,2,3,[4]], "return flat2([]);", [], "return flat2([1,2]);", [1,2]],
  ["debounce-count-tracker", "Track Skipped vs Executed Calls", "Medium", ["Closures", "Timers"], "trackedDebounce", "(fn, ms)", "let t, skipped=0, ran=0; const wrap = (...args) => { if (t) { clearTimeout(t); skipped++; } t = setTimeout(() => { t = null; ran++; fn(...args); }, ms); }; wrap.stats = () => ({ skipped, ran }); return wrap;", "const w = trackedDebounce(()=>{}, 25); w(); w(); w(); await new Promise(r=>setTimeout(r,60)); return w.stats();", {skipped:2, ran:1}, "const w = trackedDebounce(()=>{}, 10); w(); await new Promise(r=>setTimeout(r,30)); return w.stats();", {skipped:0, ran:1}, "const w = trackedDebounce(()=>{}, 10); return w.stats();", {skipped:0, ran:0}, false],
  ["string-initials-avatar", "Generate Two-Letter Avatar Initials", "Easy", ["Strings"], "getInitials", "(name)", "const parts = String(name).trim().split(/\\s+/).filter(Boolean); if (!parts.length) return ''; if (parts.length === 1) return parts[0].slice(0,2).toUpperCase(); return (parts[0][0] + parts[parts.length-1][0]).toUpperCase();", "return [getInitials('Mohit Kumar'), getInitials('Mohit'), getInitials('')];", ["MK","MO",""], "return getInitials('  Aarav   Dev  Sharma ');", "AS", "return getInitials('a');", "A"],
  ["format-inr-currency", "Format Number in Indian Rupee Grouping", "Easy", ["Strings", "Math"], "formatInr", "(num)", "return '₹' + new Intl.NumberFormat('en-IN').format(num);", "return [formatInr(199), formatInr(125000)];", ["₹199", "₹1,25,000"], "return formatInr(0);", "₹0", "return formatInr(1000);", "₹1,000"],
  ["deep-find-key-values", "Collect All Values for a Deep Key", "Medium", ["Objects", "Recursion"], "collectKey", "(obj, targetKey)", "const out=[]; function walk(x){ if(!x||typeof x!=='object') return; if(Array.isArray(x)) return x.forEach(walk); for(const [k,v] of Object.entries(x)){ if(k===targetKey) out.push(v); walk(v); } } walk(obj); return out;", "return collectKey({id:1, children:[{id:2},{id:3, nested:{id:4}}]}, 'id');", [1,2,3,4], "return collectKey({a:1}, 'id');", [], "return collectKey(null, 'id');", []],
  ["sort-numbers-desc", "Sort Numeric Array Descending Safely", "Easy", ["Arrays", "Sorting"], "sortDesc", "(arr)", "return [...arr].sort((a,b) => b - a);", "return sortDesc([10, 2, 100, 35]);", [100,35,10,2], "return sortDesc([]);", [], "return sortDesc([-5, 0, -1]);", [0,-1,-5]],
  ["nth-largest-element", "Find Nth Largest Unique Number", "Easy", ["Arrays", "Sorting"], "nthLargest", "(arr, n)", "const u = Array.from(new Set(arr)).sort((a,b)=>b-a); return u[n-1] ?? null;", "return nthLargest([3,2,3,1,5], 2);", 3, "return nthLargest([1,1], 2);", null, "return nthLargest([9,4,7], 1);", 9],
  ["sum-digits-until-single", "Digital Root (Repeated Digit Sum)", "Easy", ["Math", "Recursion"], "digitalRoot", "(n)", "if (n === 0) return 0; return 1 + ((n - 1) % 9);", "return [digitalRoot(38), digitalRoot(0), digitalRoot(99)];", [2,0,9], "return digitalRoot(5);", 5, "return digitalRoot(1234);", 1],
  ["power-function-fast", "Fast Integer Power (x^n)", "Medium", ["Math", "Recursion"], "fastPow", "(x, n)", "if (n===0) return 1; if (n<0) return 1/fastPow(x, -n); let res=1, base=x; while(n>0){ if(n%2===1) res*=base; base*=base; n=Math.floor(n/2); } return res;", "return [fastPow(2, 10), fastPow(2, -2), fastPow(5, 0)];", [1024, 0.25, 1], "return fastPow(3, 4);", 81, "return fastPow(1, 100);", 1],
  ["string-anagram-check", "Case-Insensitive Anagram Checker", "Easy", ["Strings"], "areAnagrams", "(a, b)", "const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g,'').split('').sort().join(''); return norm(a) === norm(b);", "return [areAnagrams('Listen', 'Silent'), areAnagrams('hello', 'world')];", [true, false], "return areAnagrams('Astronomer', 'Moon starer');", true, "return areAnagrams('', '');", true],
  ["remove-adjacent-dups", "Remove All Adjacent Duplicate Chars", "Easy", ["Strings", "Stacks"], "removeAdjDups", "(s)", "const st=[]; for(const c of s){ if(st[st.length-1]===c) st.pop(); else st.push(c); } return st.join('');", "return removeAdjDups('abbaca');", "ca", "return removeAdjDups('azxxzy');", "ay", "return removeAdjDups('');", ""],
  ["custom-string-split", "Implement Split Utility Without Regex", "Easy", ["Strings"], "splitBy", "(str, sep)", "if (sep==='') return [...str]; const out=[]; let idx=0; while(true){ const found=str.indexOf(sep, idx); if(found===-1){ out.push(str.slice(idx)); break; } out.push(str.slice(idx, found)); idx=found+sep.length; } return out;", "return splitBy('a,b,c', ',');", ['a','b','c'], "return splitBy('abc', '');", ['a','b','c'], "return splitBy('hello', ',');", ['hello']],
  ["build-tree-from-flat", "Convert Flat Array With parentId To Tree", "Hard", ["Objects", "Trees"], "buildTree", "(nodes)", "const map={}, roots=[]; nodes.forEach(n=>{ map[n.id]={...n, children:[]}; }); nodes.forEach(n=>{ if(n.parentId==null) roots.push(map[n.id]); else map[n.parentId]?.children.push(map[n.id]); }); return roots;", "const t = buildTree([{id:1,parentId:null},{id:2,parentId:1},{id:3,parentId:1}]); return [t.length, t[0].children.length];", [1, 2], "return buildTree([]);", [], "return buildTree([{id:5,parentId:null}])[0].children;", []],
  ["flatten-tree-nodes", "Flatten Tree Into Preorder Array", "Medium", ["Trees", "Recursion"], "flattenTree", "(roots)", "const out=[]; function walk(list){ for(const n of list){ out.push(n.id); if(n.children?.length) walk(n.children); } } walk(roots); return out;", "return flattenTree([{id:1,children:[{id:2,children:[]},{id:3,children:[{id:4,children:[]}]}]}]);", [1,2,3,4], "return flattenTree([]);", [], "return flattenTree([{id:9}]);", [9]],
  ["promise-sequence-reduce", "Chain Async Reducers Sequentially", "Medium", ["Promises"], "reduceAsync", "(arr, fn, init)", "let acc=init; for(let i=0;i<arr.length;i++) acc = await fn(acc, arr[i], i); return acc;", "return await reduceAsync([1,2,3], async(s,x)=>s+x, 10);", 16, "return await reduceAsync([], async(s,x)=>s+x, 5);", 5, "return await reduceAsync(['a','b'], async(s,x)=>s+x, '');", 'ab', true],
  ["create-countdown-generator", "Closures Countdown Stepper", "Easy", ["Closures"], "countdownFrom", "(n)", "let cur = n; return () => cur > 0 ? cur-- : 0;", "const c = countdownFrom(3); return [c(), c(), c(), c()];", [3,2,1,0], "const z = countdownFrom(0); return z();", 0, "const one = countdownFrom(1); return [one(), one()];", [1,0]],
  ["create-id-generator", "Scoped Auto-Incrementing ID Maker", "Easy", ["Closures", "Strings"], "idMaker", "(prefix = 'id')", "let n=0; return () => prefix + '_' + (++n);", "const gen = idMaker('item'); return [gen(), gen(), gen()];", ['item_1','item_2','item_3'], "const g2 = idMaker(); return g2();", "id_1", "const a=idMaker('a'), b=idMaker('a'); return [a(), b()];", ['a_1','a_1']],
  ["safe-json-path-search", "Search Nested Objects For Predicate Match", "Medium", ["Objects", "Recursion"], "findDeep", "(obj, pred)", "if (pred(obj)) return obj; if (!obj || typeof obj !== 'object') return null; const vals = Array.isArray(obj) ? obj : Object.values(obj); for (const v of vals) { const found = findDeep(v, pred); if (found !== null) return found; } return null;", "return findDeep({a:[{id:1},{id:2, ok:true}]}, x => x && x.ok === true);", {id:2,ok:true}, "return findDeep({a:1}, x => x === 99);", null, "return findDeep(null, () => false);", null],
  ["format-duration-ms", "Format Milliseconds to `mm:ss`", "Easy", ["Strings", "Math"], "formatMs", "(ms)", "const tot = Math.floor(ms/1000); const m = String(Math.floor(tot/60)).padStart(2,'0'); const s = String(tot%60).padStart(2,'0'); return m+':'+s;", "return [formatMs(65000), formatMs(5000), formatMs(0)];", ["01:05","00:05","00:00"], "return formatMs(600000);", "10:00", "return formatMs(999);", "00:00"],
  ["array-symmetric-diff", "Symmetric Difference Between Arrays", "Easy", ["Arrays", "Set"], "symDiff", "(a, b)", "const sa=new Set(a), sb=new Set(b); return [...a.filter(x=>!sb.has(x)), ...b.filter(x=>!sa.has(x))];", "return symDiff([1,2,3], [2,3,4]);", [1,4], "return symDiff([1,2], [1,2]);", [], "return symDiff([], [5]);", [5]],
  ["invert-boolean-map", "Toggle All Booleans in Config Object", "Easy", ["Objects"], "invertFlags", "(obj)", "const out={}; for(const [k,v] of Object.entries(obj)) out[k] = typeof v==='boolean' ? !v : v; return out;", "return invertFlags({dark:true, beta:false, name:'md'});", {dark:false,beta:true,name:'md'}, "return invertFlags({});", {}, "return invertFlags({a:true});", {a:false}],
  ["validate-password-js", "Password Strength Validator", "Easy", ["Strings", "Regex"], "isStrongPassword", "(pw)", "return pw.length >= 8 && /[A-Z]/.test(pw) && /[a-z]/.test(pw) && /\\d/.test(pw);", "return [isStrongPassword('Abcd1234'), isStrongPassword('weak')];", [true,false], "return isStrongPassword('NO_LOWER1');", false, "return isStrongPassword('Ab1');", false],
  ["parse-cookie-header", "Parse HTTP Cookie String Into Object", "Easy", ["Strings", "Objects"], "parseCookies", "(header)", "if (!header) return {}; const out={}; for(const p of header.split(';')){ const idx=p.indexOf('='); if(idx!==-1) out[p.slice(0,idx).trim()]=decodeURIComponent(p.slice(idx+1).trim()); } return out;", "return parseCookies('theme=dark; token=abc%3D1');", {theme:'dark',token:'abc=1'}, "return parseCookies('');", {}, "return parseCookies('a=1');", {a:'1'}],
  ["deep-equal-arrays-unordered", "Compare Two Arrays Ignoring Order", "Easy", ["Arrays", "Map"], "sameElements", "(a, b)", "if (a.length!==b.length) return false; const m=new Map(); for(const x of a) m.set(x,(m.get(x)||0)+1); for(const y of b){ if(!m.get(y)) return false; m.set(y, m.get(y)-1); } return true;", "return [sameElements([1,2,2], [2,1,2]), sameElements([1,2], [1,1])];", [true,false], "return sameElements([], []);", true, "return sameElements([1], [1,2]);", false],
  ["batch-collect-events", "In-Memory Batch Buffer With Flush", "Medium", ["Closures", "Arrays"], "createBatcher", "(size)", "let buf=[], flushed=[]; return { push(x){ buf.push(x); if(buf.length>=size){ flushed.push(buf); buf=[]; } }, flush(){ if(buf.length){ flushed.push(buf); buf=[]; } return flushed; } };", "const b = createBatcher(2); b.push(1); b.push(2); b.push(3); return b.flush();", [[1,2],[3]], "const b = createBatcher(3); return b.flush();", [], "const b = createBatcher(2); b.push(9); b.push(8); return b.flush();", [[9,8]]],
  ["min-stack-js", "Implement O(1) MinStack Helper", "Medium", ["Stacks", "Design"], "createMinStack", "()", "const st=[], mins=[]; return { push(v){ st.push(v); mins.push(mins.length?Math.min(v, mins[mins.length-1]):v); }, pop(){ mins.pop(); return st.pop(); }, min(){ return mins[mins.length-1]; } };", "const s = createMinStack(); s.push(5); s.push(2); s.push(8); const a = s.min(); s.pop(); s.pop(); return [a, s.min()];", [2, 5], "const s = createMinStack(); s.push(-1); return s.min();", -1, "const s = createMinStack(); s.push(3); s.push(1); return s.min();", 1],
  ["queue-two-stacks", "Implement Queue Using Two Stacks", "Medium", ["Stacks", "Queues"], "createQueue", "()", "const inS=[], outS=[]; function shift(){ if(!outS.length) while(inS.length) outS.push(inS.pop()); } return { enqueue:(v)=>inS.push(v), dequeue(){ shift(); return outS.pop(); }, peek(){ shift(); return outS[outS.length-1]; } };", "const q = createQueue(); q.enqueue(1); q.enqueue(2); const a = q.dequeue(); q.enqueue(3); return [a, q.peek(), q.dequeue(), q.dequeue()];", [1, 2, 2, 3], "const q = createQueue(); q.enqueue(9); return q.dequeue();", 9, "const q = createQueue(); return q.dequeue();", undefined],
  ["circular-ring-buffer", "Fixed-Size Circular Ring Buffer", "Medium", ["Queues", "Arrays"], "createRingBuffer", "(cap)", "const buf = []; return { write(v){ if(buf.length>=cap) buf.shift(); buf.push(v); }, items: ()=>[...buf] };", "const r = createRingBuffer(3); r.write(1); r.write(2); r.write(3); r.write(4); return r.items();", [2,3,4], "const r = createRingBuffer(2); r.write('a'); return r.items();", ['a'], "return createRingBuffer(2).items();", []],
  ["observable-mini-stream", "Mini Reactive Observable Stream", "Hard", ["Design Patterns", "Functions"], "fromArray", "(arr)", "return { map(fn){ return fromArray(arr.map(fn)); }, filter(pred){ return fromArray(arr.filter(pred)); }, subscribe(cb){ arr.forEach(cb); } };", "const out=[]; fromArray([1,2,3,4]).filter(x=>x%2===0).map(x=>x*10).subscribe(v=>out.push(v)); return out;", [20,40], "const out=[]; fromArray([]).subscribe(v=>out.push(v)); return out;", [], "let s=0; fromArray([5,5]).subscribe(x=>s+=x); return s;", 10],
  ["custom-string-camelize", "Kebab & Space String to camelCase", "Easy", ["Strings"], "camelize", "(str)", "return String(str).trim().replace(/[-_\\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '');", "return camelize('font-size-small');", "fontSizeSmall", "return camelize('hello world');", "helloWorld", "return camelize('plain');", "plain"],
  ["custom-string-kebab", "Convert camelCase/Space to kebab-case", "Easy", ["Strings"], "kebabCase", "(str)", "return String(str).replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[\\s_]+/g, '-').toLowerCase();", "return kebabCase('backgroundColorPrimary');", "background-color-primary", "return kebabCase('hello world');", "hello-world", "return kebabCase('btn');", "btn"],
  ["deep-merge-arrays-concat", "Deep Merge Objects With Array Concat", "Medium", ["Objects", "Recursion"], "mergeWithArrays", "(a, b)", "const out={...a}; for(const [k,v] of Object.entries(b)){ if(Array.isArray(out[k])&&Array.isArray(v)) out[k]=[...out[k],...v]; else if(v&&typeof v==='object'&&!Array.isArray(v)&&out[k]&&typeof out[k]==='object') out[k]=mergeWithArrays(out[k],v); else out[k]=v; } return out;", "return mergeWithArrays({tags:['js'], cfg:{a:1}}, {tags:['react'], cfg:{b:2}});", {tags:['js','react'],cfg:{a:1,b:2}}, "return mergeWithArrays({}, {x:1});", {x:1}, "return mergeWithArrays({x:1}, {x:2});", {x:2}],
  ["validate-indian-phone", "Validate 10-Digit Indian Mobile Number", "Easy", ["Strings", "Regex"], "isValidIndianMobile", "(phone)", "const digits = String(phone).replace(/[^\\d]/g, '').replace(/^91(?=[6-9]\\d{9}$)/, '').replace(/^0(?=[6-9]\\d{9}$)/, ''); return /^[6-9]\\d{9}$/.test(digits);", "return [isValidIndianMobile('+91 98765 43210'), isValidIndianMobile('1234567890')];", [true, false], "return isValidIndianMobile('9999988888');", true, "return isValidIndianMobile('999');", false],
  ["count-substrings", "Count Non-Overlapping Substrings", "Easy", ["Strings"], "countSubstr", "(str, sub)", "if (!sub) return 0; let c=0, i=0; while((i=str.indexOf(sub, i))!==-1){ c++; i+=sub.length; } return c;", "return countSubstr('ababab', 'ab');", 3, "return countSubstr('aaaa', 'aa');", 2, "return countSubstr('abc', '');", 0],
  ["sum-range-inclusive", "Sum All Numbers Between A and B", "Easy", ["Math"], "sumBetween", "(a, b)", "const lo=Math.min(a,b), hi=Math.max(a,b); return ((hi - lo + 1) * (lo + hi)) / 2;", "return [sumBetween(1, 5), sumBetween(5, 1)];", [15, 15], "return sumBetween(-2, 2);", 0, "return sumBetween(4, 4);", 4],
  ["unique-sorted-merge", "Merge Multiple Arrays Sorted Unique", "Easy", ["Arrays", "Set"], "mergeUniqueSorted", "(...arrays)", "return Array.from(new Set(arrays.flat())).sort((a,b)=>a-b);", "return mergeUniqueSorted([3,1], [2,3,5], [4,1]);", [1,2,3,4,5], "return mergeUniqueSorted([], []);", [], "return mergeUniqueSorted([9,2,9]);", [2,9]],
  ["map-with-concurrency-keys", "Resolve Object Values Async", "Medium", ["Promises", "Objects"], "resolveObjectPromises", "(obj)", "return Promise.all(Object.entries(obj).map(async ([k, v]) => [k, await v])).then(Object.fromEntries);", "return await resolveObjectPromises({a:Promise.resolve(1), b:2});", {a:1,b:2}, "return await resolveObjectPromises({});", {}, "return await resolveObjectPromises({x:Promise.resolve('hi')});", {x:'hi'}, true],
  ["array-frequency-top-k", "Find Most Frequent Item in Array", "Easy", ["Arrays", "Map"], "mostFrequent", "(arr)", "if (!arr.length) return null; const m=new Map(); let best=arr[0], max=0; for(const x of arr){ const c=(m.get(x)||0)+1; m.set(x,c); if(c>max){max=c; best=x;} } return best;", "return mostFrequent(['js','ts','js','react']);", "js", "return mostFrequent([]);", null, "return mostFrequent([7]);", 7],
  ["deep-replace-string", "Replace Target Value Deeply in JSON Tree", "Medium", ["Objects", "Recursion"], "replaceDeep", "(node, fromVal, toVal)", "if (node === fromVal) return toVal; if (!node || typeof node !== 'object') return node; if (Array.isArray(node)) return node.map(x => replaceDeep(x, fromVal, toVal)); const out={}; for(const [k,v] of Object.entries(node)) out[k]=replaceDeep(v, fromVal, toVal); return out;", "return replaceDeep({a:'OLD', b:[1,'OLD']}, 'OLD', 'NEW');", {a:'NEW',b:[1,'NEW']}, "return replaceDeep(5, 5, 9);", 9, "return replaceDeep(null, 1, 2);", null],
  ["lazy-range-iterator", "Implement Pull-Based Next Stepper", "Medium", ["Closures", "Iterators"], "createStepper", "(start, end, step = 1)", "let cur = start; return () => { if (cur >= end) return { done: true, value: null }; const value = cur; cur += step; return { done: false, value }; };", "const next = createStepper(0, 4, 2); return [next(), next(), next()];", [{done:false,value:0},{done:false,value:2},{done:true,value:null}], "const n = createStepper(5, 5); return n();", {done:true,value:null}, "const m = createStepper(1, 2); return m().value;", 1],
  ["deep-keys-paths-list", "List All Leaf Key Paths", "Medium", ["Objects", "Recursion"], "listPaths", "(obj, prefix = '')", "if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return prefix ? [prefix] : []; const out=[]; for(const [k,v] of Object.entries(obj)) out.push(...listPaths(v, prefix ? prefix+'.'+k : k)); return out;", "return listPaths({user:{name:'M', id:1}, active:true});", ['user.name','user.id','active'], "return listPaths({});", [], "return listPaths({a:{b:[1,2]}});", ['a.b']],
  ["debounce-flushable", "Debounce With Manual Flush Method", "Medium", ["Closures", "Timers"], "flushDebounce", "(fn, ms)", "let t, lastArgs; const d = (...args) => { lastArgs = args; clearTimeout(t); t = setTimeout(() => { t = null; fn(...lastArgs); }, ms); }; d.flush = () => { if (t) { clearTimeout(t); t = null; fn(...lastArgs); } }; return d;", "let out=0; const d = flushDebounce(x=>{out=x;}, 500); d(42); d.flush(); return out;", 42, "let out=0; const d = flushDebounce(x=>{out=x;}, 20); d(7); await new Promise(r=>setTimeout(r,50)); return out;", 7, "let out=0; const d = flushDebounce(()=>{out++;}, 20); d.flush(); return out;", 0, false],
  ["retry-conditional", "Retry Only When Predicate Allows", "Medium", ["Promises", "Async/Await"], "retryIf", "(fn, shouldRetry, max)", "return (async()=>{ for(let i=0;;i++){ try{return await fn();}catch(e){ if(i>=max || !shouldRetry(e)) throw e; } } })();", "let c=0; return await retryIf(async()=>{c++; if(c===1) throw 'TEMP'; return 'ok';}, e=>e==='TEMP', 2);", "ok", "try{ await retryIf(async()=>{throw 'FATAL';}, e=>e==='TEMP', 3); return 'ok'; }catch(e){ return e; }", "FATAL", "return await retryIf(async()=>1, ()=>true, 1);", 1, false],
  ["throttle-trailing", "Throttle Preserving Final Trailing Call", "Hard", ["Closures", "Timers"], "throttleTrailing", "(fn, ms)", "let wait=false, queued=null; return function(...args){ if(!wait){ fn.apply(this,args); wait=true; const step=()=>{ if(queued){ const a=queued; queued=null; fn.apply(this,a); setTimeout(step, ms); } else wait=false; }; setTimeout(step, ms); } else queued=args; };", "const out=[]; const t = throttleTrailing(x=>out.push(x), 30); t(1); t(2); t(3); await new Promise(r=>setTimeout(r, 70)); return out;", [1, 3], "const out=[]; const t = throttleTrailing(x=>out.push(x), 20); t('a'); return out;", ['a'], "const out=[]; const t = throttleTrailing(x=>out.push(x), 20); t(5); await new Promise(r=>setTimeout(r,45)); t(6); return out;", [5, 6], false],
];

for (const row of extraJsSpecs) {
  jsCoreProblems.push({
    slug: row.slug,
    title: row.title,
    difficulty: row.difficulty,
    timeMins: row.timeMins,
    companies: row.companies,
    tags: row.tags,
    summary: row.summary,
    prompt: row.prompt,
    examples: [{ input: row.tests[0].code.replace(/^return\s+/, ""), output: JSON.stringify(row.tests[0].expected) }],
    constraints: ["Do not use external libraries", "Pass all edge cases cleanly"],
    entryFn: row.fn,
    starterCode: row.starter,
    solutionCode: row.solution,
    hints: ["Think carefully about edge inputs and references.", "Keep logic modular and avoid mutating inputs."],
    tests: row.tests,
  });
}

for (const row of jsLibraryGenerators) {
  jsCoreProblems.push(makeProblemFromTuple(row));
}

for (const [slug, title, difficulty, tags, fn, params, body, c1, e1, c2, e2, c3, e3, isAsync] of moreJsUtilities) {
  jsCoreProblems.push(
    makeProblemFromTuple([
      slug,
      title,
      difficulty,
      ["Paytm", "Flipkart", "HCL", "Swiggy"].slice(0, 3),
      tags,
      `Implement \`${fn}\` utility cleanly in vanilla JavaScript.`,
      fn,
      params,
      body,
      c1,
      e1,
      c2,
      e2,
      c3,
      e3,
      Boolean(isAsync),
    ])
  );
}
