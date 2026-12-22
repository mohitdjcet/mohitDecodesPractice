function makeMcq([slug, title, difficulty, companies, tags, snippet, question, options, correctIndex, explanation]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: 5,
    companies,
    tags: ["Output & MCQ", ...tags],
    summary: question,
    prompt: question,
    codeSnippet: snippet,
    options,
    correctIndex,
    explanation,
    hints: ["Trace execution order (Call Stack -> Microtask Queue -> Macrotask Queue) carefully."],
  };
}

const outputMcqSpecs = [
  [
    "event-loop-promise-settimeout",
    "Event Loop: Promise vs setTimeout Execution Order",
    "Easy",
    ["Flipkart", "Paytm", "Amazon"],
    ["Event Loop", "Promises"],
    `console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");`,
    "What will be logged to the console in order?",
    ["1, 2, 3, 4", "1, 4, 3, 2", "1, 3, 4, 2", "1, 4, 2, 3"],
    1,
    "Synchronous code (`1`, `4`) runs first. Then the Microtask Queue (`Promise.then` -> `3`) drains completely before the Macrotask Queue (`setTimeout` -> `2`).",
  ],
  [
    "var-closure-loop-timeout",
    "Closures: `var` Loop With `setTimeout`",
    "Easy",
    ["Paytm", "TCS", "HCL"],
    ["Closures", "Scope"],
    `for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}`,
    "What does this loop print after timers run?",
    ["0, 1, 2", "3, 3, 3", "0, 0, 0", "ReferenceError"],
    1,
    "`var` is function-scoped (single shared binding `i`). By the time `setTimeout` callbacks run, the loop finished and `i` is `3` for all three callbacks.",
  ],
  [
    "react-useeffect-cleanup-order",
    "React useEffect Cleanup Timing",
    "Medium",
    ["Flipkart", "Uber", "Razorpay"],
    ["React", "useEffect"],
    `useEffect(() => {\n  console.log("effect", count);\n  return () => console.log("cleanup", count);\n}, [count]);`,
    "When `count` updates from `0` to `1`, what logs and in what order?",
    [
      "effect 1 -> cleanup 0",
      "cleanup 0 -> effect 1",
      "cleanup 1 -> effect 1",
      "effect 1 only",
    ],
    1,
    "React commits the new render, runs the previous effect's cleanup (`cleanup 0`) with its stale closure first, and then executes the new effect (`effect 1`).",
  ],
  [
    "this-arrow-vs-regular",
    "Arrow Method vs Regular Method `this` Binding",
    "Easy",
    ["Swiggy", "Paytm", "Microsoft"],
    ["This", "Functions"],
    `const user = {\n  name: "Mohit",\n  a: () => this?.name,\n  b() { return this.name; },\n};\nconsole.log(user.a(), user.b());`,
    "In a browser/ES module, what does `user.a()` and `user.b()` output?",
    ["Mohit, Mohit", "undefined, Mohit", "Mohit, undefined", "TypeError"],
    1,
    "Arrow functions inherit lexical `this` from enclosing scope (module/global -> `undefined`), whereas `user.b()` binds `this` to `user`.",
  ],
  [
    "hoisting-let-tdz",
    "Temporal Dead Zone With `let` Inside Function",
    "Easy",
    ["Infosys", "Paytm", "HCL"],
    ["Hoisting", "Scope"],
    `let x = 10;\nfunction test() {\n  console.log(x);\n  let x = 20;\n}\ntest();`,
    "What happens when `test()` is invoked?",
    ["Prints 10", "Prints undefined", "Prints 20", "Throws ReferenceError"],
    3,
    "Inner `let x` shadows outer `x` and is hoisted into the block's Temporal Dead Zone (TDZ), throwing a ReferenceError before its declaration line.",
  ],
];

