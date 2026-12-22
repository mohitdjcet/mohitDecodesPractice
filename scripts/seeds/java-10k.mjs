function makeJava10k([
  slug,
  title,
  difficulty,
  companies,
  tags,
  summary,
  fn,
  retType,
  params,
  defaultRet,
  body,
  c1,
  e1,
  c2,
  e2,
  c3,
  e3,
]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Hard" ? 40 : 25,
    companies,
    tags: ["Java", ...tags],
    summary,
    prompt: `${summary}\n\nImplement \`public static ${retType} ${fn}${params}\` inside \`class Solution\`.`,
    examples: [{ input: c1, output: JSON.stringify(e1) }],
    constraints: ["Target optimal O(n log n) or DP time", "Avoid IndexOutOfBoundsException on empty arrays"],
    entryFn: fn,
    starterCode: `import java.util.*;\n\nclass Solution {\n    public static ${retType} ${fn}${params} {\n        // Write your Java solution here\n        return ${defaultRet};\n    }\n}\n`,
    solutionCode: `import java.util.*;\n\nclass Solution {\n    public static ${retType} ${fn}${params} {\n${body
      .split("\n")
      .map((l) => `        ${l}`)
      .join("\n")}\n    }\n}\n`,
    hints: [`Break problem cleanly around ${tags[0] || "Java Collections / DP"} invariants.`],
    tests: [
      { label: "Standard case", code: c1, expected: e1 },
      { label: "Alternate case", code: c2, expected: e2 },
      { label: "Edge case", code: c3, expected: e3 },
    ],
  };
}

