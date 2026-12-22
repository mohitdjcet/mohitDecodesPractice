import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { jsCoreProblems } from "./seeds/js-core.mjs";
import { extraJsCoreProblems } from "./seeds/js-core-extra.mjs";
import { extra5kJsProblems } from "./seeds/js-core-5k.mjs";
import { extra10kJsProblems } from "./seeds/js-core-10k.mjs";
import { dsaProblems } from "./seeds/dsa.mjs";
import { extraDsaProblems } from "./seeds/dsa-extra.mjs";
import { extra5kDsaProblems } from "./seeds/dsa-5k.mjs";
import { extra10kDsaProblems } from "./seeds/dsa-10k.mjs";
import { reactUiProblems } from "./seeds/react-ui.mjs";
import { extraReactUiProblems } from "./seeds/react-ui-extra.mjs";
import { extra5kReactUiProblems } from "./seeds/react-ui-5k.mjs";
import { extra10kReactUiProblems } from "./seeds/react-ui-10k.mjs";
import { htmlCssProblems } from "./seeds/html-css.mjs";
import { extraHtmlCssProblems } from "./seeds/html-css-extra.mjs";
import { extra5kHtmlCssProblems } from "./seeds/html-css-5k.mjs";
import { extra10kHtmlCssProblems } from "./seeds/html-css-10k.mjs";
import { outputMcqProblems } from "./seeds/output-mcq.mjs";
import { extraOutputMcqProblems } from "./seeds/output-mcq-extra.mjs";
import { extra5kOutputMcqProblems } from "./seeds/output-mcq-5k.mjs";
import { extra10kOutputMcqProblems } from "./seeds/output-mcq-10k.mjs";
import { python500Problems } from "./seeds/python-500.mjs";
import { extra10kPythonProblems } from "./seeds/python-10k.mjs";
import { java500Problems } from "./seeds/java-500.mjs";
import { extra10kJavaProblems } from "./seeds/java-10k.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDataDir = path.join(rootDir, "public", "data");
const outProblemsDir = path.join(outDataDir, "problems");

const TARGET_QUOTAS = {
  js: 1800,
  dsa: 2500,
  react: 1200,
  "html-css": 900,
  mcq: 1600,
  python: 1100,
  java: 1100,
};

function normalizeTrackList(items, track, quota, globalSeenSlugs) {
  const unique = [];
  for (const item of items) {
    if (!item?.slug || globalSeenSlugs.has(item.slug)) continue;
    globalSeenSlugs.add(item.slug);
    unique.push({ ...item, track, type: track });
    if (unique.length >= quota) break;
  }
  if (unique.length < quota) {
    throw new Error(`Track "${track}" has ${unique.length} unique problems, need ${quota}`);
  }
  return unique;
}