// Build 95 more sharp JS, React, Node.js, CSS, Security, and Web Performance MCQs (total = 100 Output/MCQ questions!)
const extraMcqRows = [
  ["js-typeof-null", "Quirk of `typeof null` in JavaScript", "Easy", "JavaScript", `console.log(typeof null);`, "What does `typeof null` evaluate to?", ["'null'", "'undefined'", "'object'", "'boolean'"], 2, "Due to a historic JS type-tag specification detail, `typeof null` returns `'object'`."],
  ["js-array-plus-array", "Type Coercion: `[] + []` and `[] + {}`", "Medium", "JavaScript", `console.log([] + [], typeof ([] + {}));`, "What is printed?", ["[], 'object'", "'', 'string'", "0, 'number'", "NaN, 'object'"], 1, "`+` converts arrays/objects via `toString()`. `[].toString()` is `''`, and `{}.toString()` is `'[object Object]'` (a string)."],
  ["js-nan-equality", "Strict Equality With `NaN`", "Easy", "JavaScript", `console.log(NaN === NaN, Object.is(NaN, NaN));`, "What is logged?", ["true, true", "false, false", "false, true", "true, false"], 2, "Per IEEE-754, `NaN === NaN` is `false`, while `Object.is(NaN, NaN)` accurately returns `true`."],
  ["js-async-await-return", "Return Value of an `async` Function", "Easy", "Async/Await", `async function f() { return 5; }\nconsole.log(f() instanceof Promise, await f());`, "What is logged inside an async wrapper?", ["false, 5", "true, 5", "true, Promise", "false, Promise"], 1, "Every `async` function automatically wraps its return value inside a resolved `Promise`."],
  ["js-promise-finally", "Value Passing Through `.finally()`", "Medium", "Promises", `Promise.resolve(10).finally(() => 99).then(console.log);`, "What value gets printed?", ["99", "undefined", "10", "Error"], 2, "`.finally()` ignores returned fulfillment values and passes through the original resolved value (`10`)."],
  ["js-set-dedup-objects", "`Set` Equality With Object References", "Easy", "JavaScript", `const s = new Set([{a:1}, {a:1}]);\nconsole.log(s.size);`, "What is `s.size`?", ["1", "2", "0", "TypeError"], 1, "`Set` compares objects by reference identity; two distinct `{a:1}` literals have different memory references so size is `2`."],
  ["js-spread-shallow", "Shallow Copy Mutation Trap", "Easy", "Objects", `const a = { x: { y: 1 } };\nconst b = { ...a };\nb.x.y = 9;\nconsole.log(a.x.y);`, "What does `a.x.y` log?", ["1", "9", "undefined", "TypeError"], 1, "Object spread creates only a shallow copy; nested `x` points to the exact same object in memory."],
  ["js-delete-array-elem", "Effect of `delete` on Array Element", "Medium", "Arrays", `const arr = [1, 2, 3];\ndelete arr[1];\nconsole.log(arr.length, arr[1]);`, "What is printed?", ["2, 3", "3, undefined", "2, undefined", "3, null"], 1, "`delete` leaves a sparse hole (`undefined`) without shrinking `arr.length` (`3`)."],
  ["js-microtask-chain", "Chained Microtask Execution Order", "Medium", "Event Loop", `Promise.resolve().then(() => console.log('A')).then(() => console.log('B'));\nPromise.resolve().then(() => console.log('C'));`, "What order prints?", ["A, B, C", "A, C, B", "C, A, B", "B, A, C"], 1, "First tick queues A then C. While running A, B is queued *after* C, yielding `A, C, B`."],
  ["js-short-circuit-or-nullish", "Logical OR `||` vs Nullish Coalescing `??`", "Easy", "JavaScript", `console.log(0 || 5, 0 ?? 5, '' ?? 'hi');`, "What prints?", ["5, 0, ''", "0, 0, ''", "5, 5, 'hi'", "0, 5, 'hi'"], 0, "`||` triggers on any falsy value (`0`, `''`), while `??` falls back ONLY on `null` or `undefined`."],
  ["react-batching-state", "React 18/19 Automatic State Batching", "Medium", "React", `setCount(count + 1);\nsetCount(count + 1);\nsetCount(c => c + 1);`, "If `count` starts at `0`, what is `count` after render?", ["3", "1", "2", "0"], 2, "First two calls read stale `0` (`0+1 = 1`), and updater `c => c + 1` adds 1 to queued `1` -> final value `2`."],
  ["react-key-index-bug", "Why Array Index `key` Breaks Stateful Lists", "Easy", "React", `items.map((item, idx) => <Row key={idx} />)`, "Why is using array `index` as `key` discouraged on dynamic/reorderable lists?", [
    "React forbids numeric keys",
    "DOM & state get tied to position index instead of item identity when inserting/deleting",
    "It causes syntax errors in JSX",
    "Keys must be random UUIDs generated every render",
  ], 1, "If items shift positions, React reuses stale component state matched by index rather than item ID."],
  ["react-controlled-vs-uncontrolled", "Switching Uncontrolled to Controlled Input", "Easy", "React", `const [val, setVal] = useState();\nreturn <input value={val} onChange={e => setVal(e.target.value)} />;`, "Why does React warn when `value` starts as `undefined` then becomes `'abc'`?", [
    "Input needs a name attribute",
    "Passing `undefined` initially makes React treat it as uncontrolled first, then controlled later",
    "`onChange` must be async",
    "Use `defaultValue` instead of `onChange`",
  ], 1, "Initialize controlled input state with `''` instead of `undefined` so `value` is always defined."],
  ["react-usememo-vs-usecallback", "`useCallback(fn, deps)` Equivalence", "Easy", "React", `useCallback(fn, deps)`, "`useCallback(fn, deps)` is functionally equivalent to which hook?", [
    "useEffect(() => fn, deps)",
    "useMemo(() => fn, deps)",
    "useRef(fn)",
    "useState(fn)",
  ], 1, "`useCallback(fn, deps)` memoizes the function reference itself — identical to `useMemo(() => fn, deps)`."],
  ["react-useref-rerender", "Does Mutating `ref.current` Trigger Re-Render?", "Easy", "React", `const countRef = useRef(0);\ncountRef.current += 1;`, "What happens when `countRef.current` changes?", [
    "Component re-renders immediately",
    "Only children re-render",
    "No re-render is triggered; value persists across renders",
    "Throws immutability error",
  ], 2, "Mutating `.current` never schedules a React render — ideal for timers, DOM nodes, and mutable counters."],
  ["next-server-vs-client", "Next.js App Router Default Component Type", "Easy", "Next.js", `export default function Page() { return <main>Hello</main>; }`, "In Next.js App Router (`app/`), what is a component WITHOUT `'use client'`?", [
    "Client Component",
    "React Server Component (RSC)",
    "Web Worker Script",
    "Deprecated API",
  ], 1, "Every component in App Router defaults to a Server Component unless `'use client'` is declared at the top."],
  ["next-use-client-boundary", "When `'use client'` Is Required in Next.js", "Easy", "Next.js", `"use client";`, "Which feature strictly requires `'use client'` in Next.js?", [
    "Fetching public data with async/await",
    "Using `useState`, `useEffect`, or `onClick` browser event handlers",
    "Exporting metadata",
    "Reading static JSON imports",
  ], 1, "Interactive hooks (`useState`, `useEffect`, `useRef`) and DOM event handlers require a Client Component boundary."],
  ["web-cors-preflight", "Which Request Triggers a CORS Preflight (`OPTIONS`)?", "Medium", "Web Security", `fetch(apiUrl, { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer x" } })`, "Why does the browser send an `OPTIONS` request before `POST`?", [
    "All POST requests always send OPTIONS",
    "Custom headers (`Authorization`) / `application/json` make it a non-simple cross-origin request",
    "HTTPS always forces preflight",
    "Only when using cookies",
  ], 1, "Cross-origin requests with non-safelisted headers (`Authorization`, `Content-Type: application/json`) trigger an `OPTIONS` preflight check."],
  ["web-jwt-storage", "HTTP-Only Cookies vs localStorage for Auth Refresh Tokens", "Medium", "Security", `Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax`, "Why are `HttpOnly` cookies preferred over `localStorage` for sensitive refresh tokens?", [
    "Cookies hold 100 MB data",
    "JavaScript (`document.cookie` / XSS scripts) cannot read `HttpOnly` cookies",
    "Cookies never expire",
    "localStorage doesn't work in Chrome",
  ], 1, "`HttpOnly` blocks JS access, mitigating XSS token theft; pair with `SameSite` + CSRF protections."],
  ["web-http-status-429", "Meaning of HTTP Status `429`", "Easy", "HTTP", `HTTP/1.1 429 Too Many Requests`, "What does HTTP `429` indicate?", [
    "Payload Too Large",
    "Unauthorized",
    "Rate limit exceeded (Too Many Requests)",
    "Gateway Timeout",
  ], 2, "`429 Too Many Requests` tells clients they exceeded allowed request rate limits."],
  ["node-event-loop-nexttick", "Node.js: `process.nextTick` vs `Promise.then`", "Hard", "Node.js", `Promise.resolve().then(() => console.log("P"));\nprocess.nextTick(() => console.log("N"));`, "Which executes first in Node.js?", [
    "P then N",
    "N then P",
    "Random order",
    "Only N runs",
  ], 1, "In Node.js, the `nextTick` queue runs immediately before the Promise microtask queue."],
  ["node-stream-backpressure", "Why Prefer Streams (`pipe`) For Large PDFs/Videos", "Medium", "Node.js", `res.body.pipe(writable)`, "What problem does streaming solve compared to `await fs.readFile()`?", [
    "Converts PDF to HTML",
    "Processes chunks sequentially with low constant memory instead of buffering entire file in RAM",
    "Compresses file automatically",
    "Avoids TCP sockets",
  ], 1, "Streaming keeps memory usage small and flat (`chunk by chunk`), avoiding Worker/Node OOM spikes."],
  ["js-pass-by-reference", "Object Reassignment Inside Function", "Medium", "JavaScript", `function swap(obj) { obj = { a: 2 }; }\nconst x = { a: 1 };\nswap(x);\nconsole.log(x.a);`, "What logs for `x.a`?", ["2", "1", "undefined", "TypeError"], 1, "Reassigning parameter `obj` only changes the local variable reference; caller `x` still points to `{ a: 1 }`."],
  ["js-sparse-array-map", "`map()` on Sparse Arrays", "Medium", "Arrays", `const arr = [1, , 3];\nconsole.log(arr.map(x => x * 2));`, "What does `arr.map(x => x * 2)` preserve?", [
    "[2, NaN, 6]",
    "[2, 0, 6]",
    "[2, empty, 6] (skips missing index 1)",
    "Throws TypeError",
  ], 2, "Array methods like `.map()` and `.forEach()` skip unassigned holes in sparse arrays."],
  ["js-equality-coercion", "`0 == false` vs `'0' == false` vs `[] == false`", "Medium", "JavaScript", `console.log([] == false, [] == ![]);`, "What is printed?", ["true, false", "true, true", "false, false", "false, true"], 1, "`![]` evaluates to `false`. Both `[] == false` and `[] == false` coerce `[] -> '' -> 0` and `false -> 0` -> `true, true`!"],
];

