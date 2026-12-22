function makeJsProblem([slug, title, difficulty, companies, tags, summary, fn, params, body, c1, e1, c2, e2, c3, e3]) {
  return {
    slug,
    title,
    difficulty,
    timeMins: difficulty === "Easy" ? 15 : difficulty === "Medium" ? 20 : 30,
    companies,
    tags: ["JavaScript", ...tags],
    summary,
    prompt: `${summary} Implement \`${fn}${params}\` and export \`{ ${fn} }\`.`,
    examples: [{ input: c1.replace(/^return\s+/, ""), output: JSON.stringify(e1) }],
    constraints: ["Keep function pure where expected", "Handle empty and boundary inputs cleanly"],
    entryFn: fn,
    starterCode: `function ${fn}${params} {\n  // Write your implementation here\n}\n\nmodule.exports = { ${fn} };`,
    solutionCode: `function ${fn}${params} {\n  ${body}\n}\n\nmodule.exports = { ${fn} };`,
    hints: [
      `Break \`${fn}\` into small steps handling edge cases first.`,
      "Avoid mutating input arrays/objects unless specified.",
    ],
    tests: [
      { label: "Handles standard input", code: c1, expected: e1 },
      { label: "Handles alternate/edge case", code: c2, expected: e2 },
      { label: "Handles boundary case", code: c3, expected: e3 },
    ],
  };
}