function buildCurated10k() {
  const globalSeenSlugs = new Set();
  const buckets = {
    js: normalizeTrackList(
      [...jsCoreProblems, ...extraJsCoreProblems, ...extra5kJsProblems, ...extra10kJsProblems],
      "js",
      TARGET_QUOTAS.js,
      globalSeenSlugs
    ),
    dsa: normalizeTrackList(
      [...dsaProblems, ...extraDsaProblems, ...extra5kDsaProblems, ...extra10kDsaProblems],
      "dsa",
      TARGET_QUOTAS.dsa,
      globalSeenSlugs
    ),
    react: normalizeTrackList(
      [...reactUiProblems, ...extraReactUiProblems, ...extra5kReactUiProblems, ...extra10kReactUiProblems],
      "react",
      TARGET_QUOTAS.react,
      globalSeenSlugs
    ),
    "html-css": normalizeTrackList(
      [...htmlCssProblems, ...extraHtmlCssProblems, ...extra5kHtmlCssProblems, ...extra10kHtmlCssProblems],
      "html-css",
      TARGET_QUOTAS["html-css"],
      globalSeenSlugs
    ),
    mcq: normalizeTrackList(
      [...outputMcqProblems, ...extraOutputMcqProblems, ...extra5kOutputMcqProblems, ...extra10kOutputMcqProblems],
      "mcq",
      TARGET_QUOTAS.mcq,
      globalSeenSlugs
    ),
    python: normalizeTrackList(
      [...python500Problems, ...extra10kPythonProblems],
      "python",
      TARGET_QUOTAS.python,
      globalSeenSlugs
    ),
    java: normalizeTrackList(
      [...java500Problems, ...extra10kJavaProblems],
      "java",
      TARGET_QUOTAS.java,
      globalSeenSlugs
    ),
  };

  // Interleave flagship starter problems across all 7 tracks into free IDs #1..#20
  const starter20 = [];
  const starterCounts = { js: 3, dsa: 3, react: 3, python: 3, java: 3, mcq: 3, "html-css": 2 };
  const order = ["js", "dsa", "react", "python", "java", "mcq", "html-css"];

  for (let round = 0; round < 3; round++) {
    for (const track of order) {
      if (round < starterCounts[track]) {
        starter20.push(buckets[track][round]);
      }
    }
  }

  // Interleave remaining 10,180 alternating front/back so Easy, Medium & Hard appear evenly across pages
  const queues = order.map((track) => buckets[track].slice(starterCounts[track]));
  const mixedRemaining = [];
  let added = true;
  let takeBack = true;
  while (added) {
    added = false;
    for (const q of queues) {
      if (q.length > 0) {
        mixedRemaining.push(takeBack ? q.pop() : q.shift());
        added = true;
      }
    }
    takeBack = !takeBack;
  }

  const ordered = [...starter20, ...mixedRemaining];
  if (ordered.length !== 10200) {
    throw new Error(`Expected exact 10200 problems, got ${ordered.length}`);
  }

  return ordered.map((item, idx) => ({
    ...item,
    id: idx + 1,
    freeStarter: idx + 1 <= 20,
  }));
}

function main() {
  fs.rmSync(outProblemsDir, { recursive: true, force: true });
  fs.mkdirSync(outProblemsDir, { recursive: true });

  const allProblems = buildCurated10k();

  const indexEntries = allProblems.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    track: p.track,
    type: p.type,
    difficulty: p.difficulty,
    timeMins: p.timeMins,
    companies: p.companies,
    tags: p.tags,
    summary: p.summary,
    freeStarter: p.freeStarter,
  }));

  fs.writeFileSync(
    path.join(outDataDir, "problems-index.json"),
    JSON.stringify(indexEntries),
    "utf8"
  );

  for (const problem of allProblems) {
    fs.writeFileSync(
      path.join(outProblemsDir, `${problem.slug}.json`),
      JSON.stringify(problem),
      "utf8"
    );
  }

  // Generate sitemap.xml including core tabs + top 250 flagship SEO question pages
  const coreUrls = [
    { loc: "https://practice.mohitdecodes.in/", changefreq: "weekly", priority: "1.0" },
    { loc: "https://practice.mohitdecodes.in/problem", changefreq: "weekly", priority: "0.9" },
    { loc: "https://practice.mohitdecodes.in/playground", changefreq: "weekly", priority: "0.9" },
    { loc: "https://practice.mohitdecodes.in/resume-builder", changefreq: "weekly", priority: "0.9" },
    { loc: "https://practice.mohitdecodes.in/project-ideas", changefreq: "weekly", priority: "0.9" },
    { loc: "https://practice.mohitdecodes.in/login", changefreq: "monthly", priority: "0.7" },
    ...indexEntries.slice(0, 250).map((item) => ({
      loc: `https://practice.mohitdecodes.in/questions/${item.slug}`,
      changefreq: "monthly",
      priority: "0.8",
    })),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${coreUrls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(rootDir, "public", "sitemap.xml"), sitemapXml, "utf8");

  const byTrack = indexEntries.reduce((acc, item) => {
    acc[item.track] = (acc[item.track] || 0) + 1;
    return acc;
  }, {});

  console.log(`Generated ${allProblems.length} practice problems cleanly:`, byTrack);
}

main();