function buildJava10k() {
  const list = [];

  // 30 Parameter Sets x 20 Algorithms = 600 Problems (420 Hard + 180 Medium)
  for (let p = 1; p <= 30; p++) {
    const cap = p + 5;
    list.push(
      // 1. Hard: 0/1 Knapsack DP (weights, values)
      makeJava10k([
        `java10k-knapsack-cap-${cap}`,
        `0/1 Knapsack Max Profit Capacity ${cap}`,
        "Hard",
        ["Google", "Amazon"],
        ["Dynamic Programming", "Arrays"],
        `Given \`weights[]\` and \`values[]\`, maximize profit fitting inside capacity \`${cap}\`.`,
        "knapsackMax",
        "int",
        "(int[] weights, int[] values)",
        "0",
        `int W = ${cap};\nint[] dp = new int[W + 1];\nfor (int i = 0; i < weights.length; i++) {\n    int w = weights[i], v = values[i];\n    for (int c = W; c >= w; c--) dp[c] = Math.max(dp[c], dp[c - w] + v);\n}\nreturn dp[W];`,
        `Solution.knapsackMax(new int[]{2, 3, ${cap}}, new int[]{6, 10, 12})`,
        16,
        `Solution.knapsackMax(new int[]{${cap + 10}}, new int[]{99})`,
        0,
        `Solution.knapsackMax(new int[]{}, new int[]{})`,
        0,
      ]),
      // 2. Hard: Edit Distance DP (1D rolling array for ultra clean Java execution)
      makeJava10k([
        `java10k-edit-distance-${p}`,
        `Edit Distance Between Strings (+${p} When Distinct)`,
        "Hard",
        ["Meta", "Google"],
        ["Dynamic Programming", "Strings"],
        `Compute edit distance between \`a\` and \`b\` returning 0 if equal else \`dist + ${p}\`.`,
        "editDistanceFlag",
        "int",
        "(String a, String b)",
        "0",
        `if (a.equals(b)) return 0;\nint m = a.length(), n = b.length();\nint[] prev = new int[n + 1];\nfor (int j = 0; j <= n; j++) prev[j] = j;\nfor (int i = 1; i <= m; i++) {\n    int[] cur = new int[n + 1];\n    cur[0] = i;\n    for (int j = 1; j <= n; j++) {\n        if (a.charAt(i - 1) == b.charAt(j - 1)) cur[j] = prev[j - 1];\n        else cur[j] = 1 + Math.min(prev[j], Math.min(cur[j - 1], prev[j - 1]));\n    }\n    prev = cur;\n}\nreturn prev[n] + ${p};`,
        `Solution.editDistanceFlag("horse", "ros")`,
        3 + p,
        `Solution.editDistanceFlag("same", "same")`,
        0,
        `Solution.editDistanceFlag("", "abc")`,
        3 + p,
      ]),
      // 3. Hard: LIS O(n log n)
      makeJava10k([
        `java10k-lis-patience-${p}`,
        `Longest Increasing Subsequence (> ${p}) O(n log n)`,
        "Hard",
        ["Microsoft", "Flipkart"],
        ["Binary Search", "DP"],
        `Return length of strictly increasing subsequence considering values strictly > \`${p}\`.`,
        "lisAbove",
        "int",
        "(int[] nums)",
        "0",
        `int[] tails = new int[nums.length];\nint sz = 0;\nfor (int x : nums) {\n    if (x <= ${p}) continue;\n    int l = 0, r = sz;\n    while (l < r) {\n        int m = l + (r - l) / 2;\n        if (tails[m] < x) l = m + 1;\n        else r = m;\n    }\n    tails[l] = x;\n    if (l == sz) sz++;\n}\nreturn sz;`,
        `Solution.lisAbove(new int[]{${p}, ${p + 9}, ${p + 1}, ${p + 2}, ${p + 5}})`,
        3,
        `Solution.lisAbove(new int[]{0, 1})`,
        0,
        `Solution.lisAbove(new int[]{})`,
        0,
      ]),
      // 4. Hard: Longest Common Subsequence
      makeJava10k([
        `java10k-lcs-scored-${p}`,
        `Longest Common Subsequence Plus ${p % 4} (Tag ${p})`,
        "Hard",
        ["Amazon", "Adobe"],
        ["Dynamic Programming", "Strings"],
        `Return LCS length between \`a\` and \`b\` plus \`${p % 4}\` when lcs > 0, else 0.`,
        "lcsScored",
        "int",
        "(String a, String b)",
        "0",
        `int m = a.length(), n = b.length();\nif (m == 0 || n == 0) return 0;\nint[] prev = new int[n + 1];\nfor (int i = 1; i <= m; i++) {\n    int[] cur = new int[n + 1];\n    for (int j = 1; j <= n; j++) {\n        if (a.charAt(i - 1) == b.charAt(j - 1)) cur[j] = prev[j - 1] + 1;\n        else cur[j] = Math.max(prev[j], cur[j - 1]);\n    }\n    prev = cur;\n}\nreturn prev[n] > 0 ? prev[n] + ${p % 4} : 0;`,
        `Solution.lcsScored("abcde", "ace")`,
        3 + (p % 4),
        `Solution.lcsScored("xyz", "abc")`,
        0,
        `Solution.lcsScored("", "a")`,
        0,
      ]),
      // 5. Hard: DSU Union-Find Connected Components
      makeJava10k([
        `java10k-dsu-components-${p}`,
        `Disjoint Set Connected Components (Node Cap ${p + 100})`,
        "Hard",
        ["Meta", "Amazon"],
        ["Union Find", "Graphs"],
        `Given \`n\` vertices and edge endpoints \`from[]\`, \`to[]\`, count components skipping vertices >= ${p + 100}.`,
        "countComponents",
        "int",
        "(int n, int[] from, int[] to)",
        "0",
        `if (n <= 0) return 0;\nint[] par = new int[n];\nfor (int i = 0; i < n; i++) par[i] = i;\nint comp = n;\nfor (int i = 0; i < from.length; i++) {\n    int u = from[i], v = to[i];\n    if (u >= ${p + 100} || v >= ${p + 100}) continue;\n    while (par[u] != u) { par[u] = par[par[u]]; u = par[u]; }\n    while (par[v] != v) { par[v] = par[par[v]]; v = par[v]; }\n    if (u != v) { par[u] = v; comp--; }\n}\nreturn comp;`,
        `Solution.countComponents(5, new int[]{0, 1, 3}, new int[]{1, 2, 4})`,
        2,
        `Solution.countComponents(3, new int[]{}, new int[]{})`,
        3,
        `Solution.countComponents(0, new int[]{}, new int[]{})`,
        0,
      ]),
      // 6. Hard: Largest Rectangle Histogram
      makeJava10k([
        `java10k-histogram-rect-${p}`,
        `Largest Rectangle In Histogram Scaled x${(p % 3) + 1}`,
        "Hard",
        ["Google", "Paytm"],
        ["ArrayDeque", "Stack"],
        `Return max rectangle area across bar heights multiplied by ${(p % 3) + 1}.`,
        "largestRect",
        "int",
        "(int[] heights)",
        "0",
        `Deque<Integer> st = new ArrayDeque<>();\nint best = 0, n = heights.length;\nfor (int i = 0; i <= n; i++) {\n    int h = (i == n) ? 0 : heights[i];\n    while (!st.isEmpty() && heights[st.peek()] >= h) {\n        int top = heights[st.pop()];\n        int w = st.isEmpty() ? i : i - st.peek() - 1;\n        best = Math.max(best, top * w);\n    }\n    st.push(i);\n}\nreturn best * ${(p % 3) + 1};`,
        `Solution.largestRect(new int[]{2, 1, 5, 6, 2, 3})`,
        10 * ((p % 3) + 1),
        `Solution.largestRect(new int[]{4})`,
        4 * ((p % 3) + 1),
        `Solution.largestRect(new int[]{})`,
        0,
      ]),
      // 7. Hard: Subset Target Sum DP
      makeJava10k([
        `java10k-subset-sum-${cap}`,
        `Exact Subset Sum Feasibility For Target ${cap}`,
        "Hard",
        ["Flipkart", "Atlassian"],
        ["Dynamic Programming", "Boolean Array"],
        `Return true if any subset of non-negative \`nums\` sums to \`${cap}\`.`,
        "canMakeSubset",
        "boolean",
        "(int[] nums)",
        "false",
        `int T = ${cap};\nboolean[] dp = new boolean[T + 1];\ndp[0] = true;\nfor (int x : nums) {\n    if (x < 0 || x > T) continue;\n    for (int s = T; s >= x; s--) if (dp[s - x]) dp[s] = true;\n}\nreturn dp[T];`,
        `Solution.canMakeSubset(new int[]{1, 2, ${cap - 3}})`,
        true,
        `Solution.canMakeSubset(new int[]{${cap + 5}})`,
        false,
        `Solution.canMakeSubset(new int[]{})`,
        false,
      ]),
      // 8. Hard: Circular House Robber
      makeJava10k([
        `java10k-circular-robber-${p}`,
        `Circular House Robber Minus Guard Cost ${p}`,
        "Hard",
        ["CRED", "Amazon"],
        ["Dynamic Programming", "Arrays"],
        `Compute max non-adjacent sum in cyclic array minus \`${p}\` floored at 0.`,
        "robRingNet",
        "int",
        "(int[] nums)",
        "0",
        `int n = nums.length;\nif (n == 0) return 0;\nif (n == 1) return Math.max(0, nums[0] - ${p});\nint a1 = 0, b1 = 0;\nfor (int i = 0; i < n - 1; i++) { int c = Math.max(b1, a1 + nums[i]); a1 = b1; b1 = c; }\nint a2 = 0, b2 = 0;\nfor (int i = 1; i < n; i++) { int c = Math.max(b2, a2 + nums[i]); a2 = b2; b2 = c; }\nreturn Math.max(0, Math.max(b1, b2) - ${p});`,
        `Solution.robRingNet(new int[]{10, 2, ${p + 20}, 3})`,
        30,
        `Solution.robRingNet(new int[]{2, 3, 2})`,
        Math.max(0, 3 - p),
        `Solution.robRingNet(new int[]{})`,
        0,
      ]),
      // 9. Hard: Word Break DP
      makeJava10k([
        `java10k-word-break-${p}`,
        `Word Segmentation DP With Comma Dict (Tag ${p})`,
        "Hard",
        ["Amazon", "Microsoft"],
        ["Dynamic Programming", "HashSet"],
        `Given \`s\` and comma-separated dictionary string \`dictCsv\`, return true if \`s\` cleanly segments.`,
        "wordBreakCsv",
        "boolean",
        "(String s, String dictCsv)",
        "false",
        `if (s.isEmpty()) return false;\nSet<String> set = new HashSet<>();\nfor (String w : dictCsv.split(",")) set.add(w);\nboolean[] dp = new boolean[s.length() + 1];\ndp[0] = true;\nfor (int i = 1; i <= s.length(); i++) {\n    for (int j = 0; j < i; j++) {\n        if (dp[j] && set.contains(s.substring(j, i))) { dp[i] = true; break; }\n    }\n}\nreturn dp[s.length()];`,
        `Solution.wordBreakCsv("java${p}prep", "java,${p},prep")`,
        true,
        `Solution.wordBreakCsv("ab", "a")`,
        false,
        `Solution.wordBreakCsv("", "a")`,
        false,
      ]),
      // 10. Hard: Trapping Rain Water Scaled
      makeJava10k([
        `java10k-trap-rain-scale-${p}`,
        `Trapping Rain Water Volume Scaled x${(p % 3) + 1}`,
        "Hard",
        ["Google", "CRED"],
        ["Two Pointers", "Arrays"],
        `Compute rain water trapped between bars scaled by width ${(p % 3) + 1}.`,
        "trapWaterScaled",
        "int",
        "(int[] h)",
        "0",
        `int l = 0, r = h.length - 1, lm = 0, rm = 0, water = 0;\nwhile (l < r) {\n    if (h[l] < h[r]) { lm = Math.max(lm, h[l]); water += lm - h[l]; l++; }\n    else { rm = Math.max(rm, h[r]); water += rm - h[r]; r--; }\n}\nreturn water * ${(p % 3) + 1};`,
        `Solution.trapWaterScaled(new int[]{0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1})`,
        6 * ((p % 3) + 1),
        `Solution.trapWaterScaled(new int[]{3, 1, 3})`,
        2 * ((p % 3) + 1),
        `Solution.trapWaterScaled(new int[]{})`,
        0,
      ]),
      // 11. Hard: Subarrays Exact K Distinct
      makeJava10k([
        `java10k-exact-k-distinct-${(p % 3) + 2}-v${p}`,
        `Subarrays With Exact ${(p % 3) + 2} Distinct Elements (ID ${p})`,
        "Hard",
        ["Google", "Microsoft"],
        ["Sliding Window", "HashMap"],
        `Count subarrays containing exact ${(p % 3) + 2} distinct integers using atMost(k) - atMost(k-1).`,
        "exactKDistinct",
        "int",
        "(int[] nums)",
        "0",
        `int k = ${(p % 3) + 2};\nMap<Integer, Integer> f1 = new HashMap<>();\nint l1 = 0, a1 = 0;\nfor (int r = 0; r < nums.length; r++) {\n    f1.put(nums[r], f1.getOrDefault(nums[r], 0) + 1);\n    while (f1.size() > k) {\n        int nv = f1.get(nums[l1]) - 1;\n        if (nv == 0) f1.remove(nums[l1]); else f1.put(nums[l1], nv);\n        l1++;\n    }\n    a1 += r - l1 + 1;\n}\nMap<Integer, Integer> f2 = new HashMap<>();\nint l2 = 0, a2 = 0;\nfor (int r = 0; r < nums.length; r++) {\n    f2.put(nums[r], f2.getOrDefault(nums[r], 0) + 1);\n    while (f2.size() > k - 1) {\n        int nv = f2.get(nums[l2]) - 1;\n        if (nv == 0) f2.remove(nums[l2]); else f2.put(nums[l2], nv);\n        l2++;\n    }\n    a2 += r - l2 + 1;\n}\nreturn a1 - a2;`,
        `Solution.exactKDistinct(new int[]{${[1, 2, 1, 2, 3].slice(0, (p % 3) + 3).join(", ")}})`,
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
        `Solution.exactKDistinct(new int[]{1})`,
        0,
        `Solution.exactKDistinct(new int[]{})`,
        0,
      ]),
      // 12. Hard: Split Array Largest Sum Minimized
      makeJava10k([
        `java10k-split-minmax-${(p % 3) + 2}-v${p}`,
        `Minimize Max Partition Sum Across ${(p % 3) + 2} Parts (ID ${p})`,
        "Hard",
        ["Google", "Paytm"],
        ["Binary Search", "Arrays"],
        `Partition non-negative \`nums\` into up to \`${(p % 3) + 2}\` slices minimizing largest sum.`,
        "splitMinMax",
        "int",
        "(int[] nums)",
        "0",
        `if (nums.length == 0) return 0;\nint parts = ${(p % 3) + 2}, l = 0, r = 0;\nfor (int x : nums) { l = Math.max(l, x); r += x; }\nwhile (l < r) {\n    int m = l + (r - l) / 2;\n    int used = 1, acc = 0;\n    for (int x : nums) {\n        if (acc + x > m) { used++; acc = x; }\n        else acc += x;\n    }\n    if (used <= parts) r = m;\n    else l = m + 1;\n}\nreturn l;`,
        `Solution.splitMinMax(new int[]{7, 2, 5, 10, 8})`,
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
        `Solution.splitMinMax(new int[]{5})`,
        5,
        `Solution.splitMinMax(new int[]{})`,
        0,
      ]),
      // 13. Hard: Sliding Window Max Deque
      makeJava10k([
        `java10k-window-max-${(p % 3) + 2}-v${p}`,
        `Sliding Window Maximum Width ${(p % 3) + 2} (Tag ${p})`,
        "Hard",
        ["Uber", "Flipkart"],
        ["ArrayDeque", "Sliding Window"],
        `Return maximum integer across every sliding window of size ${(p % 3) + 2}.`,
        "maxWindow",
        "int[]",
        "(int[] nums)",
        "new int[]{}",
        `int k = ${(p % 3) + 2};\nif (nums.length < k) return new int[]{};\nint[] out = new int[nums.length - k + 1];\nDeque<Integer> dq = new ArrayDeque<>();\nfor (int i = 0; i < nums.length; i++) {\n    if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();\n    while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();\n    dq.offerLast(i);\n    if (i >= k - 1) out[i - k + 1] = nums[dq.peekFirst()];\n}\nreturn out;`,
        `Solution.maxWindow(new int[]{1, 3, -1, 5, 2})`,
        (() => {
          const k = (p % 3) + 2;
          const a = [1, 3, -1, 5, 2];
          const res = [];
          for (let i = 0; i <= a.length - k; i++) res.push(Math.max(...a.slice(i, i + k)));
          return res;
        })(),
        `Solution.maxWindow(new int[]{9})`,
        [],
        `Solution.maxWindow(new int[]{})`,
        [],
      ]),
      // 14. Hard: Minimum Jumps Greedy
      makeJava10k([
        `java10k-min-jumps-${p}`,
        `Minimum Jumps To End (Else -${p})`,
        "Hard",
        ["Uber", "Swiggy"],
        ["Greedy", "Arrays"],
        `Return minimum jumps from index 0 to \`nums.length - 1\`, or \`-${p}\` if unreachable.`,
        "minJumpsEnd",
        "int",
        "(int[] nums)",
        "0",
        `if (nums.length <= 1) return 0;\nint jumps = 0, end = 0, far = 0;\nfor (int i = 0; i < nums.length - 1; i++) {\n    far = Math.max(far, i + nums[i]);\n    if (i == end) {\n        if (far <= i) return -${p};\n        jumps++;\n        end = far;\n    }\n}\nreturn end >= nums.length - 1 ? jumps : -${p};`,
        `Solution.minJumpsEnd(new int[]{2, 3, 1, 1, 4})`,
        2,
        `Solution.minJumpsEnd(new int[]{1, 0, 5})`,
        -p,
        `Solution.minJumpsEnd(new int[]{0})`,
        0,
      ]),
      // 15. Medium: Decode Digit Strings
      makeJava10k([
        `java10k-decode-ways-${p}`,
        `Decode Digit String Modulo ${p * 100 + 7}`,
        "Medium",
        ["Meta", "Google"],
        ["Dynamic Programming", "Strings"],
        `Count valid decodings \`1..26\` modulo \`${p * 100 + 7}\`.`,
        "numDecodings",
        "int",
        "(String s)",
        "0",
        `if (s.isEmpty() || s.charAt(0) == '0') return 0;\nint mod = ${p * 100 + 7}, p2 = 1, p1 = 1;\nfor (int i = 1; i < s.length(); i++) {\n    int cur = 0;\n    if (s.charAt(i) != '0') cur = (cur + p1) % mod;\n    int two = Integer.parseInt(s.substring(i - 1, i + 1));\n    if (two >= 10 && two <= 26) cur = (cur + p2) % mod;\n    p2 = p1;\n    p1 = cur;\n}\nreturn p1;`,
        `Solution.numDecodings("226")`,
        3,
        `Solution.numDecodings("06")`,
        0,
        `Solution.numDecodings("")`,
        0,
      ]),
      // 16. Medium: Single Number Among Triples
      makeJava10k([
        `java10k-single-triple-${p}`,
        `Unique Int Appearing Once Among Triples (Seed ${p})`,
        "Medium",
        ["Apple", "Nvidia"],
        ["Bit Manipulation", "Arrays"],
        `Every integer appears 3 times except one appearing once; return it (or ${p} when empty).`,
        "singleAmongTriples",
        "int",
        "(int[] nums)",
        `${p}`,
        `if (nums.length == 0) return ${p};\nint ones = 0, twos = 0;\nfor (int x : nums) {\n    ones = (ones ^ x) & ~twos;\n    twos = (twos ^ x) & ~ones;\n}\nreturn ones;`,
        `Solution.singleAmongTriples(new int[]{${p}, 2, 2, 2})`,
        p,
        `Solution.singleAmongTriples(new int[]{9, 9, 9, 4})`,
        4,
        `Solution.singleAmongTriples(new int[]{})`,
        p,
      ]),
      // 17. Medium: Peak Element Score
      makeJava10k([
        `java10k-peak-score-${p}`,
        `Local Peak Value Plus ${p} O(log n)`,
        "Medium",
        ["Google", "Amazon"],
        ["Binary Search"],
        `Return \`nums[peak] + ${p}\` for any local peak found in O(log n), else 0.`,
        "peakScore",
        "int",
        "(int[] nums)",
        "0",
        `if (nums.length == 0) return 0;\nint l = 0, r = nums.length - 1;\nwhile (l < r) {\n    int m = l + (r - l) / 2;\n    if (nums[m] < nums[m + 1]) l = m + 1;\n    else r = m;\n}\nreturn nums[l] + ${p};`,
        `Solution.peakScore(new int[]{1, 2, 10, 1})`,
        10 + p,
        `Solution.peakScore(new int[]{7})`,
        7 + p,
        `Solution.peakScore(new int[]{})`,
        0,
      ]),
      // 18. Medium: Container Most Water Scaled
      makeJava10k([
        `java10k-container-water-${p}`,
        `Container With Most Water Plus ${p} If Non-Empty`,
        "Medium",
        ["Amazon", "Meta"],
        ["Two Pointers", "Greedy"],
        `Compute maximum water container area across lines, adding ${p} if area > 0.`,
        "maxWaterBonus",
        "int",
        "(int[] h)",
        "0",
        `int l = 0, r = h.length - 1, best = 0;\nwhile (l < r) {\n    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));\n    if (h[l] < h[r]) l++;\n    else r--;\n}\nreturn best > 0 ? best + ${p} : 0;`,
        `Solution.maxWaterBonus(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7})`,
        49 + p,
        `Solution.maxWaterBonus(new int[]{0, 0})`,
        0,
        `Solution.maxWaterBonus(new int[]{})`,
        0,
      ]),
      // 19. Medium: Cyclic Next Greater
      makeJava10k([
        `java10k-cyclic-next-greater-${p}`,
        `Circular Array Next Greater Values (Tag ${p})`,
        "Medium",
        ["Flipkart", "Paytm"],
        ["ArrayDeque", "Stack"],
        `Compute circular next greater element for each index (` + "`-1` if none" + `).`,
        "nextGreaterCircle",
        "int[]",
        "(int[] nums)",
        "new int[]{}",
        `int n = nums.length;\nint[] res = new int[n];\nArrays.fill(res, -1);\nDeque<Integer> st = new ArrayDeque<>();\nfor (int i = 0; i < 2 * n; i++) {\n    int v = nums[i % n];\n    while (!st.isEmpty() && nums[st.peek()] < v) res[st.pop()] = v;\n    if (i < n) st.push(i);\n}\nreturn res;`,
        `Solution.nextGreaterCircle(new int[]{1, ${p + 2}, 1})`,
        [p + 2, -1, p + 2],
        `Solution.nextGreaterCircle(new int[]{5})`,
        [-1],
        `Solution.nextGreaterCircle(new int[]{})`,
        [],
      ]),
      // 20. Medium: Binary Search Square Root Floor
      makeJava10k([
        `java10k-isqrt-offset-${p}`,
        `Integer Floor Square Root Plus ${p}`,
        "Medium",
        ["Microsoft", "Paytm"],
        ["Binary Search", "Math"],
        `Compute \`Math.floor(sqrt(x)) + ${p}\` cleanly without overflow.`,
        "intSqrtPlus",
        "int",
        "(int x)",
        `${p}`,
        `if (x <= 0) return ${p};\nint l = 1, r = x, ans = 1;\nwhile (l <= r) {\n    int m = l + (r - l) / 2;\n    if (m <= x / m) { ans = m; l = m + 1; }\n    else r = m - 1;\n}\nreturn ans + ${p};`,
        `Solution.intSqrtPlus(26)`,
        5 + p,
        `Solution.intSqrtPlus(1)`,
        1 + p,
        `Solution.intSqrtPlus(0)`,
        p,
      ])
    );
  }

  return list;
}

export const extra10kJavaProblems = buildJava10k();