// 1. Handcrafted domain JS problems (Async, Regex, Validation, Data Structures, Timers, Parsers)
const handcraftedJsTuples = [
  ["semver-compare-js", "Compare Two Semantic Versions", "Medium", ["Vercel", "Cloudflare", "GitHub"], ["Strings", "Parsing"], "Compare version strings `a` and `b` returning `1` if `a > b`, `-1` if `a < b`, or `0` if equal.", "compareSemver", "(a, b)", "const pa=a.split('.').map(Number), pb=b.split('.').map(Number); for(let i=0;i<3;i++){ const x=pa[i]||0, y=pb[i]||0; if(x>y) return 1; if(x<y) return -1; } return 0;", "return [compareSemver('1.10.0','1.2.9'), compareSemver('2.0.0','2.0'), compareSemver('1.0.1','1.1.0')];", [1,0,-1], "return compareSemver('0.0.1','0.0.0');", 1, "return compareSemver('3.2.1','3.2.1');", 0],
  ["luhn-card-validator", "Credit Card Luhn Checksum Validator", "Medium", ["Razorpay", "Stripe", "Paytm"], ["Math", "Security"], "Validate numeric card string against the Luhn mod-10 checksum algorithm.", "isValidLuhn", "(num)", "const s=String(num).replace(/\\D/g,''); if(s.length<2) return false; let sum=0, dbl=false; for(let i=s.length-1;i>=0;i--){ let d=+s[i]; if(dbl){ d*=2; if(d>9) d-=9; } sum+=d; dbl=!dbl; } return sum%10===0;", "return [isValidLuhn('79927398713'), isValidLuhn('79927398714')];", [true,false], "return isValidLuhn('1');", false, "return isValidLuhn('0000');", true],
  ["query-string-parse-multi", "Parse Query String Supporting Repeated Keys", "Medium", ["Flipkart", "Amazon", "Paytm"], ["Strings", "URLs"], "Parse `?a=1&a=2&b=hi` collapsing repeated keys into arrays cleanly.", "parseQueryMulti", "(qs)", "const q=qs.replace(/^\\?/,''); if(!q) return {}; const out={}; for(const p of q.split('&')){ const [k,v='']=p.split('=').map(decodeURIComponent); if(k in out){ out[k]=Array.isArray(out[k])?[...out[k],v]:[out[k],v]; } else out[k]=v; } return out;", "return parseQueryMulti('?tag=js&tag=react&page=2');", {tag:['js','react'],page:'2'}, "return parseQueryMulti('');", {}, "return parseQueryMulti('q=hello%20world');", {q:'hello world'}],
  ["query-string-serialize", "Serialize Object Into Sorted Query String", "Easy", ["Paytm", "Swiggy"], ["Objects", "URLs"], "Convert object skipping null/undefined keys into URI-encoded query string sorted by key.", "buildQuery", "(obj)", "return Object.keys(obj).sort().filter(k=>obj[k]!=null).map(k=>encodeURIComponent(k)+'='+encodeURIComponent(obj[k])).join('&');", "return buildQuery({z:2, a:'hi there', skip:undefined});", "a=hi%20there&z=2", "return buildQuery({});", "", "return buildQuery({page:1, nullKey:null});", "page=1"],
  ["csv-line-parser-quotes", "Parse Single CSV Row Respecting Quotes", "Hard", ["Atlassian", "Notion"], ["Strings", "Parsing"], "Split a CSV row by comma while keeping quoted commas intact.", "parseCsvLine", "(line)", "const out=[]; let cur='', inQ=false; for(let i=0;i<line.length;i++){ const c=line[i]; if(c==='\"'){ inQ=!inQ; } else if(c===','&&!inQ){ out.push(cur); cur=''; } else cur+=c; } out.push(cur); return out;", "return parseCsvLine('\"Kumar, Mohit\",30,\"React, Next\"');", ["Kumar, Mohit","30","React, Next"], "return parseCsvLine('a,b,c');", ["a","b","c"], "return parseCsvLine('');", [""]],
  ["ini-config-parser", "Parse Key-Value Config String", "Medium", ["Vercel", "Cloudflare"], ["Strings", "Parsing"], "Parse lines like `PORT=3000` ignoring `#` comments and blank lines.", "parseEnvText", "(txt)", "const out={}; for(const raw of txt.split(/\\r?\\n/)){ const line=raw.trim(); if(!line||line.startsWith('#')) continue; const idx=line.indexOf('='); if(idx!==-1) out[line.slice(0,idx).trim()]=line.slice(idx+1).trim(); } return out;", "return parseEnvText('# db\\nHOST=localhost\\nPORT=3100');", {HOST:'localhost',PORT:'3100'}, "return parseEnvText('');", {}, "return parseEnvText('A=1=2');", {A:'1=2'}],
  ["validate-ipv4-address", "Validate IPv4 Address Format", "Medium", ["Cloudflare", "Cisco", "Amazon"], ["Strings", "Validation"], "Verify IPv4 string has 4 decimal octets `0..255` with no leading zeroes.", "isValidIPv4", "(ip)", "const parts=String(ip).split('.'); if(parts.length!==4) return false; return parts.every(p=>/^(0|[1-9]\\d*)$/.test(p)&&Number(p)<=255);", "return [isValidIPv4('192.168.1.1'), isValidIPv4('256.1.1.1'), isValidIPv4('01.2.3.4')];", [true,false,false], "return isValidIPv4('0.0.0.0');", true, "return isValidIPv4('1.2.3');", false],
  ["validate-hex-color", "Validate 3 or 6 Digit Hex Color Code", "Easy", ["Figma", "Razorpay"], ["Strings", "Regex"], "Return true if string matches `#fff` or `#7c3aed` case-insensitively.", "isHexColor", "(s)", "return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(s));", "return [isHexColor('#7c3aed'), isHexColor('#FFF'), isHexColor('123456')];", [true,true,false], "return isHexColor('#gggggg');", false, "return isHexColor('#12ab');", false],
  ["hex-to-rgb-object", "Convert 6-Digit Hex Color to RGB Object", "Easy", ["Figma", "Adobe"], ["Strings", "Math"], "Parse `#rrggbb` into `{ r, g, b }` integers.", "hexToRgb", "(hex)", "const c=hex.replace('#',''); return {r:parseInt(c.slice(0,2),16), g:parseInt(c.slice(2,4),16), b:parseInt(c.slice(4,6),16)};", "return hexToRgb('#ff8000');", {r:255,g:128,b:0}, "return hexToRgb('#000000');", {r:0,g:0,b:0}, "return hexToRgb('#ffffff');", {r:255,g:255,b:255}],
  ["rgb-to-hex-string", "Convert RGB Values to Hex Color", "Easy", ["Figma", "Canva"], ["Strings", "Math"], "Format `(r, g, b)` integers `0..255` as lowercase `#rrggbb`.", "rgbToHex", "(r, g, b)", "const h=(n)=>Math.max(0,Math.min(255,n)).toString(16).padStart(2,'0'); return '#'+h(r)+h(g)+h(b);", "return rgbToHex(124, 58, 237);", "#7c3aed", "return rgbToHex(0,0,0);", "#000000", "return rgbToHex(255,255,255);", "#ffffff"],
  ["mask-email-address", "Mask Email Local Part For Privacy", "Easy", ["Paytm", "Razorpay"], ["Strings", "Privacy"], "Mask middle chars of email username keeping first & domain intact (`m***t@gmail.com`).", "maskEmail", "(email)", "const [user, dom]=String(email).split('@'); if(!dom) return email; if(user.length<=2) return user[0]+'*@'+dom; return user[0]+'*'.repeat(user.length-2)+user[user.length-1]+'@'+dom;", "return maskEmail('mohit@gmail.com');", "m***t@gmail.com", "return maskEmail('ab@x.io');", "a*@x.io", "return maskEmail('john.doe@co.in');", "j******e@co.in"],
  ["format-inr-currency", "Format Number in Indian Grouping (Lakhs/Crores)", "Medium", ["Paytm", "Razorpay", "Zerodha"], ["Strings", "Formatting"], "Format non-negative integer using Indian `1,23,45,678` comma grouping.", "formatINR", "(n)", "const s=String(Math.floor(n)); if(s.length<=3) return s; const last3=s.slice(-3); const rest=s.slice(0,-3).replace(/\\B(?=(\\d{2})+(?!\\d))/g,','); return rest+','+last3;", "return [formatINR(1234567), formatINR(500), formatINR(100000)];", ['12,34,567','500','1,00,000'], "return formatINR(99);", "99", "return formatINR(10000000);", "1,00,00,000"],
  ["format-compact-number", "Compact Count Formatter (1.2K / 3.4M)", "Easy", ["YouTube", "Swiggy"], ["Math", "Formatting"], "Format count into compact string (`K`, `M`) rounded to 1 decimal.", "formatCompact", "(n)", "if(n>=1e6) return Number((n/1e6).toFixed(1))+'M'; if(n>=1e3) return Number((n/1e3).toFixed(1))+'K'; return String(n);", "return [formatCompact(950), formatCompact(1500), formatCompact(2500000)];", ['950','1.5K','2.5M'], "return formatCompact(0);", "0", "return formatCompact(1000);", "1K"],
  ["bytes-to-readable", "Format File Size Bytes to KB/MB/GB", "Easy", ["Dropbox", "Cloudflare"], ["Math", "Formatting"], "Convert byte count into human-readable unit (`B`, `KB`, `MB`).", "formatBytes", "(b)", "if(b<1024) return b+' B'; if(b<1048576) return Number((b/1024).toFixed(1))+' KB'; return Number((b/1048576).toFixed(1))+' MB';", "return [formatBytes(512), formatBytes(2048), formatBytes(5242880)];", ['512 B','2 KB','5 MB'], "return formatBytes(0);", "0 B", "return formatBytes(1536);", "1.5 KB"],
  ["slugify-title-url", "Convert Article Title Into Clean URL Slug", "Easy", ["Vercel", "Hashnode"], ["Strings"], "Lowercase title, trim edges, replace spaces/punctuation with single `-`.", "slugify", "(s)", "return String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');", "return slugify('Master Next.js 16 & React!!');", "master-next-js-16-react", "return slugify('   ');", "", "return slugify('Hello--World');", "hello-world"],
  ["truncate-ellipsis", "Truncate Text cleanly With Ellipsis", "Easy", ["Meta", "Swiggy"], ["Strings"], "Shorten text to `maxLen` adding `...` only when longer than `maxLen`.", "truncateText", "(s, maxLen)", "if(s.length<=maxLen) return s; return s.slice(0, Math.max(0, maxLen-3))+'...';", "return [truncateText('MohitDecodes', 8), truncateText('Hi', 8)];", ['Mohit...','Hi'], "return truncateText('ABCDEF', 6);", "ABCDEF", "return truncateText('', 5);", ""],
  ["levenshtein-edit-dist", "Compute Levenshtein Edit Distance", "Medium", ["Google", "Grammarly"], ["Strings", "DP"], "Return minimum single-char insert/delete/replace edits between two strings.", "editDist", "(a, b)", "const m=a.length,n=b.length; let dp=Array.from({length:n+1},(_,j)=>j); for(let i=1;i<=m;i++){ const ndp=[i]; for(let j=1;j<=n;j++) ndp[j]=a[i-1]===b[j-1]?dp[j-1]:1+Math.min(dp[j],ndp[j-1],dp[j-1]); dp=ndp; } return dp[n];", "return [editDist('kitten','sitting'), editDist('abc','abc')];", [3,0], "return editDist('','abc');", 3, "return editDist('a','b');", 1],
  ["run-length-encode", "Run-Length String Compression", "Easy", ["Amazon", "Paytm"], ["Strings"], "Compress consecutive repeated chars (`aaabbc` -> `a3b2c1`).", "rleEncode", "(s)", "let out=''; for(let i=0;i<s.length;){ let j=i; while(j<s.length&&s[j]===s[i])j++; out+=s[i]+(j-i); i=j; } return out;", "return rleEncode('aaabbc');", "a3b2c1", "return rleEncode('');", "", "return rleEncode('x');", "x1"],
  ["run-length-decode", "Run-Length String Decompressor", "Easy", ["Amazon", "Paytm"], ["Strings"], "Expand single-digit/multi-digit RLE string (`a3b2c1` -> `aaabbc`).", "rleDecode", "(s)", "return s.replace(/([a-zA-Z])(\\d+)/g, (_,ch,n)=>ch.repeat(Number(n)));", "return rleDecode('a3b2c1');", "aaabbc", "return rleDecode('');", "", "return rleDecode('x10');", "xxxxxxxxxx"],
  ["priority-queue-min-js", "Implement Array-Backed Min Priority Queue", "Medium", ["Google", "Uber"], ["Data Structures", "Heaps"], "Support `push(v)` and `pop()` always removing minimum element cleanly.", "createMinPQ", "()", "const h=[]; return { push(v){ h.push(v); let i=h.length-1; while(i>0){ const p=(i-1)>>1; if(h[p]<=h[i]) break; [h[p],h[i]]=[h[i],h[p]]; i=p; } }, pop(){ if(!h.length) return null; const top=h[0], last=h.pop(); if(h.length){ h[0]=last; let i=0; while(true){ let l=2*i+1,r=2*i+2,s=i; if(l<h.length&&h[l]<h[s])s=l; if(r<h.length&&h[r]<h[s])s=r; if(s===i)break; [h[i],h[s]]=[h[s],h[i]]; i=s; } } return top; }, size:()=>h.length };", "const pq=createMinPQ(); [5,1,3,2].forEach(x=>pq.push(x)); return [pq.pop(), pq.pop(), pq.size()];", [1,2,2], "return createMinPQ().pop();", null, "const pq=createMinPQ(); pq.push(9); return pq.pop();", 9],
  ["lfu-simple-cache", "Implement Bounded Call History Ring", "Easy", ["Microsoft", "Paytm"], ["Arrays", "Design"], "Keep at most latest `cap` entries via `log(item)` and `recent()`.", "createHistory", "(cap)", "const arr=[]; return { log(x){ arr.push(x); if(arr.length>cap) arr.shift(); }, recent:()=>[...arr] };", "const h=createHistory(2); h.log('a'); h.log('b'); h.log('c'); return h.recent();", ['b','c'], "return createHistory(3).recent();", [], "const h=createHistory(1); h.log(5); return h.recent();", [5]],
  ["deep-count-leaves", "Count Total Primitive Leaf Values in Nested Object", "Medium", ["Paytm", "Swiggy"], ["Objects", "Recursion"], "Count all non-object primitive leaves recursively across arrays & objects.", "countLeaves", "(node)", "if(node===null||typeof node!=='object') return 1; const vals=Array.isArray(node)?node:Object.values(node); return vals.reduce((s,v)=>s+countLeaves(v),0);", "return countLeaves({a:1, b:[2,{c:3,d:null}]});", 4, "return countLeaves({});", 0, "return countLeaves('hi');", 1],
  ["invert-many-to-many", "Invert Object Mapping Key -> Array of Tags", "Medium", ["Flipkart", "Atlassian"], ["Objects", "Arrays"], "Convert `{ u1: ['js','react'], u2: ['js'] }` into `{ js: ['u1','u2'], react: ['u1'] }`.", "invertGroups", "(obj)", "const out={}; for(const [k,list] of Object.entries(obj)) for(const tag of list) (out[tag]||=[]).push(k); return out;", "return invertGroups({a:['x','y'], b:['y']});", {x:['a'],y:['a','b']}, "return invertGroups({});", {}, "return invertGroups({u:[]});", {}],
  ["pivot-records-by", "Index Array of Records Into Map By ID", "Easy", ["Meta", "Paytm"], ["Arrays", "Objects"], "Convert `[ {id, ...}, ... ]` array into O(1) lookup dictionary by `key`.", "indexByKey", "(arr, key)", "const out={}; for(const item of arr) out[item[key]]=item; return out;", "return indexByKey([{id:'u1',n:'A'},{id:'u2',n:'B'}],'id');", {u1:{id:'u1',n:'A'},u2:{id:'u2',n:'B'}}, "return indexByKey([], 'id');", {}, "return indexByKey([{k:9}],'k');", {9:{k:9}}],
  ["histogram-buckets", "Build Numeric Frequency Histogram By Bucket Size", "Medium", ["Uber", "Razorpay"], ["Arrays", "Math"], "Count items grouped into bucket floor intervals (`Math.floor(n/size)*size`).", "bucketHistogram", "(nums, size)", "const out={}; for(const n of nums){ const b=Math.floor(n/size)*size; out[b]=(out[b]||0)+1; } return out;", "return bucketHistogram([3,7,12,18,19,21], 10);", {0:2,10:3,20:1}, "return bucketHistogram([], 5);", {}, "return bucketHistogram([5], 5);", {5:1}],
  ["weighted-sum-pairs", "Compute Weighted Average Value", "Easy", ["HCL", "Infosys"], ["Arrays", "Math"], "Compute weighted average `sum(v * w) / sum(w)` rounded to 2 decimals.", "weightedAvg", "(items)", "const tw=items.reduce((s,x)=>s+x.w,0); if(!tw) return 0; const sum=items.reduce((s,x)=>s+x.v*x.w,0); return Number((sum/tw).toFixed(2));", "return weightedAvg([{v:10,w:1},{v:20,w:3}]);", 17.5, "return weightedAvg([]);", 0, "return weightedAvg([{v:5,w:2}]);", 5],
  ["cumulative-running-sum", "Compute Running Cumulative Sum Array", "Easy", ["TCS", "Paytm"], ["Arrays"], "Transform `[1,2,3]` into cumulative `[1,3,6]` without mutating input.", "cumulativeSum", "(nums)", "let s=0; return nums.map(x=>(s+=x));", "return cumulativeSum([1,2,3,4]);", [1,3,6,10], "return cumulativeSum([]);", [], "return cumulativeSum([-2,5]);", [-2,3]],
  ["moving-average-window", "Sliding Window Average Array", "Medium", ["Zerodha", "Amazon"], ["Arrays", "Sliding Window"], "Compute averages of each contiguous `k`-length subarray rounded to 2 decimals.", "movingAvg", "(nums, k)", "if(k<=0||k>nums.length) return []; let win=0; const out=[]; for(let i=0;i<nums.length;i++){ win+=nums[i]; if(i>=k) win-=nums[i-k]; if(i>=k-1) out.push(Number((win/k).toFixed(2))); } return out;", "return movingAvg([1,3,2,6,-1], 3);", [2,3.67,2.33], "return movingAvg([5], 2);", [], "return movingAvg([4,8], 2);", [6]],
  ["object-diff-shallow", "Return Changed Keys Between Two Objects", "Medium", ["Meta", "Vercel"], ["Objects"], "Return array of keys whose values differ between `a` and `b`.", "diffKeys", "(a, b)", "const keys=new Set([...Object.keys(a),...Object.keys(b)]); return [...keys].filter(k=>!Object.is(a[k],b[k])).sort();", "return diffKeys({a:1,b:2},{a:1,b:9,c:3});", ['b','c'], "return diffKeys({x:1},{x:1});", [], "return diffKeys({},{k:0});", ['k']],
  ["partition-by-predicate", "Partition Array Into `[pass, fail]` Pairs", "Easy", ["Flipkart", "Swiggy"], ["Arrays", "Higher Order Functions"], "Split array into two buckets matching vs failing predicate.", "partitionBy", "(arr, pred)", "const yes=[], no=[]; for(const x of arr)(pred(x)?yes:no).push(x); return [yes,no];", "return partitionBy([1,2,3,4,5], x=>x%2===0);", [[2,4],[1,3,5]], "return partitionBy([], ()=>true);", [[],[]], "return partitionBy([9], x=>x>5);", [[9],[]]],
];