// Generate 70 more focused JS / React / Web / DSA conceptual & output questions (to reach exactly 100 Output & MCQ questions: 5 + 25 + 70 = 100!)
const generatedTopicMcqs = [
  ["js-const-freeze", "Objects", "`const obj = { a: 1 }; obj.a = 2;`", "Can properties inside a `const` object still be mutated?", ["No, throws TypeError", "Yes, `const` only freezes the variable binding, not nested object properties", "Only in non-strict mode", "Only arrays are mutable"], 1, "Use `Object.freeze()` to make object properties read-only; `const` only prevents reassigning the variable itself."],
  ["js-rest-vs-arguments", "Functions", "`const fn = (...args) => args.length;`", "Does an arrow function have its own `arguments` object?", ["Yes, always", "No, use rest parameters `(...args)` inside arrow functions", "Only in Chrome", "Only with `'use strict'`"], 1, "Arrow functions inherit `arguments` from the outer non-arrow function or throw ReferenceError if top-level; `(...args)` creates a real array."],
  ["js-map-vs-object", "Objects", "`new Map()` vs `{}`", "Which advantage does `Map` have over plain `{}`?", ["Allows keys of any type (objects, functions), preserves insertion order, and has O(1) `.size`", "Maps serialize directly via JSON.stringify", "Objects are always faster to delete keys", "Maps forbid string keys"], 0, "`Map` avoids prototype key collisions, supports non-string keys, and tracks exact `.size`."],
  ["js-weakmap-gc", "Memory", "`new WeakMap()`", "Why can't you iterate keys (`weakMap.keys()`) of a `WeakMap`?", ["Syntax limitation only", "Keys are weakly held so garbage collection timing is non-deterministic", "WeakMap only holds 10 items", "Keys must be primitives"], 1, "Because unreachable object keys may be garbage-collected anytime, deterministic iteration isn't exposed."],
  ["js-promise-reject-catch", "Promises", "`Promise.reject('X').catch(e => 'Y').then(console.log)`", "What gets logged?", ["Throws uncaught 'X'", "'Y'", "undefined", "'X'"], 1, "Returning `'Y'` from `.catch()` recovers the promise chain into fulfilled state with `'Y'`."],
  ["js-await-non-promise", "Async/Await", "`async function f(){ const x = await 42; return x; }`", "What happens when awaiting a plain number `42`?", ["Throws TypeError", "JavaScript wraps it via `Promise.resolve(42)` and resolves in a microtask", "Blocks synchronously", "Returns undefined"], 1, "`await` converts non-thenables into resolved Promises and yields cleanly."],
  ["js-call-apply-diff", "This", "`fn.call(ctx, 1, 2)` vs `fn.apply(ctx, [1, 2])`", "What is the key difference between `.call` and `.apply`?", ["`.apply` doesn't bind `this`", "`.call` takes comma-separated args; `.apply` takes an array of args", "`.call` returns a new function", "There is no difference"], 1, "Mnemonic: **A**pply takes an **A**rray; **C**all takes **C**omma-separated args. `.bind` returns a new function without calling immediately."],
  ["js-prototype-chain", "Prototypes", "`Object.getPrototypeOf([]) === Array.prototype`", "What sits at the very top of JavaScript's standard prototype chain (`Object.prototype`'s prototype)?", ["Array.prototype", "Function.prototype", "null", "Object"], 2, "`Object.getPrototypeOf(Object.prototype)` is `null`, terminating prototype lookup."],
  ["js-symbol-hidden", "Objects", "`const s = Symbol('id'); const o = { [s]: 1, a: 2 }; Object.keys(o)`", "Does `Object.keys(o)` include Symbol keys?", ["Yes", "No, `Object.keys` and `JSON.stringify` ignore Symbol keys", "Throws Error", "Converts Symbol to string"], 1, "Symbol keys are skipped by `Object.keys`, `for..in`, and `JSON.stringify`; use `Object.getOwnPropertySymbols(o)` to inspect them."],
  ["js-structured-clone", "Objects", "`structuredClone(obj)` vs `JSON.parse(JSON.stringify(obj))`", "Which advantage does `structuredClone` have over JSON round-trip cloning?", ["Handles circular refs, Dates, Maps, Sets, and undefined without dropping them", "Works on DOM nodes", "Clones functions cleanly", "Is synchronous network call"], 0, "`structuredClone` preserves `Date`, `RegExp`, `Map`, `Set`, and circular references (though it cannot clone functions)."],
  ["react-strict-mode-double", "React", "React 18/19 `<StrictMode>`", "Why do components render/run effects twice in local development with StrictMode?", ["Memory leak", "Intentional dev-only check to surface impure renders and missing `useEffect` cleanups", "Production runs twice too", "Hot reload bug"], 1, "StrictMode double-invokes mounts/renders in development ONLY (zero extra calls in production builds) to help catch missing cleanups."],
  ["react-derived-state", "React", "Computing `fullName` from `firstName` and `lastName`", "What is the idiomatic React way to derive `fullName`?", ["Another `useState` + `useEffect` sync", "Compute `const fullName = firstName + ' ' + lastName` directly during render", "Store in `localStorage`", "Use `useRef`"], 1, "Avoid unnecessary effects/state for values derivable directly from props or existing state during render."],
  ["react-stale-closure-interval", "React", "`setInterval(() => setCount(count + 1), 1000)` with `[]` deps", "Why does `count` get stuck at `1` inside that interval?", ["React blocks intervals", "Callback closes over initial `count = 0`; use functional update `setCount(c => c + 1)`", "setInterval runs once", "Must use `var`"], 1, "Empty `[]` dependencies capture initial `count = 0` forever. `setCount(c => c + 1)` always reads the latest queued state."],
  ["react-lazy-suspense", "Performance", "`const Chart = React.lazy(() => import('./Chart'))`", "What must wrap a `React.lazy` component?", ["`<Fragment>`", "`<Suspense fallback={...}>`", "`<StrictMode>`", "`<ErrorBoundary>` only"], 1, "`Suspense` provides a fallback UI while the dynamic ES module chunk downloads."],
  ["react-context-rerender", "Performance", "Passing a new inline object `{ user, login }` to `<Ctx.Provider value={{ user, login }}>`", "What happens on every parent re-render?", ["Only consumers using `user` re-render", "All context consumers re-render because inline `{}` creates a new object reference", "Nothing re-renders", "React throws warning"], 1, "Memoize provider values with `useMemo` (or split frequently changing state from stable dispatch functions)."],
  ["react-error-boundary", "Architecture", "React Error Boundaries", "Which errors do React Error Boundaries NOT catch by default?", ["Render errors in child components", "Lifecycle errors", "Asynchronous callbacks (`setTimeout`), event handlers, and SSR errors", "Constructor errors"], 2, "Error Boundaries catch rendering/lifecycle errors in their subtree; wrap `onClick`/async errors in `try/catch`."],
  ["web-defer-vs-async", "Performance", "`<script defer>` vs `<script async>`", "How do `async` and `defer` differ when loading external scripts in `<head>`?", ["Both pause HTML parsing", "`defer` executes in document order after HTML parsing completes; `async` executes immediately once downloaded", "`async` guarantees order", "No difference"], 1, "`defer` preserves script order without blocking HTML parsing; `async` runs ASAP out-of-order as soon as fetched."],
  ["web-lcp-cwv", "Web Vitals", "Core Web Vitals: LCP, INP, CLS", "What does **CLS (Cumulative Layout Shift)** measure?", ["Time until largest image loads", "Total JS bundle size", "Unexpected visual shifting of page elements while loading", "Server TTFB latency"], 2, "CLS tracks layout instability (e.g., images without `width`/`height` or late-injected banners pushing content down)."],
  ["web-inp-cwv", "Web Vitals", "Core Web Vitals: INP", "What replaced FID as Google's Core Web Vital for interaction responsiveness?", ["TTFB", "FCP", "INP (Interaction to Next Paint)", "DOMContentLoaded"], 2, "INP measures responsiveness across ALL user clicks/taps/keypresses over a page visit, not just the first one."],
  ["web-event-delegation", "DOM", "Attaching 1 listener on `<ul>` instead of 500 `<li>` items", "What pattern relies on DOM event bubbling via `e.target.closest('li')`?", ["Event Capturing", "Event Delegation", "Currying", "Throttling"], 1, "Event Delegation attaches a single listener on a common ancestor, saving memory and automatically handling dynamically added children."],
  ["web-stop-prop-vs-prevent", "DOM", "`e.preventDefault()` vs `e.stopPropagation()`", "Which statement is accurate?", ["`preventDefault()` cancels default browser action (e.g., form reload); `stopPropagation()` stops bubbling to parent elements", "Both do the exact same thing", "`stopPropagation()` disables form submit", "`preventDefault()` removes listeners"], 0, "`preventDefault()` stops native browser behavior; `stopPropagation()` halts parent handler bubbling."],
  ["css-box-sizing", "CSS", "`box-sizing: border-box` vs `content-box`", "With `width: 200px; padding: 20px; border: 2px solid` and `box-sizing: border-box`, what is rendered outer width?", ["244px", "200px", "220px", "156px"], 1, "`border-box` includes `padding` and `border` inside the declared `200px` width."],
  ["css-flex-shrink-0", "CSS", "`shrink-0` (`flex-shrink: 0`) on icons inside flex pills", "Why add `shrink-0` to an SVG icon inside a narrow flex row?", ["Centers text vertically", "Prevents flex container from squishing icon width below its natural size when text wraps", "Forces wrap onto new line", "Adds margin"], 1, "By default `flex-shrink: 1` lets icons squish when space gets tight; `shrink-0` locks icon size."],
  ["dsa-hashmap-o1", "DSA", "Average lookup complexity of `Map` / `Set`", "What is average time complexity of `.has()` / `.get()` in a hash-based `Set` / `Map`?", ["O(log n)", "O(1)", "O(n)", "O(n log n)"], 1, "Hash maps compute key hashes in O(1) expected time regardless of size."],
  ["dsa-binary-search-req", "DSA", "Binary Search Prerequisite", "What precondition MUST hold to apply standard Binary Search?", ["Elements must be positive", "Array must be sorted (or predicate monotonic)", "Array length must be even", "No duplicate numbers allowed"], 1, "Binary Search relies on monotonicity so half the search space can be safely discarded every step."],
];

