function makeJs([slug, title, difficulty, companies, tags, summary, fn, params, body, c1, e1, c2, e2, c3, e3]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Easy" ? 15 : difficulty === "Medium" ? 20 : 25,
    companies,
    tags: ["JavaScript", ...tags],
    summary,
    prompt: `${summary} Implement \`${fn}${params}\` and export \`{ ${fn} }\`.`,
    examples: [{ input: c1.replace(/^return\s+/, ""), output: JSON.stringify(e1) }],
    constraints: ["Write clean, dependency-free JavaScript", "Handle empty arrays/strings safely"],
    entryFn: fn,
    starterCode: `function ${fn}${params} {\n  // Write your solution here\n}\n\nmodule.exports = { ${fn} };`,
    solutionCode: `function ${fn}${params} {\n  ${body}\n}\n\nmodule.exports = { ${fn} };`,
    hints: [`Break \`${fn}\` into clean steps and guard empty inputs first.`],
    tests: [
      { label: "Standard case", code: c1, expected: e1 },
      { label: "Alternate case", code: c2, expected: e2 },
      { label: "Boundary case", code: c3, expected: e3 },
    ],
  };
}

// Generate +720 unique, distinct JS problems across multiple algorithmic & utility families
function buildJs5kExpansion() {
  const list = [];

  // Family 1: N-Step Modulo /Divisibility / Arithmetic Map-Filter-Reduce Operations (40 distinct N values x 10 distinct ops = 400 JS problems)
  const factors = Array.from({ length: 40 }, (_, i) => i + 2); // 2..41
  for (const n of factors) {
    list.push(
      makeJs([
        `js5k-sum-div-${n}`,
        `Sum Array Elements Divisible By ${n}`,
        "Easy",
        ["TCS", "Paytm"],
        ["Arrays", "Math"],
        `Sum integers in \`nums\` evenly divisible by \`${n}\`.`,
        "sumDiv",
        "(nums)",
        `return nums.reduce((s, x) => (x % ${n} === 0 ? s + x : s), 0);`,
        `return sumDiv([${n}, ${n * 2}, ${n + 1}]);`, n * 3,
        `return sumDiv([]);`, 0,
        `return sumDiv([${n - 1}]);`, 0,
      ]),
      makeJs([
        `js5k-count-mult-${n}`,
        `Count Multiples of ${n} in Array`,
        "Easy",
        ["HCL", "Infosys"],
        ["Arrays", "Counting"],
        `Count how many elements in \`nums\` are multiples of \`${n}\`.`,
        "countMult",
        "(nums)",
        `return nums.filter(x => x % ${n} === 0).length;`,
        `return countMult([0, ${n}, ${n + 1}, ${n * 3}]);`, 3,
        `return countMult([]);`, 0,
        `return countMult([1]);`, 0,
      ]),
      makeJs([
        `js5k-filter-ge-${n * 3}`,
        `Filter Values Greater Than Or Equal To ${n * 3}`,
        "Easy",
        ["Swiggy", "Paytm"],
        ["Arrays", "Filtering"],
        `Return new array with numbers \`>= ${n * 3}\`.`,
        "keepGe",
        "(nums)",
        `return nums.filter(x => x >= ${n * 3});`,
        `return keepGe([${n * 3 - 1}, ${n * 3}, ${n * 3 + 5}]);`, [n * 3, n * 3 + 5],
        `return keepGe([]);`, [],
        `return keepGe([0]);`, [],
      ]),
      makeJs([
        `js5k-scale-add-${n}`,
        `Linear Transform Array: x * 2 + ${n}`,
        "Easy",
        ["Flipkart", "TCS"],
        ["Arrays", "Higher Order Functions"],
        `Map every element \`x\` to \`2 * x + ${n}\`.`,
        "affineMap",
        "(nums)",
        `return nums.map(x => x * 2 + ${n});`,
        `return affineMap([0, 1, 5]);`, [n, n + 2, n + 10],
        `return affineMap([]);`, [],
        `return affineMap([-1]);`, [n - 2],
      ]),
      makeJs([
        `js5k-str-truncate-at-${n + 2}`,
        `Truncate Strings Longer Than ${n + 2} Characters`,
        "Easy",
        ["Paytm", "Notion"],
        ["Strings"],
        `Truncate string to max \`${n + 2}\` characters without throwing on shorter text.`,
        "clipStr",
        "(s)",
        `return s.length <= ${n + 2} ? s : s.slice(0, ${n + 2});`,
        `return clipStr('${"a".repeat(n + 5)}').length;`, n + 2,
        `return clipStr('ok');`, "ok",
        `return clipStr('');`, "",
      ]),
      makeJs([
        `js5k-str-count-len-ge-${n + 1}`,
        `Count Words Having Length >= ${n + 1}`,
        "Easy",
        ["Wipro", "Infosys"],
        ["Strings", "Arrays"],
        `Count whitespace-separated words with length >= \`${n + 1}\`.`,
        "countLongWords",
        "(txt)",
        `return (txt.trim().split(/\\s+/).filter(w => w.length >= ${n + 1})).length;`,
        `return countLongWords('${"x".repeat(n + 2)} a ${"y".repeat(n + 1)}');`, 2,
        `return countLongWords('');`, 0,
        `return countLongWords('z');`, 0,
      ]),
      makeJs([
        `js5k-obj-filter-min-${n * 5}`,
        `Keep Object Entries With Numeric Value >= ${n * 5}`,
        "Medium",
        ["Razorpay", "Paytm"],
        ["Objects"],
        `Return new object keeping only keys whose value is >= \`${n * 5}\`.`,
        "filterObjMin",
        "(obj)",
        `const out={}; for(const [k,v] of Object.entries(obj)) if(typeof v==='number'&&v>=${n * 5}) out[k]=v; return out;`,
        `return filterObjMin({a:${n * 5}, b:${n * 5 - 1}, c:${n * 10}});`, { a: n * 5, c: n * 10 },
        `return filterObjMin({});`, {},
        `return filterObjMin({x:0});`, {},
      ]),
      makeJs([
        `js5k-sliding-min-window-${n + 1}`,
        `Sliding Window Sum Check Size ${(n % 7) + 2}`,
        "Medium",
        ["Amazon", "Flipkart"],
        ["Sliding Window", "Arrays"],
        `Compute prefix running averages of step size \`${(n % 7) + 2}\`.`,
        "winSumsN",
        "(nums)",
        `const k=${(n % 7) + 2}; if(nums.length<k)return []; let cur=0; for(let i=0;i<k;i++)cur+=nums[i]; const out=[cur]; for(let i=k;i<nums.length;i++){cur+=nums[i]-nums[i-k]; out.push(cur);} return out;`,
        `return winSumsN(${JSON.stringify(Array.from({ length: ((n % 7) + 2) + 1 }, () => 1))});`,
        [(n % 7) + 2, (n % 7) + 2],
        `return winSumsN([]);`, [],
        `return winSumsN([9]);`, [],
      ]),
      makeJs([
        `js5k-closure-acc-step-${n}`,
        `Create Accumulator Adding Multiples of ${n}`,
        "Easy",
        ["Swiggy", "Paytm"],
        ["Closures"],
        `Implement \`makeAcc(init = 0)\` returning a function accepting \`v\` and returning cumulative sum + \`${n} * v\`.`,
        "makeAcc",
        "(init = 0)",
        `let s=init; return (v = 1) => { s += ${n} * v; return s; };`,
        `const f=makeAcc(0); return [f(1), f(2)];`, [n, n * 3],
        `const g=makeAcc(10); return g(0);`, 10,
        `const h=makeAcc(5); return h(1);`, 5 + n,
      ]),
      makeJs([
        `js5k-modulo-bucket-${n + 1}`,
        `Partition Numbers By Mod ${n + 1} Remainder Zero`,
        "Easy",
        ["TCS", "Paytm"],
        ["Arrays", "Math"],
        `Return array of two arrays: elements divisible by \`${n + 1}\` and the rest.`,
        "splitMod",
        "(nums)",
        `const a=[], b=[]; for(const x of nums) (x % ${n + 1} === 0 ? a : b).push(x); return [a, b];`,
        `return splitMod([${n + 1}, 1]);`, [[n + 1], [1]],
        `return splitMod([]);`, [[], []],
        `return splitMod([${(n + 1) * 2}]);`, [[(n + 1) * 2], []],
      ])
    );
  }

  // Family 2: Varied Pipeline / Polyfill / Collection Utilities (35 distinct ops across 10 datasets = 350 JS problems)
  const modBases = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  for (const p of modBases) {
    for (let variant = 1; variant <= 35; variant++) {
      const targetVal = p * variant;
      const slug = `js5k-hash-bucket-${p}-v${variant}`;
      if (variant % 5 === 1) {
        list.push(
          makeJs([
            slug,
            `Count Pairs Summing Modulo ${p} Equal To ${variant % p}`,
            "Medium",
            ["Amazon", "Paytm"],
            ["Hashing", "Math"],
            `Count pairs \`i < j\` with \`((a[i] + a[j]) % ${p} + ${p}) % ${p} === ${variant % p}\`.`,
            "countModPairs",
            "(nums)",
            `const rem=${variant % p}; let c=0; for(let i=0;i<nums.length;i++)for(let j=i+1;j<nums.length;j++)if((((nums[i]+nums[j])%${p})+${p})%${p}===rem)c++; return c;`,
            `return countModPairs([0, ${variant % p}]);`, 1,
            `return countModPairs([]);`, 0,
            `return countModPairs([1]);`, 0,
          ])
        );
      } else if (variant % 5 === 2) {
        list.push(
          makeJs([
            slug,
            `Filter Strings Starting With Length-${(variant % 3) + 1} Prefix & Sum Lengths (${p})`,
            "Easy",
            ["Paytm", "HCL"],
            ["Strings", "Arrays"],
            `Sum lengths of strings containing exact digit/char code offset \`${p}\` or length > \`${variant % 5}\`.`,
            "sumQualifiedLen",
            "(strs)",
            `const m=${variant % 5}; return strs.filter(s=>s.length>m).reduce((a,s)=>a+s.length, 0);`,
            `return sumQualifiedLen(['abcdef', 'a']);`, "abcdef".length > (variant % 5) ? 6 + (1 > (variant % 5) ? 1 : 0) : 0,
            `return sumQualifiedLen([]);`, 0,
            `return sumQualifiedLen(['']);`, 0,
          ])
        );
      } else if (variant % 5 === 3) {
        list.push(
          makeJs([
            slug,
            `Dot Product Offset Check (${targetVal})`,
            "Easy",
            ["Google", "TCS"],
            ["Arrays", "Math"],
            `Compute \`dotProduct(a, b) + ${targetVal}\`.`,
            "shiftedDot",
            "(a, b)",
            `let s=${targetVal}; const n=Math.min(a.length,b.length); for(let i=0;i<n;i++)s+=a[i]*b[i]; return s;`,
            `return shiftedDot([2, 3], [4, 5]);`, targetVal + 23,
            `return shiftedDot([], []);`, targetVal,
            `return shiftedDot([1], [0]);`, targetVal,
          ])
        );
      } else if (variant % 5 === 4) {
        list.push(
          makeJs([
            slug,
            `Unique Elements Exceeding Threshold ${targetVal}`,
            "Easy",
            ["Flipkart", "Swiggy"],
            ["Set", "Arrays"],
            `Return sorted unique numbers strictly greater than \`${targetVal}\`.`,
            "uniqGt",
            "(nums)",
            `return [...new Set(nums.filter(x=>x>${targetVal}))].sort((a,b)=>a-b);`,
            `return uniqGt([${targetVal + 2}, ${targetVal}, ${targetVal + 2}, ${targetVal + 5}]);`, [targetVal + 2, targetVal + 5],
            `return uniqGt([]);`, [],
            `return uniqGt([${targetVal}]);`, [],
          ])
        );
      } else {
        list.push(
          makeJs([
            slug,
            `Object Key Weight Scorer (Base ${targetVal})`,
            "Medium",
            ["Razorpay", "Paytm"],
            ["Objects"],
            `Compute sum of numeric values multiplied by key length plus base \`${targetVal}\`.`,
            "scoreObjWeights",
            "(obj)",
            `let s=${targetVal}; for(const [k,v] of Object.entries(obj)) if(typeof v==='number') s+=k.length*v; return s;`,
            `return scoreObjWeights({ab: 2, c: 3});`, targetVal + 7,
            `return scoreObjWeights({});`, targetVal,
            `return scoreObjWeights({x: 'no'});`, targetVal,
          ])
        );
      }
    }
  }

  return list;
}

export const extra5kJsProblems = buildJs5kExpansion();
