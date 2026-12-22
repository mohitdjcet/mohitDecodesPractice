function makeMcq10k([slug, title, difficulty, companies, tags, snippet, question, options, correctIndex, explanation]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Hard" ? 8 : 5,
    companies,
    tags: ["Output & MCQ", ...tags],
    summary: question,
    prompt: question,
    codeSnippet: snippet,
    options,
    correctIndex,
    explanation,
    hints: ["Trace async microtasks, closure lexical scopes, or runtime precedence carefully."],
  };
}

function buildOpts(ans, extras = []) {
  const pool = new Set([String(ans)]);
  for (const x of [...extras, Number(ans) + 1, Number(ans) - 1, Number(ans) + 3, Number(ans) * 2]) {
    if (pool.size >= 4) break;
    if (!Number.isNaN(x)) pool.add(String(x));
  }
  let bump = 10;
  while (pool.size < 4) pool.add(String(bump++));
  const opts = Array.from(pool).sort();
  return { opts, idx: opts.indexOf(String(ans)) };
}

function buildMcq10k() {
  const list = [];

  // 130 Parameter Sets x 5 Deep Concept/Output Patterns = 650 MCQs (390 Hard + 260 Medium)
  for (let i = 1; i <= 130; i++) {
    const a = (i % 9) + 2;
    const b = (i % 7) + 3;

    // 1. Hard: Closure + Pre/Post Increment State
    const cVal = a + 1 + (a + 2);
    const o1 = buildOpts(cVal, [a * 2, a * 2 + 1, a + b]);
    list.push(
      makeMcq10k([
        `mcq10k-closure-inc-${i}`,
        `Closure Counter Pre-Increment Output #${i}`,
        "Hard",
        ["Google", "Paytm"],
        ["Closures", "JavaScript"],
        `function make() {\n  let x = ${a};\n  return () => ++x;\n}\nconst fn = make();\nconsole.log(fn() + fn());`,
        `What exact integer does \`console.log(fn() + fn())\` print?`,
        o1.opts,
        o1.idx,
        `First \`++x\` returns \`${a + 1}\`, second mutates shared closure \`x\` to \`${a + 2}\`; sum = \`${cVal}\`.`,
      ])
    );

    // 2. Hard: Bitwise XOR Swap + Masking Precedence
    const xorVal = ((a << 2) ^ b) & 15;
    const o2 = buildOpts(xorVal, [((a << 2) ^ b), (a ^ b) & 15, xorVal + 2]);
    list.push(
      makeMcq10k([
        `mcq10k-bitwise-mask-${i}`,
        `Bit Shift + XOR + Mask Output #${i}`,
        "Hard",
        ["Nvidia", "Amazon"],
        ["Bitwise", "JavaScript"],
        `console.log(((${a} << 2) ^ ${b}) & 15);`,
        `What does \`((${a} << 2) ^ ${b}) & 15\` evaluate to?`,
        o2.opts,
        o2.idx,
        `\`${a} << 2 = ${a << 2}\`, XOR \`${b}\` = \`${(a << 2) ^ b}\`, masked with \`15\` (` + "`0b1111`" + `) gives \`${xorVal}\`.`,
      ])
    );

    // 3. Hard: Microtask Queue Order vs Macrotask
    const orderStr = `${a},${b},${a + b}`;
    const o3 = {
      opts: [`${a},${b},${a + b}`, `${a},${a + b},${b}`, `${b},${a},${a + b}`, `${a + b},${a},${b}`],
      idx: 0,
    };
    list.push(
      makeMcq10k([
        `mcq10k-microtask-order-${i}`,
        `Event Loop Promise vs setTimeout Sequence #${i}`,
        "Hard",
        ["Meta", "Razorpay"],
        ["Event Loop", "Async"],
        `const out = [];\nout.push(${a});\nsetTimeout(() => out.push(${a + b}), 0);\nPromise.resolve().then(() => out.push(${b}));\n// Final value of out.join(",") after timers flush`,
        `What is the final output string of \`out.join(",")\`?`,
        o3.opts,
        o3.idx,
        `Synchronous \`${a}\` runs first, then Promise microtask \`${b}\` drains completely before \`setTimeout\` macrotask \`${a + b}\`.`,
      ])
    );

    // 4. Medium: Array Reduce Mutation Trap
    const redVal = [a, b, 2].reduce((acc, v, idx) => acc + v * (idx + 1), 0);
    const o4 = buildOpts(redVal, [a + b + 2, a * 2 + b, redVal + 4]);
    list.push(
      makeMcq10k([
        `mcq10k-reduce-weighted-${i}`,
        `Weighted Index Reduce Output #${i}`,
        "Medium",
        ["Flipkart", "CRED"],
        ["Arrays", "Reduce"],
        `console.log([${a}, ${b}, 2].reduce((acc, v, idx) => acc + v * (idx + 1), 0));`,
        `What number is logged by this weighted \`Array.prototype.reduce\` call?`,
        o4.opts,
        o4.idx,
        `\`${a}*1 + ${b}*2 + 2*3 = ${redVal}\`.`,
      ])
    );

    // 5. Medium: Object Destructuring Default Fallback
    const dVal = a + b * 2;
    const o5 = buildOpts(dVal, [a + 1, b * 2, dVal + 5]);
    list.push(
      makeMcq10k([
        `mcq10k-destructure-default-${i}`,
        `Destructuring Null vs Undefined Default #${i}`,
        "Medium",
        ["Microsoft", "Swiggy"],
        ["ES6", "Objects"],
        `const { x = ${a}, y = ${b} } = { x: undefined, y: null };\nconsole.log(x + (y ?? ${b}) * 2);`,
        `What does \`console.log\` print (remember default params only trigger on \`undefined\`)?`,
        o5.opts,
        o5.idx,
        `\`x\` is \`undefined\` so default \`${a}\` triggers; \`y\` is \`null\` so \`y ?? ${b}\` evaluates to \`${b}\`; total = \`${dVal}\`.`,
      ])
    );
  }

  return list;
}

export const extra10kOutputMcqProblems = buildMcq10k();