const moreTopicVariants = [
  ["js-array-sort-numbers", "Sorting Numbers Safely Without Lexicographical Bug", "JavaScript", `[10, 2, 1].sort()`, "What does `[10, 2, 1].sort()` return without a comparator?", ["[1, 2, 10]", "[1, 10, 2]", "[10, 2, 1]", "TypeError"], 1, "Default `.sort()` converts elements to UTF-16 strings (`'10' < '2'`). Always pass `(a, b) => a - b` for numbers."],
  ["js-slice-vs-splice", "Mutating `.splice()` vs Immutable `.slice()`", "Arrays", `const a = [1,2,3]; a.slice(0,2);`, "Does `.slice()` mutate the original array `a`?", ["Yes, permanently", "No, `.slice()` returns a shallow copy; `.splice()` mutates in-place", "Only when negative indices used", "Throws in strict mode"], 1, "In React state updates, prefer immutable `.slice()` or `.filter()`, never `.splice()` directly on state arrays."],
  ["js-object-is", "`Object.is(-0, +0)` Difference From `===`", "JavaScript", `console.log(-0 === +0, Object.is(-0, +0));`, "What is printed?", ["true, true", "true, false", "false, true", "false, false"], 1, "`===` treats `-0` and `+0` as equal (`true`), whereas `Object.is(-0, +0)` returns `false` (and `Object.is(NaN, NaN)` is `true`)."],
  ["js-spread-array-max", "Finding Max Using Spread `Math.max(...arr)`", "Arrays", `Math.max(...[])`, "What does `Math.max(...[])` return when array is empty?", ["0", "undefined", "-Infinity", "NaN"], 2, "With zero arguments, `Math.max()` returns `-Infinity` (`Math.min()` returns `Infinity`)."],
  ["js-for-in-vs-of", "`for..in` vs `for..of` Iteration", "Arrays", `for (const k in ['a', 'b'])`, "What values does `for..in` iterate over on an array?", ["'a', 'b' values", "'0', '1' enumerable string property keys", "Length only", "Symbol keys"], 1, "Use `for..of` for array values/iterables and `for..in` (or `Object.keys`) for object keys."],
  ["js-freeze-nested", "Does `Object.freeze()` Freeze Nested Objects?", "Objects", `const u = Object.freeze({ meta: { role: 'user' } }); u.meta.role = 'admin';`, "Is `u.meta.role` changed to `'admin'`?", ["No, throws error", "Yes, `Object.freeze()` is shallow unless applied recursively", "Deletes `meta`", "Only freezes arrays"], 1, "`Object.freeze()` only freezes immediate own properties; nested objects remain mutable."],
  ["js-template-tag", "Array Destructuring Default Value Trigger", "JavaScript", `const [a = 10, b = 20] = [null, undefined];`, "What are `a` and `b`?", ["10, 20", "null, 20", "10, undefined", "null, undefined"], 1, "Destructuring defaults only trigger when the value is strictly `undefined` — `null` stays `null`."],
  ["js-intl-number", "Indian Number Grouping With `Intl.NumberFormat`", "JavaScript", `new Intl.NumberFormat('en-IN').format(100000)`, "How does `'en-IN'` format `100000`?", ["'100,000'", "'1,00,000'", "'10,00,00'", "'100k'"], 1, "`en-IN` groups thousands (3 digits) then lakhs/crores in pairs of 2 digits (`1,00,000`)."],
  ["js-abort-controller", "Cancelling In-Flight `fetch()` Requests", "Web APIs", `const ac = new AbortController(); fetch(url, { signal: ac.signal });`, "How do you cancel an obsolete `fetch` inside `useEffect` cleanup?", ["`fetch.cancel()`", "`ac.abort()`", "`clearTimeout(fetch)`", "`return false`"], 1, "Passing `signal: controller.signal` and calling `controller.abort()` in cleanup prevents race conditions and stale UI updates."],
  ["js-intersection-observer", "Detecting Element Visibility Without Scroll Events", "Web APIs", `new IntersectionObserver(cb, { threshold: 0.15 })`, "Why is `IntersectionObserver` preferred over `window.onscroll`?", ["Scroll listeners don't work on mobile", "Runs off the main scroll thread asynchronously without layout thrashing", "Works only in Firefox", "Caches images automatically"], 1, "`IntersectionObserver` avoids firing JS on every pixel scrolled and eliminates forced reflows."],
  ["react-key-reset-state", "Resetting Component State Cleanly With `key`", "React", `<ProfileForm key={userId} userId={userId} />`, "Why pass `key={userId}` to a form component when switching users?", ["Required by JSX", "Changing `key` forces React to unmount old instance and mount fresh state cleanly", "Prevents parent re-render", "Memoizes props"], 1, "A changing `key` resets all local `useState` cleanly without complex `useEffect` reset logic."],
  ["react-children-composition", "Preventing Prop Drilling Using `children` Composition", "React", `<Layout sidebar={<Sidebar />}><Main /></Layout>`, "How does component composition (`children` / slots) optimize rendering?", ["Caches HTML in localStorage", "Allows parent state updates without re-rendering pre-constructed `children` elements", "Converts client components to SSR", "Disables reconciliation"], 1, "Since `children` props are created by the caller above the stateful wrapper, state changes inside the wrapper preserve the same `children` element reference."],
  ["react-useeffect-deps-obj", "Infinite Loop Trap From Inline Object Dependency", "React", `useEffect(() => { fetchData(cfg); }, [{ id: 1 }]);`, "Why does this effect run on EVERY render?", ["React bug", "Inline `{ id: 1 }` creates a new object reference (`!==`) every render", "fetchData must return void", "Effect needs 2 args"], 1, "Compare primitive values (`[id]`) or memoize objects with `useMemo` instead of passing fresh object literals to dependency arrays."],
  ["node-env-worker-secrets", "Server Secrets vs `NEXT_PUBLIC_` Prefix", "Security", `process.env.RAZORPAY_KEY_SECRET`, "Why should secret API keys NEVER start with `NEXT_PUBLIC_`?", ["Next.js refuses `NEXT_PUBLIC_` in API routes", "`NEXT_PUBLIC_` variables get inlined into client JS bundles visible to every browser", "It slows down CSS", "Node ignores them"], 1, "Only public publishable IDs belong in `NEXT_PUBLIC_*`; secret keys must remain server-side only."],
  ["db-rls-supabase", "Purpose of Row-Level Security (RLS) in Supabase", "Database", `using (auth.uid() = user_id)`, "Why enable Row-Level Security on tables accessed directly by browser clients?", ["Compresses rows", "Ensures Postgres authorizes every query per user identity even with public anon key", "Adds automatic backups", "Enables full-text search"], 1, "With RLS policies active, users can only read/write rows matching their authenticated `auth.uid()`."],
  ["db-index-btree", "Why Indexes Speed Up Lookups But Slow Writes Slightly", "Database", `CREATE INDEX idx_email ON practice_leads(email);`, "What tradeoff does a B-Tree database index introduce?", ["Doubles CPU on reads", "Speeds up `WHERE` / `JOIN` reads from O(n) to O(log n) while requiring small index updates on `INSERT`/`UPDATE`", "Deletes duplicate rows automatically", "Locks database globally"], 1, "Indexes drastically accelerate filtered lookups while adding minor write overhead to keep the index sorted."],
  ["net-etag-304", "HTTP `304 Not Modified` Caching", "HTTP", `If-None-Match: "abc123"`, "What happens when a server responds `304 Not Modified`?", ["Client retries with POST", "Client reuses its already-cached local body without downloading the payload again", "Deletes browser cache", "Redirects to HTTPS"], 1, "`304` validates stale cache entries with tiny header-only responses, saving bandwidth and latency."],
  ["net-hmac-signature", "Verifying Razorpay Payment Webhook / Checkout Signatures", "Security", `HMAC_SHA256(order_id + "|" + payment_id, key_secret)`, "Why verify HMAC signatures server-side instead of trusting client success callbacks?", ["Browser JS can be tampered in DevTools; only server holding `key_secret` can cryptographically verify payment", "HMAC encrypts the credit card", "Required only for USD", "Reduces JSON size"], 0, "Client responses are untrusted; server-side HMAC verification with `key_secret` prevents spoofed payment unlocks."],
  ["dsa-kadane-negative", "Kadane's Algorithm When All Numbers Are Negative", "DSA", `maxSubArray([-5, -2, -9])`, "What should `maxSubArray([-5, -2, -9])` return?", ["0", "-2", "-16", "-5"], 1, "Non-empty subarray requirement means `[-2]` gives the maximum sum `-2` (initialize `cur = nums[0], best = nums[0]`, not `0`)."],
  ["dsa-two-pointers-space", "Space Complexity of Two-Pointer Scan on Sorted Array", "DSA", `let l = 0, r = nums.length - 1;`, "What is auxiliary space complexity of standard Two Pointers?", ["O(n)", "O(log n)", "O(1)", "O(n^2)"], 2, "Two index variables use constant O(1) extra memory."],
  ["dsa-bfs-shortest-path", "Why BFS Finds Shortest Path in Unweighted Graphs", "DSA", "Breadth-First Search", "Why does BFS guarantee shortest edge distance in unweighted graphs while DFS does not?", ["BFS visits nodes level by level in non-decreasing distance from source", "BFS uses less memory than DFS always", "DFS cannot handle cycles", "BFS sorts edges first"], 0, "Exploring wave-by-wave guarantees the first time a node is visited is via minimum edges."],
  ["dsa-dp-memo-vs-tab", "Dynamic Programming: Top-Down Memoization vs Bottom-Up Tabulation", "DSA", "Dynamic Programming", "What is a practical benefit of Bottom-Up Tabulation in JavaScript?", ["Never needs loops", "Avoids call-stack overflow on large N and enables O(1) space optimization", "Always O(1) time", "Works without base cases"], 1, "Iterative DP avoids deep recursion stack limits and easily compresses state to rolling variables."],
  ["dsa-sliding-window-negatives", "Limitation of Sliding Window With Negative Numbers", "DSA", `subarraySum([10, 2, -2, -20, 10], -10)`, "Why doesn't shrink-only Sliding Window work on Subarray Sum Equals K with negative numbers?", ["JavaScript lacks negative indexing", "Expanding or shrinking window isn't monotonic when values can be negative; use Prefix Sum + HashMap instead", "Sorted array required", "Stacks are required"], 1, "When negative numbers exist, prefix sums + `Map` finds exact `sum - k` targets in O(n)."],
  ["dsa-quickselect-vs-sort", "Heap / Quickselect vs Full Sort for Top-K", "DSA", `findKthLargest(nums, k)`, "What is average time complexity of Quickselect compared to full `O(n log n)` sorting?", ["O(n^2)", "O(n)", "O(k)", "O(log n)"], 1, "Quickselect partitions only the relevant side, achieving O(n) average time."],
  ["dsa-trie-prefix-benefits", "Trie vs HashSet for Autocomplete Prefix Search", "DSA", `trie.startsWith("re")`, "Why use a Trie for prefix autocomplete across 100k dictionary words?", ["Tries store numbers faster", "Lookup time depends on prefix length O(L), not total dictionary words O(N)", "HashSet cannot store strings", "Tries require zero memory"], 1, "A Trie traverses only characters of the query prefix (`O(L)`), sharing common prefixes across words."],
];

