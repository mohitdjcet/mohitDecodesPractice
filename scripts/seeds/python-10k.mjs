function makePy10k([slug, title, difficulty, companies, tags, summary, fn, params, body, c1, e1, c2, e2, c3, e3]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Hard" ? 40 : 25,
    companies,
    tags: ["Python", ...tags],
    summary,
    prompt: `${summary}\n\nImplement \`def ${fn}${params}:\` in Python 3 returning the expected value.`,
    examples: [{ input: c1, output: JSON.stringify(e1) }],
    constraints: ["Aim for O(n log n) or optimal DP complexity", "Handle empty and single-element inputs"],
    entryFn: fn,
    starterCode: `def ${fn}${params}:\n    # Write your Python solution here\n    pass\n`,
    solutionCode: `def ${fn}${params}:\n${body
      .split("\n")
      .map((l) => `    ${l}`)
      .join("\n")}\n`,
    hints: [`Design clean ${tags[0] || "DP / Graph"} transitions and guard empty inputs.`],
    tests: [
      { label: "Standard case", code: c1, expected: e1 },
      { label: "Alternate case", code: c2, expected: e2 },
      { label: "Edge case", code: c3, expected: e3 },
    ],
  };
}

function buildPython10k() {
  const list = [];

  // 30 Parameter Sets x 20 Algorithms = 600 Problems (420 Hard + 180 Medium)
  for (let p = 1; p <= 30; p++) {
    const cap = p + 5;
    list.push(
      // 1. Hard: 0/1 Knapsack DP
      makePy10k([
        `py10k-knapsack-cap-${cap}`,
        `0/1 Knapsack Max Value For Weight Limit ${cap}`,
        "Hard",
        ["Google", "Amazon"],
        ["Dynamic Programming", "Knapsack"],
        `Given \`items\` as \`[[weight, value]]\`, compute maximum profit fitting within capacity \`${cap}\`.`,
        "knapsack_max",
        "(items)",
        `dp = [0] * (${cap} + 1)\nfor w, v in items:\n    for c in range(${cap}, w - 1, -1):\n        if dp[c - w] + v > dp[c]:\n            dp[c] = dp[c - w] + v\nreturn dp[${cap}]`,
        `knapsack_max([[2, 6], [3, 10], [${cap}, 12]])`,
        16,
        `knapsack_max([[${cap + 10}, 99]])`,
        0,
        `knapsack_max([])`,
        0,
      ]),
      // 2. Hard: Edit Distance DP
      makePy10k([
        `py10k-edit-distance-${p}`,
        `Levenshtein Edit Distance (Bias +${p} If Distinct)`,
        "Hard",
        ["Meta", "Google"],
        ["Dynamic Programming", "Strings"],
        `Compute edit distance between \`a\` and \`b\`; return \`0\` if identical else \`distance + ${p}\`.`,
        "edit_dist_scored",
        "(a, b)",
        `if a == b:\n    return 0\nm, n = len(a), len(b)\ndp = [[0] * (n + 1) for _ in range(m + 1)]\nfor i in range(m + 1): dp[i][0] = i\nfor j in range(n + 1): dp[0][j] = j\nfor i in range(1, m + 1):\n    for j in range(1, n + 1):\n        if a[i - 1] == b[j - 1]:\n            dp[i][j] = dp[i - 1][j - 1]\n        else:\n            dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\nreturn dp[m][n] + ${p}`,
        `edit_dist_scored("horse", "ros")`,
        3 + p,
        `edit_dist_scored("same", "same")`,
        0,
        `edit_dist_scored("", "abc")`,
        3 + p,
      ]),
      // 3. Hard: LIS O(n log n) via bisect
      makePy10k([
        `py10k-lis-bisect-${p}`,
        `Longest Strictly Increasing Subsequence (> ${p})`,
        "Hard",
        ["Microsoft", "Flipkart"],
        ["Binary Search", "DP"],
        `Return LIS length using \`bisect_left\` over values strictly greater than \`${p}\`.`,
        "lis_above",
        "(nums)",
        `import bisect\ntails = []\nfor x in nums:\n    if x <= ${p}:\n        continue\n    idx = bisect.bisect_left(tails, x)\n    if idx == len(tails):\n        tails.append(x)\n    else:\n        tails[idx] = x\nreturn len(tails)`,
        `lis_above([${p}, ${p + 9}, ${p + 1}, ${p + 2}, ${p + 5}])`,
        3,
        `lis_above([0, 1])`,
        0,
        `lis_above([])`,
        0,
      ]),
      // 4. Hard: Dijkstra Shortest Path heapq
      makePy10k([
        `py10k-dijkstra-heapq-${p}`,
        `Weighted Graph Shortest Path 0 To End (+${p})`,
        "Hard",
        ["Uber", "Google"],
        ["Heapq", "Graphs"],
        `Given \`n\` nodes and directed edges \`[[u, v, w]]\`, return min cost \`0 -> n-1\` plus \`${p}\`, else \`-1\`.`,
        "shortest_path_cost",
        "(n, edges)",
        `import heapq\nif n <= 0:\n    return -1\nadj = [[] for _ in range(n)]\nfor u, v, w in edges:\n    adj[u].append((v, w))\ndist = [float("inf")] * n\ndist[0] = 0\nh = [(0, 0)]\nwhile h:\n    d, u = heapq.heappop(h)\n    if d > dist[u]:\n        continue\n    for v, w in adj[u]:\n        if d + w < dist[v]:\n            dist[v] = d + w\n            heapq.heappush(h, (dist[v], v))\nreturn -1 if dist[n - 1] == float("inf") else dist[n - 1] + ${p}`,
        `shortest_path_cost(3, [[0, 1, 4], [0, 2, 10], [1, 2, 2]])`,
        6 + p,
        `shortest_path_cost(3, [[0, 1, 5]])`,
        -1,
        `shortest_path_cost(1, [])`,
        p,
      ]),
      // 5. Hard: DSU Union-Find Components
      makePy10k([
        `py10k-dsu-components-${p}`,
        `Union-Find Connected Components (Skip >= ${p + 100})`,
        "Hard",
        ["Meta", "Amazon"],
        ["Union Find", "Graphs"],
        `Count connected components among \`0..n-1\` skipping any edge involving vertex >= ${p + 100}.`,
        "count_dsu",
        "(n, edges)",
        `if n <= 0:\n    return 0\npar = list(range(n))\ndef find(x):\n    while par[x] != x:\n        par[x] = par[par[x]]\n        x = par[x]\n    return x\ncomp = n\nfor u, v in edges:\n    if u >= ${p + 100} or v >= ${p + 100}:\n        continue\n    pu, pv = find(u), find(v)\n    if pu != pv:\n        par[pu] = pv\n        comp -= 1\nreturn comp`,
        `count_dsu(5, [[0, 1], [1, 2], [3, 4]])`,
        2,
        `count_dsu(3, [])`,
        3,
        `count_dsu(0, [])`,
        0,
      ]),
      // 6. Hard: Largest Rectangle Histogram
      makePy10k([
        `py10k-histogram-rect-${p}`,
        `Largest Histogram Rectangle Area Scaled x${(p % 3) + 1}`,
        "Hard",
        ["Google", "Paytm"],
        ["Monotonic Stack", "Arrays"],
        `Find largest rectangle area in bar heights scaled horizontally by ${(p % 3) + 1}.`,
        "largest_rect",
        "(heights)",
        `st = []\nbest = 0\nfor i, h in enumerate(heights + [0]):\n    while st and heights[st[-1]] >= h:\n        top = heights[st.pop()]\n        w = i - st[-1] - 1 if st else i\n        if top * w > best:\n            best = top * w\n    st.append(i)\nreturn best * ${(p % 3) + 1}`,
        `largest_rect([2, 1, 5, 6, 2, 3])`,
        10 * ((p % 3) + 1),
        `largest_rect([4])`,
        4 * ((p % 3) + 1),
        `largest_rect([])`,
        0,
      ]),
      // 7. Hard: Minimum Path Sum Grid DP
      makePy10k([
        `py10k-grid-min-path-${p}`,
        `Matrix Min Cost Path Top-Left To Bottom-Right (+${p})`,
        "Hard",
        ["Amazon", "Swiggy"],
        ["Dynamic Programming", "Matrix"],
        `Compute minimal sum path moving right/down cleanly adding toll \`${p}\` (0 when empty).`,
        "grid_min_cost",
        "(grid)",
        `if not grid or not grid[0]:\n    return 0\nR, C = len(grid), len(grid[0])\ndp = [float("inf")] * C\ndp[0] = 0\nfor r in range(R):\n    for c in range(C):\n        up = dp[c]\n        left = dp[c - 1] if c > 0 else float("inf")\n        dp[c] = (0 if r == 0 and c == 0 else min(up, left)) + grid[r][c]\nreturn dp[-1] + ${p}`,
        `grid_min_cost([[1, 3, 1], [1, 5, 1], [4, 2, 1]])`,
        7 + p,
        `grid_min_cost([[5]])`,
        5 + p,
        `grid_min_cost([])`,
        0,
      ]),
      // 8. Hard: Word Break DP
      makePy10k([
        `py10k-word-break-${p}`,
        `Word Segmentation DP Check (Tag ${p})`,
        "Hard",
        ["Google", "Amazon"],
        ["Dynamic Programming", "Set"],
        `Return True if non-empty \`s\` cleanly splits into dictionary words \`word_dict\`.`,
        "can_segment",
        "(s, word_dict)",
        `if not s:\n    return False\nwset = set(word_dict)\ndp = [False] * (len(s) + 1)\ndp[0] = True\nfor i in range(1, len(s) + 1):\n    for j in range(i):\n        if dp[j] and s[j:i] in wset:\n            dp[i] = True\n            break\nreturn dp[-1]`,
        `can_segment("py${p}ai", ["py", "${p}", "ai"])`,
        true,
        `can_segment("ab", ["a"])`,
        false,
        `can_segment("", ["a"])`,
        false,
      ]),
      // 9. Hard: Topological Lexicographical Order (Min-Heap Kahn)
      makePy10k([
        `py10k-lex-topo-order-${p}`,
        `Lexicographically Smallest Topological Order (Offset ${p})`,
        "Hard",
        ["Google", "Uber"],
        ["Heapq", "Topological Sort"],
        `Return smallest lexicographical order of \`0..n-1\` given edges \`[u, v]\`, or \`[]\` on cycle (appends \`${p}\` if non-empty).`,
        "lex_topo_tagged",
        "(n, edges)",
        `import heapq\nif n <= 0:\n    return []\nadj = [[] for _ in range(n)]\nind = [0] * n\nfor u, v in edges:\n    adj[u].append(v)\n    ind[v] += 1\nh = [i for i in range(n) if ind[i] == 0]\nheapq.heapify(h)\nout = []\nwhile h:\n    u = heapq.heappop(h)\n    out.append(u)\n    for v in adj[u]:\n        ind[v] -= 1\n        if ind[v] == 0:\n            heapq.heappush(h, v)\nreturn out + [${p}] if len(out) == n else []`,
        `lex_topo_tagged(3, [[2, 1], [0, 1]])`,
        [0, 2, 1, p],
        `lex_topo_tagged(2, [[0, 1], [1, 0]])`,
        [],
        `lex_topo_tagged(0, [])`,
        [],
      ]),
      // 10. Hard: Subset Target Sum Feasibility
      makePy10k([
        `py10k-subset-sum-${cap}`,
        `Subset Sum Feasibility For Target ${cap}`,
        "Hard",
        ["Flipkart", "Atlassian"],
        ["Dynamic Programming", "Arrays"],
        `Return True if any subset of non-negative \`nums\` adds to exact \`${cap}\`.`,
        "has_subset_sum",
        "(nums)",
        `dp = [False] * (${cap} + 1)\ndp[0] = True\nfor x in nums:\n    if 0 <= x <= ${cap}:\n        for s in range(${cap}, x - 1, -1):\n            if dp[s - x]:\n                dp[s] = True\nreturn dp[${cap}]`,
        `has_subset_sum([1, 2, ${cap - 3}])`,
        true,
        `has_subset_sum([${cap + 5}])`,
        false,
        `has_subset_sum([])`,
        false,
      ]),
      // 11. Hard: House Robber Circular
      makePy10k([
        `py10k-circular-robber-${p}`,
        `Circular House Robber Minus Guard Cost ${p}`,
        "Hard",
        ["CRED", "Amazon"],
        ["Dynamic Programming", "Arrays"],
        `Max non-adjacent sum in cyclic array minus guard cost \`${p}\` (floored at 0).`,
        "rob_ring_net",
        "(nums)",
        `if not nums:\n    return 0\nif len(nums) == 1:\n    return max(0, nums[0] - ${p})\ndef line(arr):\n    a = b = 0\n    for x in arr:\n        a, b = b, max(b, a + x)\n    return b\nreturn max(0, max(line(nums[:-1]), line(nums[1:])) - ${p})`,
        `rob_ring_net([10, 2, ${p + 20}, 3])`,
        30,
        `rob_ring_net([2, 3, 2])`,
        Math.max(0, 3 - p),
        `rob_ring_net([])`,
        0,
      ]),
      // 12. Hard: Sliding Window Exact K Distinct
      makePy10k([
        `py10k-exact-k-distinct-${(p % 3) + 2}-v${p}`,
        `Subarrays With Exact ${(p % 3) + 2} Distinct Integers (Tag ${p})`,
        "Hard",
        ["Google", "Microsoft"],
        ["Sliding Window", "Dict"],
        `Count subarrays having exact ${(p % 3) + 2} distinct numbers.`,
        "exact_k_distinct",
        "(nums)",
        `def at_most(k):\n    freq = {}\n    l = ans = 0\n    for r, x in enumerate(nums):\n        freq[x] = freq.get(x, 0) + 1\n        while len(freq) > k:\n            freq[nums[l]] -= 1\n            if freq[nums[l]] == 0:\n                del freq[nums[l]]\n            l += 1\n        ans += r - l + 1\n    return ans\nk = ${(p % 3) + 2}\nreturn at_most(k) - at_most(k - 1)`,
        `exact_k_distinct(${JSON.stringify([1, 2, 1, 2, 3].slice(0, (p % 3) + 3))})`,
        (() => {
          const k = (p % 3) + 2;
          const a = [1, 2, 1, 2, 3].slice(0, (p % 3) + 3);
          let ans = 0;
          for (let i = 0; i < a.length; i++) {
            const s = new Set();
            for (let j = i; j < a.length; j++) {
              s.add(a[j]);
              if (s.size === k) ans++;
            }
          }
          return ans;
        })(),
        `exact_k_distinct([1])`,
        0,
        `exact_k_distinct([])`,
        0,
      ]),
      // 13. Hard: Split Array Largest Sum Minimized
      makePy10k([
        `py10k-split-minmax-${(p % 3) + 2}-v${p}`,
        `Minimize Max Subarray Sum Across ${(p % 3) + 2} Splits (ID ${p})`,
        "Hard",
        ["Google", "Paytm"],
        ["Binary Search On Answer", "Arrays"],
        `Partition non-negative \`nums\` into <= \`${(p % 3) + 2}\` non-empty slices minimizing maximum slice sum.`,
        "split_minmax",
        "(nums)",
        `if not nums:\n    return 0\nparts = ${(p % 3) + 2}\nl, r = max(nums), sum(nums)\ndef ok(lim):\n    used, acc = 1, 0\n    for x in nums:\n        if acc + x > lim:\n            used += 1\n            acc = x\n        else:\n            acc += x\n    return used <= parts\nwhile l < r:\n    m = (l + r) // 2\n    if ok(m):\n        r = m\n    else:\n        l = m + 1\nreturn l`,
        `split_minmax([7, 2, 5, 10, 8])`,
        (() => {
          const parts = (p % 3) + 2;
          const a = [7, 2, 5, 10, 8];
          let l = Math.max(...a);
          let r = a.reduce((x, y) => x + y, 0);
          const ok = (lim) => {
            let u = 1;
            let acc = 0;
            for (const x of a) {
              if (acc + x > lim) {
                u++;
                acc = x;
              } else acc += x;
            }
            return u <= parts;
          };
          while (l < r) {
            const m = Math.floor((l + r) / 2);
            if (ok(m)) r = m;
            else l = m + 1;
          }
          return l;
        })(),
        `split_minmax([5])`,
        5,
        `split_minmax([])`,
        0,
      ]),
      // 14. Hard: Weighted Interval Scheduling
      makePy10k([
        `py10k-weighted-jobs-${p}`,
        `Max Non-Overlapping Job Profit Plus ${p}`,
        "Hard",
        ["DoorDash", "Flipkart"],
        ["DP", "Bisect"],
        `Select non-overlapping \`[start, end, profit]\` jobs maximizing total profit (+${p} when profit > 0).`,
        "max_job_profit",
        "(jobs)",
        `import bisect\nif not jobs:\n    return 0\ns = sorted(jobs, key=lambda x: x[1])\nends = [x[1] for x in s]\ndp = [0] * (len(s) + 1)\nfor i, (st, en, pr) in enumerate(s):\n    idx = bisect.bisect_right(ends, st, 0, i)\n    dp[i + 1] = max(dp[i], dp[idx] + pr)\nreturn dp[-1] + ${p} if dp[-1] > 0 else 0`,
        `max_job_profit([[1, 3, 50], [2, 4, 10], [3, 5, 40]])`,
        90 + p,
        `max_job_profit([[1, 5, 0]])`,
        0,
        `max_job_profit([])`,
        0,
      ]),
      // 15. Medium: Decode Digit Strings
      makePy10k([
        `py10k-decode-ways-${p}`,
        `Decode Ways Count Modulo ${p * 100 + 7}`,
        "Medium",
        ["Meta", "Google"],
        ["Dynamic Programming", "Strings"],
        `Count decodings \`1..26\` modulo \`${p * 100 + 7}\`.`,
        "num_decodings",
        "(s)",
        `if not s or s[0] == "0":\n    return 0\nMOD = ${p * 100 + 7}\np2, p1 = 1, 1\nfor i in range(1, len(s)):\n    cur = 0\n    if s[i] != "0":\n        cur = (cur + p1) % MOD\n    if 10 <= int(s[i - 1:i + 1]) <= 26:\n        cur = (cur + p2) % MOD\n    p2, p1 = p1, cur\nreturn p1`,
        `num_decodings("226")`,
        3,
        `num_decodings("06")`,
        0,
        `num_decodings("")`,
        0,
      ]),
      // 16. Medium: LCS Length Scored
      makePy10k([
        `py10k-lcs-scored-${p}`,
        `Longest Common Subsequence Plus ${p % 4} (Tag ${p})`,
        "Medium",
        ["Amazon", "Adobe"],
        ["Dynamic Programming", "Strings"],
        `Compute LCS length between \`a\` and \`b\` returning \`lcs + ${p % 4}\` when lcs > 0 else 0.`,
        "lcs_scored",
        "(a, b)",
        `if not a or not b:\n    return 0\nprev = [0] * (len(b) + 1)\nfor ch in a:\n    cur = [0] * (len(b) + 1)\n    for j, bch in enumerate(b, 1):\n        cur[j] = prev[j - 1] + 1 if ch == bch else max(prev[j], cur[j - 1])\n    prev = cur\nreturn prev[-1] + ${p % 4} if prev[-1] > 0 else 0`,
        `lcs_scored("abcde", "ace")`,
        3 + (p % 4),
        `lcs_scored("xyz", "abc")`,
        0,
        `lcs_scored("", "a")`,
        0,
      ]),
      // 17. Medium: Jump Game Reachable Steps
      makePy10k([
        `py10k-min-jumps-${p}`,
        `Minimum Jumps To Last Index (Else -${p})`,
        "Medium",
        ["Uber", "Swiggy"],
        ["Greedy", "Arrays"],
        `Return fewest jumps to reach index \`len-1\`, else \`-${p}\`.`,
        "min_jumps",
        "(nums)",
        `if len(nums) <= 1:\n    return 0\njumps = end = far = 0\nfor i in range(len(nums) - 1):\n    far = max(far, i + nums[i])\n    if i == end:\n        if far <= i:\n            return -${p}\n        jumps += 1\n        end = far\nreturn jumps if end >= len(nums) - 1 else -${p}`,
        `min_jumps([2, 3, 1, 1, 4])`,
        2,
        `min_jumps([1, 0, 5])`,
        -p,
        `min_jumps([0])`,
        0,
      ]),
      // 18. Medium: Peak Element Binary Search
      makePy10k([
        `py10k-peak-score-${p}`,
        `Peak Element Value Plus ${p} (O(log n))`,
        "Medium",
        ["Google", "Amazon"],
        ["Binary Search"],
        `Locate any local peak element in \`nums\` in O(log n) and return \`nums[peak] + ${p}\`, else 0.`,
        "peak_score",
        "(nums)",
        `if not nums:\n    return 0\nl, r = 0, len(nums) - 1\nwhile l < r:\n    m = (l + r) // 2\n    if nums[m] < nums[m + 1]:\n        l = m + 1\n    else:\n        r = m\nreturn nums[l] + ${p}`,
        `peak_score([1, 2, 10, 1])`,
        10 + p,
        `peak_score([7])`,
        7 + p,
        `peak_score([])`,
        0,
      ]),
      // 19. Medium: Covered Span Intervals
      makePy10k([
        `py10k-covered-span-${p}`,
        `Merged Interval Coverage Length (Start < ${cap * 10})`,
        "Medium",
        ["Uber", "Razorpay"],
        ["Intervals", "Sorting"],
        `Merge overlapping \`[s, e]\` intervals with \`s < ${cap * 10}\` and sum total covered length.`,
        "covered_span",
        "(ivs)",
        `arr = sorted([x for x in ivs if x[0] < ${cap * 10}])\nif not arr:\n    return 0\ncs, ce = arr[0]\ntot = 0\nfor s, e in arr[1:]:\n    if s <= ce:\n        ce = max(ce, e)\n    else:\n        tot += ce - cs\n        cs, ce = s, e\nreturn tot + (ce - cs)`,
        `covered_span([[1, 4], [2, 6], [8, 10]])`,
        7,
        `covered_span([[1, 1]])`,
        0,
        `covered_span([])`,
        0,
      ]),
      // 20. Medium: Cyclic Next Greater
      makePy10k([
        `py10k-cyclic-next-greater-${p}`,
        `Circular Next Greater Elements (Tag ${p})`,
        "Medium",
        ["Flipkart", "Paytm"],
        ["Monotonic Stack", "Lists"],
        `Return next greater value in cyclic scan (` + "`-1` if none" + `) for every position.`,
        "next_greater_circle",
        "(nums)",
        `n = len(nums)\nres = [-1] * n\nst = []\nfor i in range(2 * n):\n    v = nums[i % n]\n    while st and nums[st[-1]] < v:\n        res[st.pop()] = v\n    if i < n:\n        st.append(i)\nreturn res`,
        `next_greater_circle([1, ${p + 2}, 1])`,
        [p + 2, -1, p + 2],
        `next_greater_circle([5])`,
        [-1],
        `next_greater_circle([])`,
        [],
      ])
    );
  }

  return list;
}

export const extra10kPythonProblems = buildPython10k();
