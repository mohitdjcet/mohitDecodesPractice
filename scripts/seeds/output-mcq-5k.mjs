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
    hints: ["Evaluate JS expression order and runtime semantics step by step."],
  };
}

function build4Options(ans, extras = []) {
  const pool = new Set([ans]);
  for (const x of [...extras, ans + 1, ans - 1, ans + 2, ans + 3, ans + 5, ans + 7]) {
    if (pool.size >= 4) break;
    pool.add(x);
  }
  const opts = Array.from(pool).map(String).sort();
  return { opts, ansIdx: opts.indexOf(String(ans)) };
}

// Generate +600 unique, mathematically/runtime verified JS Output & CS Concept MCQs
function buildMcq5kExpansion() {
  const list = [];

  // 1. Evaluated Multi-Step Array, Bitwise, Modulus, Math & String Pipeline Output Quizzes (120 bases x 5 patterns = 600 clean MCQs)
  for (let i = 1; i <= 120; i++) {
    const a = (i * 3) + 4;
    const b = (i % 13) + 2;

    // Pattern 1: Array `.filter` + `.length`
    const arr1 = [a, a + 1, a + 2, a + 3, a + 4];
    const evenCnt = arr1.filter((x) => x % 2 === 0).length;
    const p1 = build4Options(evenCnt, [0, 1, 4, 5]);
    list.push(
      makeMcq([
        `mcq5k-arr-evens-${i}`,
        `Filter Count Expression #${i}`,
        "Easy",
        ["TCS", "Paytm"],
        ["Arrays", "JavaScript"],
        `const nums = ${JSON.stringify(arr1)};\nconsole.log(nums.filter(x => x % 2 === 0).length);`,
        `How many elements pass \`x % 2 === 0\` for \`${JSON.stringify(arr1)}\`?`,
        p1.opts,
        p1.ansIdx,
        `Out of \`${JSON.stringify(arr1)}\`, exact \`${evenCnt}\` elements are divisible by 2.`,
      ])
    );

    // Pattern 2: Modulo + Arithmetic Precedence
    const precVal = a + (b * 2) - (i % 3);
    const p2 = build4Options(precVal, [(a + b) * 2, precVal + 4, precVal - 3]);
    list.push(
      makeMcq([
        `mcq5k-prec-${i}`,
        `Operator Precedence Output #${i}`,
        "Easy",
        ["Infosys", "HCL"],
        ["Expressions", "JavaScript"],
        `console.log(${a} + ${b} * 2 - ${i % 3});`,
        `What does \`${a} + ${b} * 2 - ${i % 3}\` evaluate to?`,
        p2.opts,
        p2.ansIdx,
        `Multiplication \`${b} * 2 = ${b * 2}\` executes before addition/subtraction -> \`${precVal}\`.`,
      ])
    );

    // Pattern 3: Bitwise XOR Self-Cancellation
    const xorVal = a ^ b ^ a;
    const p3 = build4Options(xorVal, [a, a ^ b, 0, xorVal + 2]);
    list.push(
      makeMcq([
        `mcq5k-xor-${i}`,
        `XOR Cancellation Trace #${i}`,
        "Easy",
        ["Amazon", "Paytm"],
        ["Bit Manipulation", "JavaScript"],
        `console.log(${a} ^ ${b} ^ ${a});`,
        `What is logged by \`${a} ^ ${b} ^ ${a}\`?`,
        p3.opts,
        p3.ansIdx,
        `Since \`x ^ x === 0\` and \`0 ^ y === y\`, \`${a}\` cancels leaving \`${b}\`.`,
      ])
    );

    // Pattern 4: String `.repeat()` + `.length`
    const repCount = (i % 5) + 2;
    const strLen = b * repCount;
    const p4 = build4Options(strLen, [b + repCount, strLen + 1, strLen - 1]);
    list.push(
      makeMcq([
        `mcq5k-str-rep-${i}`,
        `String Repeat Length Check #${i}`,
        "Easy",
        ["Flipkart", "Wipro"],
        ["Strings", "JavaScript"],
        `const unit = "${"k".repeat(b)}";\nconsole.log(unit.repeat(${repCount}).length);`,
        `What length prints for \`"${"k".repeat(b)}".repeat(${repCount}).length\`?`,
        p4.opts,
        p4.ansIdx,
        `Length \`${b}\` repeated \`${repCount}\` times yields \`${strLen}\`.`,
      ])
    );

    // Pattern 5: Nullish Coalescing `??` vs Logical OR `||` with `0` or `null`
    const lhs = i % 2 === 0 ? "null" : "0";
    const ans5 = i % 2 === 0 ? a : 0;
    const p5 = build4Options(ans5, [a, 0, -1, a + 1]);
    list.push(
      makeMcq([
        `mcq5k-nullish-${i}`,
        `Nullish Coalescing Result #${i}`,
        "Easy",
        ["Swiggy", "Paytm"],
        ["JavaScript", "Operators"],
        `const x = ${lhs};\nconsole.log(x ?? ${a});`,
        `What does \`${lhs} ?? ${a}\` return?`,
        p5.opts,
        p5.ansIdx,
        i % 2 === 0
          ? `\`??\` falls back on \`null\`, returning \`${a}\`.`
          : `\`0\` is NOT nullish (\`null\`/\`undefined\`), so \`0 ?? ${a}\` returns \`0\`.`,
      ])
    );
  }

  return list;
}

export const extra5kOutputMcqProblems = buildMcq5kExpansion();