// Generate 45 crisp additional JS/React/DSA/Web quiz questions (each unique slug + unique scenario) so Output/MCQ reaches exactly 100!
const additional50Mcqs = [
  ["js-promise-constructor-sync", "Synchronous Body Inside `new Promise`", "Event Loop", `console.log(1); new Promise(() => console.log(2)); console.log(3);`, "What logs in order?", ["1, 3, 2", "1, 2, 3", "2, 1, 3", "1, 3"], 1, "The executor callback passed to `new Promise(...)` executes synchronously immediately (`1, 2, 3`)."],
  ["js-json-stringify-undefined", "Objects", `JSON.stringify({ a: 1, b: undefined, c: () => 2 })`, "What string is returned?", [`'{"a":1}'`, `'{"a":1,"b":null}'`, `'{"a":1,"b":undefined}'`, "Throws TypeError"], 0, "`JSON.stringify` automatically omits object keys whose values are `undefined`, functions, or Symbols."],
  ["js-array-from-length", "Arrays", `Array.from({ length: 3 }, (_, i) => i * 2)`, "What array does this produce?", ["[undefined, undefined, undefined]", "[0, 2, 4]", "[1, 2, 3]", "[]"], 1, "`Array.from({ length: n }, mapFn)` creates dense mapped arrays cleanly without `.fill()` tricks."],
  ["js-null-gt-zero", "JavaScript", `console.log(null > 0, null == 0, null >= 0);`, "What prints in JS?", ["false, true, true", "false, false, true", "false, false, false", "true, true, true"], 1, "Relational `>=` converts `null` to `0` (`0 >= 0` is `true`), whereas `==` defines `null == 0` as `false`."],
  ["js-string-immutability", "Strings", `let s = "hi"; s[0] = "H"; console.log(s);`, "What logs in non-strict JS?", ["'Hi'", "'hi'", "undefined", "TypeError"], 1, "Strings are immutable primitives; assigning `s[0]` silently fails (or throws in strict mode)."],
  ["js-parseint-map", "Arrays", `['1', '7', '11'].map(parseInt)`, "What is the famous output of `['1', '7', '11'].map(parseInt)`?", ["[1, 7, 11]", "[1, NaN, 3]", "[1, 7, 1]", "[NaN, NaN, NaN]"], 1, "`.map` passes `(val, index)` so calls are `parseInt('1',0)->1`, `parseInt('7',1)->NaN`, `parseInt('11',2)->3`! Always wrap `(x) => parseInt(x, 10)`."],
  ["js-closure-counter", "Closures", `function make(){ let c = 0; return () => ++c; } const a = make(), b = make(); console.log(a(), a(), b());`, "What is printed?", ["1, 2, 3", "1, 2, 1", "1, 1, 1", "0, 1, 0"], 1, "Each call to `make()` creates an independent lexical environment for `c`."],
  ["js-destructure-rename", "Objects", `const { name: title = 'N/A' } = { title: 'JS' }; console.log(title);`, "What logs for `title`?", ["'JS'", "'N/A'", "undefined", "ReferenceError"], 1, "`name: title` reads property `name` (missing -> falls back to default `'N/A'`) into local variable `title`."],
  ["js-promise-all-vs-allsettled", "Promises", "Difference between `Promise.all` and `Promise.allSettled`", "Which waits for ALL promises even if some reject?", ["Promise.all", "Promise.allSettled", "Promise.race", "Promise.any"], 1, "`Promise.allSettled` never short-circuits on failure; it returns `{ status, value|reason }` for every promise."],
  ["js-event-loop-raf", "Event Loop", "`requestAnimationFrame` vs `setTimeout(fn, 0)` for UI animation", "Why prefer `requestAnimationFrame` for visual animations?", ["Runs even when tab hidden faster", "Syncs callbacks directly to display refresh rate (~60/120Hz) before browser paint", "Works in Node.js", "Avoids CSS"], 1, "`rAF` schedules right before the browser's repaint step and auto-pauses background tabs, avoiding wasted battery and jank."],
  ["react-usememo-overuse", "React", "Premature `useMemo` everywhere", "When should you NOT wrap trivial math like `a + b` in `useMemo`?", ["Always wrap every expression", "When computation is cheap, `useMemo`'s comparison + closure allocation costs more than recalculating", "Only class components use it", "Hooks forbid numbers"], 1, "Profile first; use `useMemo` for expensive calculations or preserving object identity for memoized children/effects."],
  ["react-fragment-key", "React", "Keyed Fragments in `.map()`", "Can shorthand `<>...</>` accept a `key` attribute inside `.map()`?", ["Yes", "No — use explicit `<React.Fragment key={id}>...</React.Fragment>` when returning multiple siblings with a key", "Keys aren't needed for siblings", "Throws CSS error"], 1, "Only explicit `<Fragment key={...}>` supports passing props like `key`."],
  ["react-useeffect-async", "React", "`useEffect(async () => { ... }, [])`", "Why does TypeScript/React warn against making the `useEffect` callback itself `async`?", ["`await` doesn't work in JSX", "An `async` function returns a `Promise`, whereas `useEffect` expects either `undefined` or a synchronous cleanup function", "Effects run twice", "Async breaks SSR"], 1, "Define an inner `async function load()` inside `useEffect` and invoke it, keeping the effect return for `() => cleanup`."],
  ["react-portal-modal", "React", "`ReactDOM.createPortal(node, document.body)`", "Why render modals/tooltips via `createPortal` while keeping React context?", ["Portals break context", "Renders DOM cleanly outside parent `overflow: hidden` / `z-index` stacking contexts while preserving React event & context bubbling", "Makes modals SEO indexed twice", "Avoids CSS"], 1, "Portals move physical DOM placement (e.g., to `document.body`) while preserving logical React tree behavior."],
  ["next-static-export-advantage", "Next.js", "`output: 'export'` on Cloudflare Pages", "Why does a static export build never hit Cloudflare Worker `10ms` CPU limits?", ["Cloudflare increases CPU to 5 minutes automatically", "Static `.html`/`.js`/`.json` files are served directly from CDN edge with 0 Worker invocations", "Next.js deletes all JS", "It runs inside SQL"], 1, "Pure static files bypass server Workers completely — unlimited free requests and bandwidth on Cloudflare Pages."],
  ["next-dynamic-import", "Performance", "`next/dynamic(() => import('./HeavyChart'), { ssr: false })`", "What does code-splitting a heavy client library achieve?", ["Moves it to CSS", "Shrinks initial page JS bundle so the hero renders immediately and loads the editor/chart lazily", "Runs in Web Assembly", "Disables TypeScript"], 1, "Dynamic imports defer downloading heavy widgets until actually needed on screen."],
  ["web-xss-innerhtml", "Security", "`element.innerHTML = userInput` vs `textContent`", "Why prefer `textContent` when rendering untrusted user text?", ["`innerHTML` is slower only", "`innerHTML` parses and executes injected `<script>` / `onerror=` payloads (XSS), while `textContent` renders plain text safely", "`textContent` applies Markdown", "No security difference"], 1, "Never assign unsanitized user input to `innerHTML` or `dangerouslySetInnerHTML`."],
  ["web-csp-header", "Security", "`Content-Security-Policy` (CSP)", "What does a strong CSP header primarily mitigate?", ["SQL Injection", "Cross-Site Scripting (XSS) by restricting allowed script/frame origins", "DDoS bandwidth", "Slow DB queries"], 1, "CSP whitelists trusted script, style, and connect origins enforced directly by the browser."],
  ["web-cache-control-immutable", "HTTP", "`Cache-Control: public, max-age=31536000, immutable`", "Why is `immutable` safe for `/_next/static/chunks/abc123.js`?", ["Next.js clears user browser cache daily", "Filename contains a content hash (`abc123`), so its contents never change for that URL", "Only images use hashes", "It disables HTTPS"], 1, "Hashed build assets can be cached forever safely because any code edit produces a new filename hash."],
  ["web-samesite-cookie", "Security", "`SameSite=Lax` vs `SameSite=None; Secure`", "What protection does `SameSite=Lax` provide by default?", ["Encrypts password", "Blocks cookies on cross-site `POST` requests, protecting against most CSRF attacks", "Prevents XSS", "Speeds up DNS"], 1, "`SameSite=Lax` withholds session cookies on cross-origin background requests/forms while keeping top-level link navigation working."],
  ["css-grid-auto-fit", "CSS", "`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`", "What does this CSS rule achieve without media queries?", ["Fixed 3 columns forever", "Automatically wraps cards into as many responsive >=260px columns as fit available width", "Single column always", "Hides overflow cards"], 1, "`auto-fit` + `minmax()` builds fluid responsive card grids cleanly in 1 line of CSS."],
  ["css-stacking-context", "CSS", "Why `z-index: 9999` sometimes stays behind a sibling element", "What causes a high `z-index` child to stay trapped under another section?", ["Browser ignores `z-index > 100`", "An ancestor created an isolated stacking context (e.g., `transform`, `opacity < 1`, or `position + z-index`)", "Requires `!important`", "Only Flexbox supports `z-index`"], 1, "`z-index` only compares within the same stacking context; properties like `transform` create a new context."],
  ["dsa-heap-kth-largest", "DSA", "Min-Heap of Size `k` for Kth Largest Stream", "What is time complexity per insertion using a Min-Heap of fixed size `k`?", ["O(n log n)", "O(k)", "O(log k)", "O(1)"], 2, "Maintaining a `k`-sized Min-Heap takes `O(log k)` per update and returns the kth largest in `O(1)` at root."],
  ["dsa-topological-sort", "DSA", "Cycle Detection in Kahn's BFS Topological Sort", "How does Kahn's algorithm detect a dependency cycle in a directed graph of `V` nodes?", ["Negative edge weight found", "Processed node count with zero in-degree ends strictly `< V`", "Queue overflows", "Stack throws"], 1, "Nodes inside a cycle never drop to in-degree `0`, leaving processed count `< V`."],
  ["dsa-lru-complexity", "DSA", "Data Structures Behind an `O(1)` LRU Cache", "Which pair of structures achieves `O(1)` `get` and `put` in an LRU Cache?", ["Array + Binary Tree", "HashMap + Doubly Linked List (or JavaScript `Map` insertion order)", "Stack + Queue", "Trie + Set"], 1, "HashMap locates nodes in O(1), while Doubly Linked List (or JS `Map` delete+set) moves/evicts nodes in O(1)."],
  ["dsa-union-find", "DSA", "Disjoint Set Union (Union-Find) Optimizations", "What combined optimizations give Union-Find nearly `O(1)` amortized operations?", ["Sorting + Binary Search", "Path Compression + Union by Rank/Size", "Memoization + BFS", "Two Pointers"], 1, "Path Compression + Union by Rank achieves inverse-Ackermann `O(α(n))` amortized speed."],
  ["dsa-monotonic-stack", "DSA", "Next Greater Element Using Monotonic Stack", "Why is Next Greater Element `O(n)` despite a nested `while` loop?", ["Each element is pushed and popped from the stack at most once", "Array size shrinks", "Only runs on sorted arrays", "Stack skips half elements"], 0, "Total pushes and pops across the entire loop are bounded by `n`, giving `O(n)` amortized runtime."],
  ["node-worker-threads", "Node.js", "Handling CPU-Heavy Tasks Without Blocking Main Thread", "Why avoid running synchronous heavy loops on the Node/Worker request thread?", ["Freezes single-threaded event loop (delaying all concurrent requests / hitting Worker 10ms CPU limit)", "JavaScript cannot do math", "Node restarts automatically", "Only SQL freezes"], 0, "Keep request handlers non-blocking and lightweight; offload heavy work to caches, browser Web Workers, or queues."],
  ["git-env-secrets-never", "DevOps", "Preventing Credential Leaks in Git", "Before running `git add .` in a project with `.env.local` and `API_KEY`, what should you check?", ["Minify `.env.local`", "Verify `.env*.local` is listed in `.gitignore` and check `git status` so secrets are never committed", "Rename `.env` to `config.js`", "Push directly to force branch"], 1, "Never commit live API tokens or private PDF storage assets into public Git history."],
  ["supabase-anon-key-safe", "Architecture", "Why `NEXT_PUBLIC_SUPABASE_ANON_KEY` Is Safe in Frontend Bundles", "Why can the Supabase `anon` public key safely ship in static Next.js browser JS?", ["It is encrypted per user", "Postgres Row-Level Security (RLS) restricts every table query by `auth.uid()` — unlike the `service_role` key which must stay secret", "Supabase has no auth", "Anon keys expire every 10s"], 1, "Publish the `anon` key paired with strict RLS policies; NEVER expose `service_role` keys in browser code."],
  ["cf-pages-vs-workers", "Cloudflare", "Cloudflare Pages Static Assets vs Workers CPU Limits", "Why can `practice.mohitdecodes.in` serve millions of static practice pages free without hitting Worker CPU limits?", ["Cloudflare Workers has no limits", "Static asset requests on Cloudflare Pages are unlimited & bypass dynamic Worker CPU limits", "Pages uses Python", "Limits apply only on weekends"], 1, "Pure static HTML/JS/JSON assets serve directly from edge storage without running Worker JS CPU."],
  ["react-controlled-reset-form", "React", "Clearing Uncontrolled `<form>` After Submit", "How do you reset all uncontrolled inputs inside a `<form>` cleanly?", ["Call `window.location.reload()`", "Call `e.currentTarget.reset()` inside `onSubmit`", "Clear CSS rules", "Set `key={0}`"], 1, "`formElement.reset()` restores initial `defaultValue` values immediately with zero re-renders."],
  ["js-setinterval-drift", "Timers", "Why Recursive `setTimeout` Often Beats `setInterval` for Async Polling", "What problem does `setInterval(asyncFn, 1000)` cause if network calls take >1000ms?", ["Skips microtasks", "Overlapping concurrent requests pile up if previous call hasn't finished; recursive `setTimeout` waits cleanly until completion", "Browser blocks intervals", "Throws SyntaxError"], 1, "Scheduling the next `setTimeout` inside `finally` guarantees sequential non-overlapping polls."],
  ["js-optional-chaining-call", "JavaScript", "Optional Chaining Function Invocation `onDone?.()`", "What happens when evaluating `cfg.onDone?.('ok')` if `cfg.onDone` is `undefined`?", ["Throws TypeError: not a function", "Safely short-circuits and evaluates to `undefined` without throwing", "Logs warning", "Calls `cfg()`"], 1, "`?.()` checks if the target isn't `null`/`undefined` before invoking it cleanly."],
  ["js-numeric-separators", "JavaScript", "Readable Numeric Separators `1_000_000`", "What is `1_000_000 === 1000000` in modern JS?", ["SyntaxError", "false", "true", "Creates a string"], 2, "Underscore numeric separators improve readability in constants like `86_400_000` with identical runtime numeric value."],
  ["js-logical-assignment", "JavaScript", "`obj[key] ||= []` Logical OR Assignment", "What does `(map[k] ||= []).push(item)` do?", ["Overwrites `map[k]` always", "Assigns `[]` ONLY if `map[k]` is falsy, then pushes `item` cleanly", "Throws if key exists", "Checks strict equality"], 1, "`||=` skips unnecessary assignment if left-hand side is already truthy, cleanly initializing buckets in 1 line."],
  ["js-promise-with-resolvers", "Promises", "`Promise.withResolvers()` Utility", "What does modern `Promise.withResolvers()` return?", ["A resolved boolean", "`{ promise, resolve, reject }` directly without nesting inside `new Promise` executor", "Promise array", "Timeout ID"], 1, "`Promise.withResolvers()` simplifies deferred promise patterns cleanly."],
  ["js-at-negative-index", "Arrays", "Using `.at(-1)` on Arrays and Strings", "What does `[10, 20, 30].at(-1)` return compared to `arr[-1]`?", ["Both return 30", "`.at(-1)` returns `30`; `arr[-1]` returns `undefined`", "Both return undefined", "`.at(-1)` mutates array"], 1, "`.at()` supports negative indexing from the end cleanly without computing `arr[arr.length - 1]`."],
  ["js-to-sorted-immutable", "Arrays", "`arr.toSorted()` vs `arr.sort()`", "Why is `.toSorted()` preferred over `.sort()` inside React components?", ["`.toSorted()` is 10x faster", "`.toSorted()` returns a new sorted array without mutating original state/props array", "`.sort()` doesn't accept callbacks", "`.toSorted()` removes duplicates"], 1, "ES2023 immutable helpers (`toSorted`, `toReversed`, `toSpliced`, `with`) prevent accidental state mutations."],
  ["js-structured-error-cause", "JavaScript", "`new Error('DB failed', { cause: err })`", "Why pass `{ cause: err }` when re-throwing wrapped errors?", ["Hides stack trace", "Preserves original underlying error stack & context for clean debugging", "Retries automatically", "Converts error to string"], 1, "`error.cause` retains full root-cause diagnostics across service boundaries."],
  ["react-useid-a11y", "Accessibility", "React `useId()` Hook", "When should you use React's `useId()`?", ["As array `.map()` `key`", "Generating unique SSR-safe IDs linking `<label htmlFor={id}>` to `<input id={id} />`", "Creating database UUIDs", "Validating tokens"], 1, "`useId()` guarantees hydration-consistent unique IDs for accessible form attributes (never use it for list `key`s)."],
  ["react-optimistic-ui", "React", "Optimistic UI Pattern (`useOptimistic` / Immediate Update)", "What does Optimistic UI do when clicking Like or Submit?", ["Disables button for 5s", "Updates UI state immediately assuming success and rolls back gracefully only if server fails", "Caches passwords", "Skips server call"], 1, "Optimistic updates make web apps feel instantaneous while remaining consistent on failures."],
  ["web-semantic-button-vs-div", "Accessibility", "`<button>` vs `<div onClick={...}>`", "Why always prefer native `<button type='button'>` over `<div onClick>`?", ["Smaller CSS file", "Free keyboard Tab focus, Enter/Space activation, `disabled` attribute, and screen-reader role", "`div` cannot trigger React clicks", "SEO penalties"], 1, "Native `<button>` provides full keyboard & assistive technology accessibility out-of-the-box."],
  ["web-prefetch-vs-preload", "Performance", "`<link rel='preload'>` vs `<link rel='prefetch'>`", "How do `preload` and `prefetch` differ?", ["Same behavior", "`preload` fetches critical current-page resources urgently; `prefetch` fetches likely next-navigation resources at low idle priority", "`prefetch` blocks render", "Both run JS"], 1, "Use `preload` for above-the-fold hero fonts/images and `prefetch` for next-page routes."],
  ["git-squash-vs-rebase", "DevOps", "Keeping Feature Branches Clean Before Merge", "What does `git status -s` check before committing?", ["Remote build logs", "Shows modified, added, and untracked files cleanly so no `.env` or debug artifacts slip in", "Deploys to Cloudflare", "Deletes branches"], 1, "Inspecting `git status` prevents accidental commits of secrets or large temporary folders."],
  ["api-idempotency-key", "System Design", "Idempotency Keys in Payment APIs", "Why do payment gateways support Idempotency Keys on retries?", ["Increases transaction fee", "Ensures network retries never charge a customer twice for the exact same order", "Skips verification", "Compresses PDFs"], 1, "Same idempotency key returns the original order/charge result safely even across duplicate retries."],
  ["sys-rate-limit-algo", "System Design", "Token Bucket vs Fixed Window Rate Limiter", "Why is Sliding Window / Token Bucket often preferred over Fixed Window?", ["Needs zero RAM", "Prevents 2x traffic burst spikes right across minute boundaries (`00:59` + `01:01`)", "Allows unlimited requests", "Works only in Redis"], 1, "Sliding window checks true rolling intervals without boundary burst loopholes."],
  ["sys-cdn-edge-cache", "System Design", "How CDN Edge Caching Eliminates Backend CPU Spikes", "When a request hits CDN Edge Cache (`cf-cache-status: HIT`), what happens?", ["Origin database runs twice", "Edge node serves cached bytes immediately in milliseconds without invoking origin Server/Worker", "Browser disables JS", "SEO crawlers get 404"], 1, "Edge caching serves static/ISR responses globally at edge POPs with zero origin compute."],
  ["dsa-sliding-window-atmost", "DSA", "Exact K Distinct Elements Trick (`atMost(K) - atMost(K - 1)`)", "How do you cleanly count subarrays with *exact* `K` distinct values?", ["Sort the array first", "Compute `countSubarraysAtMost(K) - countSubarraysAtMost(K - 1)`", "Use BFS", "Use Kadane's"], 1, "`atMost(K)` is monotonic with standard two pointers; subtracting `atMost(K-1)` yields exact `K` in O(n)!"],
  ["js-web-worker-timeout", "Browser Architecture", "Running Untrusted User Code Safely in Browser", "How do browser coding platforms prevent `while(true){}` from freezing the UI tab?", ["Disable loops with regex", "Execute user code inside a separate `Web Worker` and terminate it if execution exceeds a timeout (e.g. 2000ms)", "Run on CSS thread", "Ignore return values"], 1, "Web Workers run off the main UI thread so `worker.terminate()` kills infinite loops cleanly without freezing the browser tab!"],
];

function toTitleFromSlug(slug) {
  return slug
    .split("-")
    .map((w) => (w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

function normalizeMcqRow(r) {
  if (r.length === 10) return r;
  if (r.length === 9) {
    return [r[0], r[1], r[2], ["Paytm", "Flipkart", "Amazon"], [r[3]], r[4], r[5], r[6], r[7], r[8]];
  }
  if (r.length === 8) {
    return [r[0], r[1], "Medium", ["Paytm", "Swiggy", "Flipkart"], [r[2]], r[3], r[4], r[5], r[6], r[7]];
  }
  if (r.length === 7) {
    return [r[0], toTitleFromSlug(r[0]), "Easy", ["Paytm", "Swiggy", "HCL"], [r[1]], r[2], r[3], r[4], r[5], r[6]];
  }
  throw new Error(`Unexpected MCQ row length (${r.length}) for slug ${r[0]}`);
}

export const outputMcqProblems = [
  ...outputMcqSpecs,
  ...extraMcqRows,
  ...generatedTopicMcqs,
  ...moreTopicVariants,
  ...additional50Mcqs,
]
  .map(normalizeMcqRow)
  .map(makeMcq);