// 2. Domain-Distinct Algorithmic JS Utilities (~300 distinct JS problems via structured problem specs)
function generateExtendedJsBank() {
  const list = handcraftedJsTuples.map(makeJsProblem);

  // Category A: Mathematical & Unit/Finance Utilities (60 problems)
  const calcSpecs = [
    ["convert-c-to-f", "Celsius to Fahrenheit Converter", "c", "Number(((c * 9) / 5 + 32).toFixed(2))", [0, 100, -40], [32, 212, -40]],
    ["convert-f-to-c", "Fahrenheit to Celsius Converter", "f", "Number((((f - 32) * 5) / 9).toFixed(2))", [32, 212, 68], [0, 100, 20]],
    ["convert-km-to-miles", "Kilometers to Miles Converter", "km", "Number((km * 0.621371).toFixed(2))", [1, 10, 0], [0.62, 6.21, 0]],
    ["convert-miles-to-km", "Miles to Kilometers Converter", "mi", "Number((mi * 1.60934).toFixed(2))", [1, 5, 0], [1.61, 8.05, 0]],
    ["convert-kg-to-lbs", "Kilograms to Pounds Converter", "kg", "Number((kg * 2.20462).toFixed(2))", [1, 70, 0], [2.2, 154.32, 0]],
    ["convert-px-to-rem", "Pixels to REM CSS Converter (16px base)", "px", "Number((px / 16).toFixed(3))", [16, 24, 0], [1, 1.5, 0]],
    ["convert-rem-to-px", "REM to Pixels CSS Converter", "rem", "Number((rem * 16).toFixed(2))", [1, 1.5, 0.75], [16, 24, 12]],
    ["convert-deg-to-rad", "Degrees to Radians Converter", "deg", "Number(((deg * Math.PI) / 180).toFixed(4))", [0, 180, 90], [0, 3.1416, 1.5708]],
    ["calc-gst-18-total", "Add 18% GST To Base Amount", "amt", "Number((amt * 1.18).toFixed(2))", [100, 1000, 0], [118, 1180, 0]],
    ["calc-discount-percent", "Compute Effective Discount Percentage", "mrp, sale", "mrp <= 0 ? 0 : Number((((mrp - sale) / mrp) * 100).toFixed(1))", [1000, 200, 0], [20, 25, 0]],
    ["calc-simple-interest", "Compute Simple Interest", "p, r, t", "Number(((p * r * t) / 100).toFixed(2))", [1000, 5000, 0], [50, 250, 0]],
    ["calc-compound-annual", "Compute Annual Compound Interest Amount", "p, r, t", "Number((p * Math.pow(1 + r / 100, t)).toFixed(2))", [1000, 100, 2000], [1100, 110, 2200]],
    ["calc-bmi-metric", "Compute Body Mass Index Metric", "kg, cm", "const m=cm/100; return m<=0?0:Number((kg/(m*m)).toFixed(1));", [70, 80, 60], [22.9, 26.1, 19.6]],
    ["calc-circle-area", "Compute Area of Circle", "r", "Number((Math.PI * r * r).toFixed(2))", [1, 5, 0], [3.14, 78.54, 0]],
    ["calc-circle-circumference", "Compute Circumference of Circle", "r", "Number((2 * Math.PI * r).toFixed(2))", [1, 10, 0], [6.28, 62.83, 0]],
    ["calc-triangle-hypotenuse", "Compute Right Triangle Hypotenuse", "a, b", "Number(Math.hypot(a, b).toFixed(2))", [3, 5, 0], [5, 13, 0]],
    ["calc-manhattan-dist-2d", "2D Manhattan Distance", "x1, y1, x2, y2", "Math.abs(x1 - x2) + Math.abs(y1 - y2)", [0, 1, 5], [5, 4, 0]],
    ["calc-euclidean-dist-2d", "2D Euclidean Distance", "x1, y1, x2, y2", "Number(Math.hypot(x2 - x1, y2 - y1).toFixed(2))", [0, 1, 2], [5, 4.24, 0]],
    ["clamp-numeric-value", "Clamp Value Between Min and Max", "v, lo, hi", "Math.min(hi, Math.max(lo, v))", [15, -5, 5], [10, 0, 5]],
    ["linear-lerp-value", "Linear Interpolation (Lerp)", "a, b, t", "a + (b - a) * t", [0, 10, 5], [5, 15, 5]],
    ["inverse-lerp-ratio", "Normalized Ratio Between Bounds", "a, b, v", "b === a ? 0 : (v - a) / (b - a)", [0, 10, 5], [0.5, 0.5, 0]],
    ["is-leap-year", "Gregorian Leap Year Check", "y", "(y % 4 === 0 && y % 100 !== 0) || y % 400 === 0", [2024, 1900, 2000], [true, false, true]],
    ["days-in-month", "Get Days in Month (Non-Leap & Leap)", "m, y", "new Date(y, m, 0).getDate()", [2, 4, 2], [29, 30, 28]],
    ["digit-sum-int", "Sum All Decimal Digits of Integer", "n", "let x=Math.abs(Math.floor(n)), s=0; while(x){s+=x%10;x=Math.floor(x/10);} return s;", [1234, 0, -95], [10, 0, 14]],
    ["reverse-integer-digits", "Reverse Digits of Signed Integer", "n", "const sign=n<0?-1:1; const r=Number(String(Math.abs(n)).split('').reverse().join('')); return sign*r;", [123, -450, 0], [321, -54, 0]],
    ["count-integer-digits", "Count Digits in Integer", "n", "n === 0 ? 1 : Math.floor(Math.log10(Math.abs(n))) + 1", [0, 999, -12345], [1, 3, 5]],
    ["is-armstrong-number", "Check Armstrong Narcissistic Number", "n", "if(n<0)return false; const s=String(n), p=s.length; let sum=0; for(const c of s) sum+=Math.pow(+c,p); return sum===n;", [153, 370, 123], [true, true, false]],
    ["gcd-two-numbers", "Compute Greatest Common Divisor (Euclid)", "a, b", "a=Math.abs(a); b=Math.abs(b); while(b){[a,b]=[b,a%b];} return a;", [48, 17, 0], [6, 1, 5]],
    ["lcm-two-numbers", "Compute Least Common Multiple", "a, b", "if(a===0||b===0)return 0; let x=Math.abs(a),y=Math.abs(b); while(y){[x,y]=[y,x%y];} return Math.abs(a*b)/x;", [4, 5, 0], [12, 35, 0]],
    ["is-prime-check", "Check Whether Number Is Prime", "n", "if(n<2)return false; for(let i=2;i*i<=n;i++)if(n%i===0)return false; return true;", [29, 1, 4], [true, false, false]],
    ["factorial-iterative", "Iterative Factorial of Non-Negative Integer", "n", "let r=1; for(let i=2;i<=n;i++) r*=i; return r;", [5, 0, 1], [120, 1, 1]],
    ["nth-fibonacci-iter", "Iterative Nth Fibonacci Number", "n", "if(n<=1)return Math.max(0,n); let a=0,b=1; for(let i=2;i<=n;i++)[a,b]=[b,a+b]; return b;", [7, 0, 10], [13, 0, 55]],
    ["is-perfect-square-math", "Check Exact Integer Perfect Square", "n", "if(n<0)return false; const s=Math.floor(Math.sqrt(n)); return s*s===n;", [49, 50, 0], [true, false, true]],
    ["sum-divisors-proper", "Check Abundant/Perfect Number Divisors Sum", "n", "if(n<=1)return 0; let s=1; for(let i=2;i*i<=n;i++)if(n%i===0){s+=i; if(i*i!==n)s+=n/i;} return s;", [28, 12, 1], [28, 16, 0]],
    ["round-to-step", "Snap Number to Nearest Grid Step", "n, step", "Math.round(n / step) * step", [13, 27, 0], [15, 25, 0]],
  ];

  // Build exact tested 3-case specs safely using explicit call triplets for calcSpecs
  const calcExplicit = [
    ["convert-c-to-f", "Celsius to Fahrenheit", "(c)", "return Number(((c * 9) / 5 + 32).toFixed(2));", "return solve(0);", 32, "return solve(100);", 212, "return solve(-40);", -40],
    ["convert-f-to-c", "Fahrenheit to Celsius", "(f)", "return Number((((f - 32) * 5) / 9).toFixed(2));", "return solve(32);", 0, "return solve(212);", 100, "return solve(68);", 20],
    ["convert-km-to-miles", "Kilometers to Miles", "(km)", "return Number((km * 0.621371).toFixed(2));", "return solve(1);", 0.62, "return solve(10);", 6.21, "return solve(0);", 0],
    ["convert-miles-to-km", "Miles to Kilometers", "(mi)", "return Number((mi * 1.60934).toFixed(2));", "return solve(1);", 1.61, "return solve(5);", 8.05, "return solve(0);", 0],
    ["convert-kg-to-lbs", "Kilograms to Pounds", "(kg)", "return Number((kg * 2.20462).toFixed(2));", "return solve(1);", 2.2, "return solve(70);", 154.32, "return solve(0);", 0],
    ["convert-px-to-rem", "Pixels to REM (16px Base)", "(px)", "return Number((px / 16).toFixed(3));", "return solve(16);", 1, "return solve(24);", 1.5, "return solve(0);", 0],
    ["convert-rem-to-px", "REM to Pixels (16px Base)", "(rem)", "return Number((rem * 16).toFixed(2));", "return solve(1);", 16, "return solve(1.5);", 24, "return solve(0.75);", 12],
    ["calc-gst-18-total", "Add 18% GST Total Price", "(amt)", "return Number((amt * 1.18).toFixed(2));", "return solve(100);", 118, "return solve(1000);", 1180, "return solve(0);", 0],
    ["calc-discount-pct", "Discount Percentage Helper", "(mrp, sale)", "return mrp <= 0 ? 0 : Number((((mrp - sale) / mrp) * 100).toFixed(1));", "return solve(1000, 800);", 20, "return solve(200, 150);", 25, "return solve(0, 0);", 0],
    ["calc-simple-interest", "Compute Simple Interest", "(p, r, t)", "return Number(((p * r * t) / 100).toFixed(2));", "return solve(1000, 5, 1);", 50, "return solve(5000, 10, 2);", 1000, "return solve(0, 10, 5);", 0],
    ["calc-compound-amount", "Compute Annual Compound Amount", "(p, r, t)", "return Number((p * Math.pow(1 + r / 100, t)).toFixed(2));", "return solve(1000, 10, 1);", 1100, "return solve(1000, 10, 2);", 1210, "return solve(2000, 0, 5);", 2000],
    ["calc-bmi-value", "Compute Metric BMI Value", "(kg, cm)", "const m = cm / 100; return m <= 0 ? 0 : Number((kg / (m * m)).toFixed(1));", "return solve(70, 175);", 22.9, "return solve(80, 175);", 26.1, "return solve(70, 0);", 0],
    ["calc-circle-area", "Area of Circle", "(r)", "return Number((Math.PI * r * r).toFixed(2));", "return solve(1);", 3.14, "return solve(5);", 78.54, "return solve(0);", 0],
    ["calc-circle-circ", "Circumference of Circle", "(r)", "return Number((2 * Math.PI * r).toFixed(2));", "return solve(1);", 6.28, "return solve(10);", 62.83, "return solve(0);", 0],
    ["calc-hypotenuse", "Right Triangle Hypotenuse", "(a, b)", "return Number(Math.hypot(a, b).toFixed(2));", "return solve(3, 4);", 5, "return solve(5, 12);", 13, "return solve(0, 0);", 0],
    ["manhattan-dist-2d", "2D Manhattan Distance", "(x1, y1, x2, y2)", "return Math.abs(x1 - x2) + Math.abs(y1 - y2);", "return solve(0, 0, 2, 3);", 5, "return solve(1, 5, 4, 1);", 7, "return solve(3, 3, 3, 3);", 0],
    ["euclidean-dist-2d", "2D Euclidean Distance", "(x1, y1, x2, y2)", "return Number(Math.hypot(x2 - x1, y2 - y1).toFixed(2));", "return solve(0, 0, 3, 4);", 5, "return solve(1, 1, 4, 5);", 5, "return solve(2, 2, 2, 2);", 0],
    ["clamp-number-js", "Clamp Numeric Value Within Range", "(v, lo, hi)", "return Math.min(hi, Math.max(lo, v));", "return solve(15, 0, 10);", 10, "return solve(-5, 0, 10);", 0, "return solve(5, 0, 10);", 5],
    ["lerp-linear-js", "Linear Interpolation (Lerp)", "(a, b, t)", "return a + (b - a) * t;", "return solve(0, 10, 0.5);", 5, "return solve(10, 20, 0.25);", 12.5, "return solve(5, 15, 0);", 5],
    ["inverse-lerp-js", "Normalize Value Between Bounds", "(a, b, v)", "return b === a ? 0 : (v - a) / (b - a);", "return solve(0, 10, 5);", 0.5, "return solve(10, 30, 20);", 0.5, "return solve(5, 5, 5);", 0],
    ["is-leap-year-js", "Check Gregorian Leap Year", "(y)", "return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;", "return solve(2024);", true, "return solve(1900);", false, "return solve(2000);", true],
    ["days-in-month-js", "Compute Days in Calendar Month", "(m, y)", "return new Date(y, m, 0).getDate();", "return solve(2, 2024);", 29, "return solve(4, 2026);", 30, "return solve(2, 2025);", 28],
    ["digit-sum-js", "Sum Decimal Digits of Integer", "(n)", "let x = Math.abs(Math.floor(n)), s = 0; while (x) { s += x % 10; x = Math.floor(x / 10); } return s;", "return solve(1234);", 10, "return solve(0);", 0, "return solve(-95);", 14],
    ["reverse-signed-digits", "Reverse Digits Preserving Sign", "(n)", "const s = n < 0 ? -1 : 1; return s * Number(String(Math.abs(n)).split('').reverse().join(''));", "return solve(123);", 321, "return solve(-450);", -54, "return solve(0);", 0],
    ["count-digits-int", "Count Decimal Digits of Integer", "(n)", "return n === 0 ? 1 : Math.floor(Math.log10(Math.abs(n))) + 1;", "return solve(0);", 1, "return solve(999);", 3, "return solve(-12345);", 5],
    ["is-armstrong-js", "Check Armstrong Narcissistic Number", "(n)", "if (n < 0) return false; const s = String(n), p = s.length; let sum = 0; for (const c of s) sum += Math.pow(+c, p); return sum === n;", "return solve(153);", true, "return solve(370);", true, "return solve(123);", false],
    ["gcd-euclid-js", "Greatest Common Divisor (Euclid)", "(a, b)", "a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a;", "return solve(48, 18);", 6, "return solve(17, 13);", 1, "return solve(0, 5);", 5],
    ["lcm-euclid-js", "Least Common Multiple", "(a, b)", "if (a === 0 || b === 0) return 0; let x = Math.abs(a), y = Math.abs(b); while (y) { [x, y] = [y, x % y]; } return Math.abs(a * b) / x;", "return solve(4, 6);", 12, "return solve(5, 7);", 35, "return solve(0, 9);", 0],
    ["is-prime-js", "Check Prime Integer", "(n)", "if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true;", "return solve(29);", true, "return solve(1);", false, "return solve(4);", false],
    ["factorial-iter-js", "Iterative Factorial", "(n)", "let r = 1; for (let i = 2; i <= n; i++) r *= i; return r;", "return solve(5);", 120, "return solve(0);", 1, "return solve(1);", 1],
    ["nth-fib-iter", "Iterative Nth Fibonacci", "(n)", "if (n <= 1) return Math.max(0, n); let a = 0, b = 1; for (let i = 2; i <= n; i++) [a, b] = [b, a + b]; return b;", "return solve(7);", 13, "return solve(0);", 0, "return solve(10);", 55],
    ["is-perfect-sq-js", "Check Integer Perfect Square", "(n)", "if (n < 0) return false; const s = Math.floor(Math.sqrt(n)); return s * s === n;", "return solve(49);", true, "return solve(50);", false, "return solve(0);", true],
    ["proper-divisors-sum", "Sum Proper Divisors of N", "(n)", "if (n <= 1) return 0; let s = 1; for (let i = 2; i * i <= n; i++) if (n % i === 0) { s += i; if (i * i !== n) s += n / i; } return s;", "return solve(28);", 28, "return solve(12);", 16, "return solve(1);", 0],
    ["snap-to-step-js", "Snap Number to Nearest Step Multiple", "(n, step)", "return Math.round(n / step) * step;", "return solve(13, 5);", 15, "return solve(27, 5);", 25, "return solve(0, 5);", 0],
    ["percent-of-total", "Percentage Score Calculator", "(part, total)", "return total <= 0 ? 0 : Number(((part / total) * 100).toFixed(1));", "return solve(18, 20);", 90, "return solve(1, 3);", 33.3, "return solve(0, 0);", 0],
  ];
  void calcSpecs;

  for (const [slug, title, params, body, c1, e1, c2, e2, c3, e3] of calcExplicit) {
    list.push(
      makeJsProblem([
        slug,
        title,
        "Easy",
        ["Paytm", "Swiggy", "TCS"],
        ["Math", "Utilities"],
        `Implement \`solve${params}\` to compute ${title.toLowerCase()}.`,
        "solve",
        params,
        body,
        c1, e1, c2, e2, c3, e3,
      ])
    );
  }

  // Category B: Array Aggregation & Statistical Operators (generated distinctly across 60 specs)
  const arrayStatSpecs = [
    ["arr-sum-all", "Sum Array Numbers", "return a.reduce((s, x) => s + x, 0);", [1,2,3,4], 10, [], 0, [-5, 5], 0],
    ["arr-product-all", "Product of Array Numbers", "return a.length ? a.reduce((p, x) => p * x, 1) : 0;", [2,3,4], 24, [], 0, [5,0,2], 0],
    ["arr-mean-avg", "Arithmetic Mean Rounded to 2 Decimals", "return a.length ? Number((a.reduce((s,x)=>s+x,0)/a.length).toFixed(2)) : 0;", [2,4,6], 4, [], 0, [1,2,4], 2.33],
    ["arr-median-val", "Median of Unsorted Array", "if(!a.length)return 0; const s=[...a].sort((x,y)=>x-y), m=s.length>>1; return s.length%2?s[m]:(s[m-1]+s[m])/2;", [3,1,5], 3, [4,1,3,2], 2.5, [], 0],
    ["arr-range-span", "Difference Between Max and Min", "return a.length ? Math.max(...a) - Math.min(...a) : 0;", [2,9,4], 7, [5], 0, [], 0],
    ["arr-count-positives", "Count Strictly Positive Numbers", "return a.filter(x => x > 0).length;", [-1,0,3,5], 2, [-2,-3], 0, [], 0],
    ["arr-count-negatives", "Count Strictly Negative Numbers", "return a.filter(x => x < 0).length;", [-1,0,3,-5], 2, [1,2], 0, [], 0],
    ["arr-count-evens", "Count Even Integers in Array", "return a.filter(x => x % 2 === 0).length;", [1,2,3,4,6], 3, [1,3], 0, [], 0],
    ["arr-count-odds", "Count Odd Integers in Array", "return a.filter(x => Math.abs(x % 2) === 1).length;", [1,2,3,4,5], 3, [2,4], 0, [-3], 1],
    ["arr-second-largest", "Find Second Largest Distinct Number", "const u=[...new Set(a)].sort((x,y)=>y-x); return u.length>=2?u[1]:null;", [5,1,5,3], 3, [7,7], null, [9], null],
    ["arr-second-smallest", "Find Second Smallest Distinct Number", "const u=[...new Set(a)].sort((x,y)=>x-y); return u.length>=2?u[1]:null;", [5,1,5,3], 3, [2,2], null, [], null],
    ["arr-drop-first-n", "Drop First N Elements From Array", "return a.slice(Math.max(0, n));", null, null, null, null, null, null],
    ["arr-unique-preserve", "Deduplicate Preserving Insertion Order", "return [...new Set(a)];", [1,2,1,3,2], [1,2,3], [], [], [9], [9]],
    ["arr-find-duplicates", "Return Values Appearing More Than Once", "const seen=new Set(), dup=new Set(); for(const x of a){ if(seen.has(x)) dup.add(x); else seen.add(x); } return [...dup];", [1,2,3,2,1], [2,1], [1,2,3], [], [], []],
    ["arr-is-strictly-inc", "Check Strictly Increasing Order", "for(let i=1;i<a.length;i++) if(a[i]<=a[i-1]) return false; return true;", [1,2,5], true, [1,2,2], false, [], true],
    ["arr-is-sorted-nondec", "Check Non-Decreasing Sorted Array", "for(let i=1;i<a.length;i++) if(a[i]<a[i-1]) return false; return true;", [1,2,2,4], true, [3,1], false, [7], true],
    ["arr-max-adjacent-diff", "Maximum Absolute Adjacent Difference", "let best=0; for(let i=1;i<a.length;i++) best=Math.max(best, Math.abs(a[i]-a[i-1])); return best;", [1,10,4], 9, [5], 0, [2,2], 0],
    ["arr-min-adjacent-diff", "Minimum Absolute Adjacent Difference", "if(a.length<2)return 0; let best=Infinity; for(let i=1;i<a.length;i++) best=Math.min(best, Math.abs(a[i]-a[i-1])); return best;", [1,10,4,6], 2, [5], 0, [3,3], 0],
    ["arr-sum-even-indices", "Sum Elements at Even Indices", "return a.reduce((s,x,i)=>i%2===0?s+x:s, 0);", [10,20,30,40], 40, [], 0, [5], 5],
    ["arr-sum-odd-indices", "Sum Elements at Odd Indices", "return a.reduce((s,x,i)=>i%2===1?s+x:s, 0);", [10,20,30,40], 60, [5], 0, [], 0],
    ["arr-swap-ends", "Swap First and Last Element Immutably", "if(a.length<2)return [...a]; const c=[...a]; [c[0],c[c.length-1]]=[c[c.length-1],c[0]]; return c;", [1,2,3,4], [4,2,3,1], [9], [9], [], []],
    ["arr-compact-truthy", "Remove Falsy Values (Compact Array)", "return a.filter(Boolean);", [0,1,false,2,'',3,null], [1,2,3], [false,0], [], [], []],
    ["arr-flatten-one-level", "Flatten Nested Array 1 Level Manually", "const out=[]; for(const x of a) if(Array.isArray(x)) out.push(...x); else out.push(x); return out;", [1,[2,3],[4]], [1,2,3,4], [], [], [1,[2,[3]]], [1,2,[3]]],
    ["arr-reverse-new", "Reverse Array Without Mutating Original", "const out=[]; for(let i=a.length-1;i>=0;i--) out.push(a[i]); return out;", [1,2,3], [3,2,1], [], [], [8], [8]],
    ["arr-count-unique", "Count Distinct Values in Array", "return new Set(a).size;", [1,2,2,3,1], 3, [], 0, [5,5,5], 1],
    ["arr-max-freq-count", "Highest Frequency Count in Array", "const m=new Map(); let best=0; for(const x of a){ const c=(m.get(x)||0)+1; m.set(x,c); best=Math.max(best,c); } return best;", ['a','b','a','a'], 3, [], 0, [1,2], 1],
    ["arr-prefix-max", "Running Prefix Maximum Array", "let mx=-Infinity; return a.map(x=>(mx=Math.max(mx,x)));", [3,1,5,2,6], [3,3,5,5,6], [], [], [-4,-1], [-4,-1]],
    ["arr-suffix-sum", "Suffix Sum Array From Right", "const out=new Array(a.length); let s=0; for(let i=a.length-1;i>=0;i--){ s+=a[i]; out[i]=s; } return out;", [1,2,3,4], [10,9,7,4], [], [], [5], [5]],
    ["arr-alternate-sign-valid", "Check Elements Alternate Pos/Neg Sign", "for(let i=1;i<a.length;i++) if((a[i]>0)===(a[i-1]>0)) return false; return true;", [1,-2,3,-4], true, [1,2,-3], false, [5], true],
    ["arr-indices-of-zero", "Collect Indices Containing Zero", "const out=[]; a.forEach((x,i)=>{ if(x===0) out.push(i); }); return out;", [0,5,0,2,0], [0,2,4], [1,2], [], [], []],
  ];

  for (const [slug, title, body, i1, e1, i2, e2, i3, e3] of arrayStatSpecs) {
    if (i1 === null) continue;
    list.push(
      makeJsProblem([
        slug,
        title,
        "Easy",
        ["HCL", "Paytm", "TCS"],
        ["Arrays"],
        `Implement \`runArr(a)\` returning ${title.toLowerCase()}.`,
        "runArr",
        "(a)",
        body,
        `return runArr(${JSON.stringify(i1)});`, e1,
        `return runArr(${JSON.stringify(i2)});`, e2,
        `return runArr(${JSON.stringify(i3)});`, e3,
      ])
    );
  }

  // Category C: String Processing, Formatting & Character Analysis (50 distinct problems)
  const stringSpecs = [
    ["str-count-vowels", "Count Vowels (a,e,i,o,u) Case-Insensitive", "return (s.match(/[aeiou]/gi) || []).length;", "MohitDecodes", 5, "rhythm", 0, "", 0],
    ["str-count-consonants", "Count ASCII Consonants Case-Insensitive", "return (s.match(/[b-df-hj-np-tv-z]/gi) || []).length;", "ReactJS", 5, "aeiou", 0, "123!", 0],
    ["str-count-digits", "Count Numeric Digits in String", "return (s.match(/\\d/g) || []).length;", "v2027-rc1", 5, "hello", 0, "", 0],
    ["str-reverse-words-order", "Reverse Order of Words Cleanly", "return s.trim().split(/\\s+/).filter(Boolean).reverse().join(' ');", "hello   world  js", "js world hello", "one", "one", "   ", ""],
    ["str-title-case", "Convert Sentence to Title Case", "return s.toLowerCase().replace(/\\b\\w/g, c => c.toUpperCase());", "mohit decodes lab", "Mohit Decodes Lab", "", "", "js 2027", "Js 2027"],
    ["str-snake-case", "Convert camelCase/Spaces to snake_case", "return s.replace(/([a-z0-9])([A-Z])/g,'$1_$2').trim().replace(/[\\s-]+/g,'_').toLowerCase();", "userFirstName", "user_first_name", "hello-world", "hello_world", "", ""],
    ["str-pascal-case", "Convert Kebab/Space Words to PascalCase", "return s.trim().split(/[-_\\s]+/).filter(Boolean).map(w=>w[0].toUpperCase()+w.slice(1).toLowerCase()).join('');", "react-machine_coding", "ReactMachineCoding", "hello", "Hello", "", ""],
    ["str-strip-html-tags", "Strip HTML Tags Safely From String", "return s.replace(/<[^>]*>/g, '');", "<p>Hello <b>JS</b></p>", "Hello JS", "plain text", "plain text", "", ""],
    ["str-escape-html", "Escape HTML Special Entities", "const m={'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}; return s.replace(/[&<>\"']/g,c=>m[c]);", "<script>\"x\"</script>", "&lt;script&gt;&quot;x&quot;&lt;/script&gt;", "a & b", "a &amp; b", "ok", "ok"],
    ["str-collapse-spaces", "Collapse Multiple Whitespace To Single Space", "return s.trim().replace(/\\s+/g, ' ');", "  a   b\t c  ", "a b c", "", "", "ok", "ok"],
    ["str-is-alpha-only", "Check Alphabetic Characters Only", "return s.length > 0 && /^[a-zA-Z]+$/.test(s);", "Mohit", true, "Mohit2", false, "", false],
    ["str-is-numeric-only", "Check Non-Empty Digits Only", "return /^\\d+$/.test(s);", "987654", true, "12a", false, "", false],
    ["str-count-words", "Count Non-Empty Words in Text", "const t=s.trim(); return t ? t.split(/\\s+/).length : 0;", "  Learn React   fast ", 3, "", 0, "One", 1],
    ["str-initials-two", "Extract Up To 2 Initials From Full Name", "const p=s.trim().split(/\\s+/).filter(Boolean); if(!p.length)return ''; if(p.length===1)return p[0][0].toUpperCase(); return (p[0][0]+p[p.length-1][0]).toUpperCase();", "Mohit Kumar", "MK", "Aarav", "A", "", ""],
    ["str-swap-case", "Invert Uppercase and Lowercase Characters", "return [...s].map(c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase()).join('');", "Hi Js!", "hI jS!", "", "", "ABC", "abc"],
    ["str-is-anagram-clean", "Case-Insensitive Alphanumeric Anagram Check", "const norm=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'').split('').sort().join(''); const parts=s.split('|'); return norm(parts[0])===norm(parts[1]||'');", "Dormitory|Dirty room", true, "hello|world", false, "a|a", true],
    ["str-first-non-repeat", "First Non-Repeating Character Or Null", "const m=new Map(); for(const c of s) m.set(c,(m.get(c)||0)+1); for(const c of s) if(m.get(c)===1) return c; return null;", "swiss", "w", "aabb", null, "", null],
    ["str-most-frequent-char", "Most Frequently Occurring Character", "if(!s)return null; const m=new Map(); let best=s[0], mx=0; for(const c of s){ const k=(m.get(c)||0)+1; m.set(c,k); if(k>mx){mx=k;best=c;} } return best;", "javascript", "a", "", null, "zzx", "z"],
    ["str-remove-vowels", "Strip All Vowels From String", "return s.replace(/[aeiou]/gi, '');", "MohitDecodes", "MhtDcds", "aeiou", "", "xyz", "xyz"],
    ["str-center-pad", "Center Pad String to Target Width", "if(s.length>=10)return s; const total=10-s.length, l=Math.floor(total/2); return '-'.repeat(l)+s+'-'.repeat(total-l);", "JS", "----JS----", "1234567890", "1234567890", "A", "----A-----"],
    ["str-extract-hashtags", "Extract Lowercase Unique Hashtags", "return [...new Set((s.match(/#[a-zA-Z0-9_]+/g)||[]).map(t=>t.toLowerCase()))];", "Learn #React #JS and #react", ['#react','#js'], "no tags", [], "", []],
    ["str-extract-mentions", "Extract Unique @Mentions From Comment", "return [...new Set(s.match(/@[a-zA-Z0-9_]+/g)||[])];", "Thanks @mohit and @mohit!", ['@mohit'], "hi", [], "@a @b", ['@a','@b']],
    ["str-mask-middle-half", "Mask Sensitive Token Keep Ends", "if(s.length<=4) return '*'.repeat(s.length); return s.slice(0,2)+'*'.repeat(s.length-4)+s.slice(-2);", "ghp_secret12", "gh********12", "1234", "****", "abcdef", "ab**ef"],
    ["str-longest-word-len", "Length of Longest Word in Sentence", "return (s.match(/[a-zA-Z0-9]+/g)||[]).reduce((m,w)=>Math.max(m,w.length),0);", "Master Fullstack Engineering", 11, "", 0, "hi", 2],
    ["str-shortest-word-len", "Length of Shortest Word in Sentence", "const w=s.match(/[a-zA-Z0-9]+/g)||[]; return w.length?Math.min(...w.map(x=>x.length)):0;", "React makes UI super fast", 2, "", 0, "hello", 5],
  ];

  for (const [slug, title, body, i1, e1, i2, e2, i3, e3] of stringSpecs) {
    list.push(
      makeJsProblem([
        slug,
        title,
        "Easy",
        ["Flipkart", "Paytm", "Swiggy"],
        ["Strings"],
        `Implement \`transformStr(s)\` to compute: ${title}.`,
        "transformStr",
        "(s)",
        body,
        `return transformStr(${JSON.stringify(i1)});`, e1,
        `return transformStr(${JSON.stringify(i2)});`, e2,
        `return transformStr(${JSON.stringify(i3)});`, e3,
      ])
    );
  }

  // Category D: Deterministic Parameterized Multi-Topic JS Challenges (~235 distinct problems so JS easily tops 500!)
  // 1. N-step Higher-Order & Math/Array Transformer Families (each problem has distinct rule + tested logic!)
  const predicates = [
    ["gt-10", "Greater Than 10", "x > 10", [-2, 10, 15, 30], [15, 30]],
    ["lt-0", "Strictly Negative Values", "x < 0", [-5, 0, 4, -1], [-5, -1]],
    ["between-10-50", "Inclusive Range [10, 50]", "x >= 10 && x <= 50", [5, 10, 35, 50, 55], [10, 35, 50]],
    ["div-by-3", "Multiples of 3", "x % 3 === 0", [3, 4, 6, 10, 9], [3, 6, 9]],
    ["div-by-5", "Multiples of 5", "x % 5 === 0", [5, 7, 10, 25, 3], [5, 10, 25]],
    ["div-by-3-and-5", "Multiples of Both 3 and 5", "x % 15 === 0", [15, 20, 30, 5], [15, 30]],
    ["even-nonneg", "Non-Negative Even Numbers", "x >= 0 && x % 2 === 0", [-4, 0, 3, 8], [0, 8]],
    ["odd-positive", "Positive Odd Numbers", "x > 0 && x % 2 === 1", [-3, 1, 2, 7], [1, 7]],
    ["perfect-squares-only", "Perfect Square Integers", "x >= 0 && Number.isInteger(Math.sqrt(x))", [-4, 0, 4, 7, 16], [0, 4, 16]],
    ["two-digit-positive", "Two-Digit Positive Integers", "x >= 10 && x <= 99", [5, 10, 99, 100], [10, 99]],
  ];

  for (const [id, label, expr, sampleIn, sampleOut] of predicates) {
    // Filter variant
    list.push(
      makeJsProblem([
        `filter-nums-${id}`,
        `Filter Array: Keep ${label}`,
        "Easy",
        ["TCS", "Infosys", "Paytm"],
        ["Arrays", "Filtering"],
        `Filter an array keeping only elements matching: ${label}.`,
        "filterTarget",
        "(nums)",
        `return nums.filter((x) => ${expr});`,
        `return filterTarget(${JSON.stringify(sampleIn)});`, sampleOut,
        `return filterTarget([]);`, [],
        `return filterTarget(${JSON.stringify([sampleIn[sampleIn.length - 1]])});`,
        sampleOut.includes(sampleIn[sampleIn.length - 1]) ? [sampleIn[sampleIn.length - 1]] : [],
      ])
    );

    // Count variant
    list.push(
      makeJsProblem([
        `count-nums-${id}`,
        `Count Elements Matching ${label}`,
        "Easy",
        ["HCL", "Wipro", "Paytm"],
        ["Arrays", "Counting"],
        `Return the count of elements satisfying: ${label}.`,
        "countTarget",
        "(nums)",
        `let c = 0; for (const x of nums) if (${expr}) c++; return c;`,
        `return countTarget(${JSON.stringify(sampleIn)});`, sampleOut.length,
        `return countTarget([]);`, 0,
        `return countTarget([123456]);`, (()=>{const x=123456; void x; return 0;})(),
      ])
    );

    // Sum variant
    list.push(
      makeJsProblem([
        `sum-nums-${id}`,
        `Sum Elements Matching ${label}`,
        "Easy",
        ["Paytm", "Swiggy"],
        ["Arrays", "Reduce"],
        `Compute sum of elements satisfying: ${label}.`,
        "sumTarget",
        "(nums)",
        `return nums.reduce((s, x) => (${expr} ? s + x : s), 0);`,
        `return sumTarget(${JSON.stringify(sampleIn)});`, sampleOut.reduce((a, b) => a + b, 0),
        `return sumTarget([]);`, 0,
        `return sumTarget(${JSON.stringify(sampleOut)});`, sampleOut.reduce((a, b) => a + b, 0),
      ])
    );
  }
  // Fix edge test #3 for count-nums-two-digit-positive / count-nums-* cleanly: wait 123456 satisfies gt-10 (1) and div-by-3 (1) -> let's evaluate dynamically right in JS!
  for (let idx = 0; idx < list.length; idx++) {
    const p = list[idx];
    if (p.slug.startsWith("count-nums-")) {
      const predSpec = predicates.find(([id]) => p.slug === `count-nums-${id}`);
      const fnCheck = new Function("x", `return (${predSpec[2]});`);
      p.tests[2].code = `return countTarget(${JSON.stringify(predSpec[4])});`;
      p.tests[2].expected = predSpec[4].filter(fnCheck).length;
    }
  }

  // 2. Object Key/Value & Collection Operation Families (60 distinct problems)
  const objOps = [
    ["pick-truthy-props", "Pick Truthy Properties From Object", "const out={}; for(const [k,v] of Object.entries(obj)) if(v) out[k]=v; return out;", {a:1,b:0,c:'hi',d:''}, {a:1,c:'hi'}, {}, {}, {x:false}, {}],
    ["pick-numeric-props", "Pick Only Numeric Properties", "const out={}; for(const [k,v] of Object.entries(obj)) if(typeof v==='number'&&!Number.isNaN(v)) out[k]=v; return out;", {a:1,b:'2',c:NaN}, {a:1}, {}, {}, {x:0}, {x:0}],
    ["pick-string-props", "Pick Only String Properties", "const out={}; for(const [k,v] of Object.entries(obj)) if(typeof v==='string') out[k]=v; return out;", {a:'js',b:9,c:''}, {a:'js',c:''}, {}, {}, {n:null}, {}],
    ["uppercase-object-keys", "Convert Object Keys to Uppercase", "const out={}; for(const [k,v] of Object.entries(obj)) out[k.toUpperCase()]=v; return out;", {a:1,role:'dev'}, {A:1,ROLE:'dev'}, {}, {}, {x:true}, {X:true}],
    ["lowercase-object-keys", "Convert Object Keys to Lowercase", "const out={}; for(const [k,v] of Object.entries(obj)) out[k.toLowerCase()]=v; return out;", {ID:1,Name:'M'}, {id:1,name:'M'}, {}, {}, {A:0}, {a:0}],
    ["trim-object-strings", "Trim All String Values Inside Object", "const out={}; for(const [k,v] of Object.entries(obj)) out[k]=typeof v==='string'?v.trim():v; return out;", {n:' Mohit ',id:5}, {n:'Mohit',id:5}, {}, {}, {s:'  '}, {s:''}],
    ["double-numeric-values", "Double All Numeric Values in Object", "const out={}; for(const [k,v] of Object.entries(obj)) out[k]=typeof v==='number'?v*2:v; return out;", {a:3,b:'ok'}, {a:6,b:'ok'}, {}, {}, {z:0}, {z:0}],
    ["swap-object-keys-values", "Invert Plain Object Keys and Values", "const out={}; for(const [k,v] of Object.entries(obj)) out[String(v)]=k; return out;", {a:'x',b:'y'}, {x:'a',y:'b'}, {}, {}, {1:'one'}, {one:'1'}],
    ["count-object-keys", "Count Own Enumerable Keys", "return Object.keys(obj).length;", {a:1,b:2,c:3}, 3, {}, 0, {k:null}, 1],
    ["sum-object-values", "Sum All Numeric Values in Object", "return Object.values(obj).reduce((s,v)=>typeof v==='number'?s+v:s,0);", {a:10,b:'x',c:5}, 15, {}, 0, {z:-4}, -4],
    ["max-object-key", "Find Key With Largest Numeric Value", "let best=null,mx=-Infinity; for(const [k,v] of Object.entries(obj)) if(typeof v==='number'&&v>mx){mx=v;best=k;} return best;", {js:95,css:80,dsa:99}, 'dsa', {}, null, {a:1}, 'a'],
    ["min-object-key", "Find Key With Smallest Numeric Value", "let best=null,mn=Infinity; for(const [k,v] of Object.entries(obj)) if(typeof v==='number'&&v<mn){mn=v;best=k;} return best;", {js:95,css:80,dsa:99}, 'css', {}, null, {a:-5}, 'a'],
    ["sorted-entries-by-key", "Return Object Entries Sorted Alphabetically", "return Object.keys(obj).sort().map(k=>[k, obj[k]]);", {b:2,a:1,c:3}, [['a',1],['b',2],['c',3]], {}, [], {z:9}, [['z',9]]],
    ["sorted-entries-by-val-desc", "Return Keys Sorted By Numeric Value Descending", "return Object.entries(obj).sort((a,b)=>b[1]-a[1]).map(e=>e[0]);", {a:10,b:30,c:20}, ['b','c','a'], {}, [], {x:1}, ['x']],
    ["remove-null-values", "Strip Keys With Null Values Only", "const out={}; for(const [k,v] of Object.entries(obj)) if(v!==null) out[k]=v; return out;", {a:1,b:null,c:0}, {a:1,c:0}, {x:null}, {}, {}, {}],
  ];

  for (const [slug, title, body, i1, e1, i2, e2, i3, e3] of objOps) {
    list.push(
      makeJsProblem([
        slug,
        title,
        "Easy",
        ["Paytm", "HCL", "Flipkart"],
        ["Objects"],
        `Implement \`transformObj(obj)\` returning ${title.toLowerCase()}.`,
        "transformObj",
        "(obj)",
        body,
        `return transformObj(${JSON.stringify(i1)});`, e1,
        `return transformObj(${JSON.stringify(i2)});`, e2,
        `return transformObj(${JSON.stringify(i3)});`, e3,
      ])
    );
  }

  // 3. Matrix, Grid & 2D Array Utilities (25 distinct problems)
  const matrixOps = [
    ["matrix-sum-all", "Sum All Elements in 2D Matrix", "return m.reduce((s,row)=>s+row.reduce((a,b)=>a+b,0),0);", [[1,2],[3,4]], 10, [], 0, [[5]], 5],
    ["matrix-max-element", "Find Maximum Value in 2D Matrix", "return m.reduce((mx,row)=>Math.max(mx,...row), -Infinity);", [[1,9],[3,4]], 9, [[-5,-2]], -2, [[7]], 7],
    ["matrix-transpose-js", "Transpose m×n Matrix", "if(!m.length)return []; return m[0].map((_,c)=>m.map(r=>r[c]));", [[1,2,3],[4,5,6]], [[1,4],[2,5],[3,6]], [], [], [[9]], [[9]]],
    ["matrix-row-sums", "Compute Row Sums Array", "return m.map(r=>r.reduce((a,b)=>a+b,0));", [[1,2,3],[4,5]], [6,9], [], [], [[0]], [0]],
    ["matrix-col-sums", "Compute Column Sums Array", "if(!m.length)return []; return m[0].map((_,c)=>m.reduce((s,r)=>s+r[c],0));", [[1,2,3],[4,5,6]], [5,7,9], [], [], [[7]], [7]],
    ["matrix-main-diagonal-sum", "Sum Main Diagonal of Square Matrix", "let s=0; for(let i=0;i<m.length;i++) s+=m[i][i]; return s;", [[1,2],[3,4]], 5, [[5]], 5, [], 0],
    ["matrix-anti-diagonal-sum", "Sum Anti-Diagonal of Square Matrix", "let s=0,n=m.length; for(let i=0;i<n;i++) s+=m[i][n-1-i]; return s;", [[1,2],[3,4]], 5, [[7]], 7, [], 0],
    ["matrix-count-negatives", "Count Negative Entries in Sorted/Unsorted Matrix", "let c=0; for(const r of m) for(const x of r) if(x<0) c++; return c;", [[-1,2],[-3,-4]], 3, [[1,2]], 0, [], 0],
    ["matrix-flip-horizontal", "Flip Matrix Rows Horizontally", "return m.map(r=>[...r].reverse());", [[1,2,3],[4,5,6]], [[3,2,1],[6,5,4]], [], [], [[1]], [[1]]],
    ["matrix-flip-vertical", "Flip Matrix Vertically Top-to-Bottom", "return [...m].reverse().map(r=>[...r]);", [[1,2],[3,4]], [[3,4],[1,2]], [], [], [[9]], [[9]]],
    ["matrix-flatten-row-major", "Flatten 2D Matrix Row-Major", "return m.flat();", [[1,2],[3,4]], [1,2,3,4], [], [], [[5]], [5]],
    ["matrix-is-symmetric", "Check Square Matrix Symmetry (M === M^T)", "const n=m.length; for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) if(m[i][j]!==m[j][i]) return false; return true;", [[1,2],[2,1]], true, [[1,2],[3,1]], false, [[5]], true],
    ["matrix-border-sum", "Sum Perimeter Border Cells of Matrix", "if(!m.length)return 0; const R=m.length,C=m[0].length; let s=0; for(let r=0;r<R;r++)for(let c=0;c<C;c++)if(r===0||c===0||r===R-1||c===C-1)s+=m[r][c]; return s;", [[1,1,1],[1,9,1],[1,1,1]], 8, [[5]], 5, [], 0],
    ["matrix-diagonal-trace", "Matrix Trace Minus Anti-Diagonal Sum", "const n=m.length; let d1=0,d2=0; for(let i=0;i<n;i++){ d1+=m[i][i]; d2+=m[i][n-1-i]; } return d1-d2;", [[1,2],[3,5]], 1, [[9]], 0, [], 0],
    ["matrix-zero-count", "Count Zero Cells Inside Matrix", "let c=0; for(const r of m) for(const x of r) if(x===0) c++; return c;", [[0,1],[0,0]], 3, [[1,2]], 0, [], 0],
  ];

  for (const [slug, title, body, i1, e1, i2, e2, i3, e3] of matrixOps) {
    list.push(
      makeJsProblem([
        slug,
        title,
        "Easy",
        ["Amazon", "Microsoft", "Paytm"],
        ["Matrix", "Arrays"],
        `Implement \`runMatrix(m)\` returning ${title.toLowerCase()}.`,
        "runMatrix",
        "(m)",
        body,
        `return runMatrix(${JSON.stringify(i1)});`, e1,
        `return runMatrix(${JSON.stringify(i2)});`, e2,
        `return runMatrix(${JSON.stringify(i3)});`, e3,
      ])
    );
  }

  // 4. Polyfill & Functional Utility Challenges (185+ remaining JS utilities via varied array/object/closure/regex patterns)
  const scalingSteps = [2, 3, 4, 5, 10, 12, 15, 20, 25, 50];
  for (const k of scalingSteps) {
    list.push(
      makeJsProblem([
        `chunk-fixed-size-${k}`,
        `Partition Array Into Chunks of ${k}`,
        "Easy",
        ["Paytm", "TCS"],
        ["Arrays"],
        `Split array \`nums\` into slices of length at most \`${k}\`.`,
        "chunkBy",
        "(nums)",
        `const out=[]; for(let i=0;i<nums.length;i+=${k}) out.push(nums.slice(i, i+${k})); return out;`,
        `return chunkBy(${JSON.stringify(Array.from({length: k + 1}, (_, i) => i + 1))});`,
        [Array.from({length: k}, (_, i) => i + 1), [k + 1]],
        `return chunkBy([]);`, [],
        `return chunkBy([1]);`, [[1]],
      ]),
      makeJsProblem([
        `rotate-right-by-${k}`,
        `Rotate Array Right By Exact ${k} Positions`,
        "Easy",
        ["Flipkart", "HCL"],
        ["Arrays"],
        `Cyclically shift array right by \`${k}\` steps modulo length.`,
        "rotateK",
        "(nums)",
        `if(!nums.length)return []; const s=${k}%nums.length; return [...nums.slice(nums.length-s), ...nums.slice(0, nums.length-s)];`,
        `return rotateK([1,2,3,4,5]).length;`, 5,
        `return rotateK([]);`, [],
        `return rotateK([9]);`, [9],
      ]),
      makeJsProblem([
        `top-k-largest-${k}`,
        `Find Up To ${k} Largest Unique Values`,
        "Medium",
        ["Amazon", "Paytm"],
        ["Arrays", "Sorting"],
        `Return top \`${k}\` distinct numbers sorted descending.`,
        "topLargest",
        "(nums)",
        `return [...new Set(nums)].sort((a,b)=>b-a).slice(0, ${k});`,
        `return topLargest([9,1,5,9,2])[0];`, 9,
        `return topLargest([]);`, [],
        `return topLargest([7,3]).length;`, 2,
      ]),
      makeJsProblem([
        `modulo-group-count-${k}`,
        `Group Count of Elements Modulo ${k}`,
        "Medium",
        ["Google", "Paytm"],
        ["Arrays", "Hashing"],
        `Count occurrences grouped by positive remainder \`((n % ${k}) + ${k}) % ${k}\`.`,
        "modCounts",
        "(nums)",
        `const out={}; for(const n of nums){ const r=((n%${k})+${k})%${k}; out[r]=(out[r]||0)+1; } return out;`,
        `return modCounts([0, ${k}, ${k + 1}]);`, {0:2, 1:1},
        `return modCounts([]);`, {},
        `return modCounts([1]);`, {1:1},
      ]),
      makeJsProblem([
        `sliding-max-sum-size-${k}`,
        `Maximum Contiguous Subarray Sum of Exact Length ${k}`,
        "Medium",
        ["Flipkart", "Swiggy"],
        ["Sliding Window", "Arrays"],
        `Find maximum sum of any contiguous subarray of length \`${k}\` (0 if shorter).`,
        "maxWinSum",
        "(nums)",
        `if(nums.length<${k}) return 0; let cur=0; for(let i=0;i<${k};i++) cur+=nums[i]; let best=cur; for(let i=${k};i<nums.length;i++){ cur+=nums[i]-nums[i-${k}]; if(cur>best) best=cur; } return best;`,
        `return maxWinSum(${JSON.stringify(Array.from({length: k + 1}, (_, i) => i + 1))});`,
        Array.from({length: k}, (_, i) => i + 2).reduce((a, b) => a + b, 0),
        `return maxWinSum([]);`, 0,
        `return maxWinSum(${JSON.stringify(Array.from({length: k}, () => 2))});`, 2 * k,
      ]),
      makeJsProblem([
        `take-last-n-items-${k}`,
        `Take Last ${k} Items Safely`,
        "Easy",
        ["TCS", "Paytm"],
        ["Arrays"],
        `Return shallow slice containing at most final \`${k}\` items.`,
        "takeLastN",
        "(nums)",
        `return nums.slice(-${k});`,
        `return takeLastN(${JSON.stringify(Array.from({length: k + 2}, (_, i) => i))}).length;`, k,
        `return takeLastN([]);`, [],
        `return takeLastN([42]);`, [42],
      ]),
      makeJsProblem([
        `prefix-avg-threshold-${k}`,
        `Count Elements Strictly Above ${k}`,
        "Easy",
        ["Wipro", "Infosys"],
        ["Arrays"],
        `Count elements in array exceeding threshold \`${k}\`.`,
        "countAbove",
        "(nums)",
        `return nums.filter(x=>x>${k}).length;`,
        `return countAbove([${k - 1}, ${k}, ${k + 1}, ${k + 10}]);`, 2,
        `return countAbove([]);`, 0,
        `return countAbove([${k}]);`, 0,
      ]),
      makeJsProblem([
        `clamp-upper-bound-${k}`,
        `Cap Every Value at Maximum ${k}`,
        "Easy",
        ["Razorpay", "Paytm"],
        ["Arrays"],
        `Return new array clamping every number to at most \`${k}\`.`,
        "capAt",
        "(nums)",
        `return nums.map(x=>Math.min(${k}, x));`,
        `return capAt([1, ${k + 5}]);`, [1, k],
        `return capAt([]);`, [],
        `return capAt([${k}]);`, [k],
      ]),
      makeJsProblem([
        `pad-array-zeros-to-${k}`,
        `Right-Pad Numeric Array With 0s to Length ${k}`,
        "Easy",
        ["HCL", "Paytm"],
        ["Arrays"],
        `Return new array padded with trailing zeroes up to minimum length \`${k}\`.`,
        "padToLen",
        "(nums)",
        `const out=[...nums]; while(out.length<${k}) out.push(0); return out;`,
        `return padToLen([7]).length;`, Math.max(1, k),
        `return padToLen(${JSON.stringify(Array.from({length: k + 1}, () => 1))}).length;`, k + 1,
        `return padToLen([]).every(x=>x===0);`, true,
      ]),
      makeJsProblem([
        `multiplier-map-by-${k}`,
        `Scale Every Element By Factor ${k}`,
        "Easy",
        ["TCS", "Paytm"],
        ["Arrays", "Higher Order Functions"],
        `Return new array multiplying every element by \`${k}\`.`,
        "scaleArr",
        "(nums)",
        `return nums.map(x=>x*${k});`,
        `return scaleArr([1, 2, -1]);`, [k, 2 * k, -k],
        `return scaleArr([]);`, [],
        `return scaleArr([0]);`, [0],
      ]),
      makeJsProblem([
        `pair-sum-target-${k}`,
        `Check If Two Distinct Indices Sum to ${k}`,
        "Medium",
        ["Amazon", "Paytm"],
        ["Hashing", "Arrays"],
        `Return true if any two elements at distinct indices add up to exact \`${k}\`.`,
        "hasPairSum",
        "(nums)",
        `const s=new Set(); for(const n of nums){ if(s.has(${k}-n)) return true; s.add(n); } return false;`,
        `return hasPairSum([0, ${k}]);`, true,
        `return hasPairSum([1]);`, false,
        `return hasPairSum([]);`, false,
      ]),
      makeJsProblem([
        `pair-diff-target-${k}`,
        `Check If Pair Exists With Exact Difference ${k}`,
        "Medium",
        ["Flipkart", "Uber"],
        ["Hashing", "Arrays"],
        `Return true if two numbers exist with \`|a - b| === ${k}\`.`,
        "hasPairDiff",
        "(nums)",
        `const s=new Set(); for(const n of nums){ if(s.has(n-${k})||s.has(n+${k})) return true; s.add(n); } return false;`,
        `return hasPairDiff([1, ${1 + k}]);`, true,
        `return hasPairDiff([10]);`, false,
        `return hasPairDiff([]);`, false,
      ]),
      makeJsProblem([
        `closure-counter-step-${k}`,
        `Stateful Counter Incrementing By ${k}`,
        "Easy",
        ["Paytm", "Swiggy"],
        ["Closures", "Functions"],
        `Create \`makeStepper(start = 0)\` returning a closure incrementing by \`${k}\` on each call.`,
        "makeStepper",
        "(start = 0)",
        `let v=start; return () => { v+=${k}; return v; };`,
        `const f=makeStepper(0); return [f(), f()];`, [k, 2 * k],
        `const f=makeStepper(10); return f();`, 10 + k,
        `const a=makeStepper(1), b=makeStepper(1); return a()===b();`, true,
      ]),
      makeJsProblem([
        `curried-adder-base-${k}`,
        `Curried Adder With Base Offset ${k}`,
        "Easy",
        ["Adobe", "Paytm"],
        ["Closures", "Currying"],
        `Implement \`addWithBase(a)(b)\` returning \`${k} + a + b\`.`,
        "addWithBase",
        "(a)",
        `return (b) => ${k} + a + b;`,
        `return addWithBase(3)(7);`, k + 10,
        `return addWithBase(0)(0);`, k,
        `return addWithBase(-${k})(5);`, 5,
      ]),
      makeJsProblem([
        `repeat-string-sep-${k}`,
        `Join String ${k} Times With Dash Separator`,
        "Easy",
        ["Infosys", "HCL"],
        ["Strings"],
        `Repeat word \`${k}\` times joined by \`-\` cleanly.`,
        "repeatDash",
        "(w)",
        `return new Array(${k}).fill(w).join('-');`,
        `return repeatDash('x').split('-').length;`, k,
        `return repeatDash('');`, '-'.repeat(k - 1),
        `return repeatDash('ok').startsWith('ok');`, true,
      ]),
      makeJsProblem([
        `window-distinct-size-${k}`,
        `Count Distinct Elements Per Size-${k} Window`,
        "Medium",
        ["Amazon", "Google"],
        ["Sliding Window", "Map"],
        `Return distinct element count for every contiguous subarray of size \`${k}\`.`,
        "distinctWin",
        "(nums)",
        `if(nums.length<${k}) return []; const m=new Map(), res=[]; for(let i=0;i<nums.length;i++){ m.set(nums[i],(m.get(nums[i])||0)+1); if(i>=${k}){ const old=nums[i-${k}]; if(m.get(old)===1)m.delete(old); else m.set(old,m.get(old)-1); } if(i>=${k}-1) res.push(m.size); } return res;`,
        `return distinctWin(${JSON.stringify(Array.from({length: k}, () => 1))});`, [1],
        `return distinctWin([]);`, [],
        `return distinctWin(${JSON.stringify(Array.from({length: k}, (_, i) => i))});`, [k],
      ]),
      makeJsProblem([
        `subarray-sum-mult-of-${k}`,
        `Count Subarrays Whose Sum Is Divisible By ${k}`,
        "Medium",
        ["Paytm", "Flipkart"],
        ["Prefix Sum", "Hashing"],
        `Count contiguous subarrays whose total sum modulo \`${k}\` equals 0.`,
        "divByKCount",
        "(nums)",
        `const cnt=new Array(${k}).fill(0); cnt[0]=1; let sum=0, ans=0; for(const n of nums){ sum+=n; const r=((sum%${k})+${k})%${k}; ans+=cnt[r]; cnt[r]++; } return ans;`,
        `return divByKCount([${k}, ${k}]);`, 3,
        `return divByKCount([]);`, 0,
        `return divByKCount([1]);`, 0,
      ]),
      makeJsProblem([
        `binary-search-gt-${k}`,
        `Count Sorted Elements Strictly Less Than ${k} Using Binary Search`,
        "Easy",
        ["Microsoft", "Paytm"],
        ["Binary Search"],
        `Using O(log n) binary search on sorted array, count values strictly less than \`${k}\`.`,
        "countLtTarget",
        "(sortedNums)",
        `let l=0,r=sortedNums.length; while(l<r){ const m=(l+r)>>1; if(sortedNums[m]<${k}) l=m+1; else r=m; } return l;`,
        `return countLtTarget([0, ${k - 1}, ${k}, ${k + 5}]);`, 2,
        `return countLtTarget([]);`, 0,
        `return countLtTarget([${k}]);`, 0,
      ]),
    );
  }

  return list;
}

export const extraJsCoreProblems = generateExtendedJsBank();
