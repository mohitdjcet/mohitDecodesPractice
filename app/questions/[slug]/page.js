import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";

const TOP_SEO_COUNT = 250;

function getProblemsIndex() {
  const indexPath = path.join(process.cwd(), "public", "data", "problems-index.json");
  const raw = fs.readFileSync(indexPath, "utf8");
  return JSON.parse(raw);
}

function getProblemDetail(slug) {
  const filePath = path.join(process.cwd(), "public", "data", "problems", `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function generateStaticParams() {
  return getProblemsIndex()
    .slice(0, TOP_SEO_COUNT)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const problem = getProblemDetail(slug);
  if (!problem) return {};

  return {
    title: `${problem.title} (${problem.difficulty} Interview Question)`,
    description: `${problem.summary} Practice ${problem.title} directly in your browser with test cases, hints & reference solution on Mohit Decodes Practice Lab.`,
    keywords: [
      problem.title,
      ...(problem.tags || []),
      ...(problem.companies || []).map((c) => `${c} interview question`),
      "Mohit Decodes Practice Lab",
    ],
    alternates: {
      canonical: `/questions/${problem.slug}`,
    },
    openGraph: {
      title: `${problem.title} | Mohit Decodes Practice Lab`,
      description: problem.summary,
      url: `https://practice.mohitdecodes.in/questions/${problem.slug}`,
      type: "article",
      images: [
        {
          url: "/images/og-practice-lab.jpg",
          width: 1200,
          height: 630,
          alt: `${problem.title} — Mohit Decodes Practice Lab`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${problem.title} | Mohit Decodes Practice Lab`,
      description: problem.summary,
      images: ["/images/og-practice-lab.jpg"],
    },
  };
}

export default async function QuestionSeoPage({ params }) {
  const { slug } = await params;
  const problem = getProblemDetail(slug);
  if (!problem) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: problem.title,
    description: problem.summary,
    educationalLevel: problem.difficulty,
    learningResourceType: "Coding Interview Problem",
    url: `https://practice.mohitdecodes.in/questions/${problem.slug}`,
    author: {
      "@type": "Person",
      name: "Mohit Kumar",
      url: "https://mohitdecodes.in",
    },
  };

  return (
    <main className="min-h-screen bg-background text-foreground px-4 sm:px-6 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <Link href="/" className="font-semibold text-violet-500 hover:underline">
            ← All 10,200+ Interview Problems
          </Link>
          <span className="font-mono text-muted">
            Problem #{problem.id} · {problem.difficulty}
          </span>
        </div>

        <article className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-0.5 text-xs font-bold text-violet-600 dark:text-violet-300">
              {problem.track.toUpperCase()}
            </span>
            <span className="rounded-full border border-border bg-surface-muted px-3 py-0.5 text-xs font-semibold">
              {problem.difficulty} · ~{problem.timeMins || 20} mins
            </span>
          </div>

          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
            {problem.title}
          </h1>

          <p className="text-sm sm:text-base text-muted leading-relaxed">{problem.summary}</p>

          <div className="flex flex-wrap gap-1.5">
            {(problem.companies || []).map((c) => (
              <span
                key={c}
                className="rounded-md bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-500 dark:text-indigo-300"
              >
                {c}
              </span>
            ))}
            {(problem.tags || []).map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-medium"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-surface-muted/70 p-4 text-sm leading-relaxed whitespace-pre-line">
            {problem.prompt}
          </div>

          {problem.examples?.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted">Examples</h2>
              {problem.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-background p-3.5 font-mono text-xs space-y-1"
                >
                  <div>
                    <span className="text-muted">Input: </span>
                    <span className="break-all">{ex.input}</span>
                  </div>
                  <div>
                    <span className="text-muted">Expected: </span>
                    <span className="text-emerald-500 break-all">{ex.output}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {problem.constraints?.length > 0 && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted">
                Requirements &amp; Constraints
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted">
                {problem.constraints.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href={`/problem?slug=${encodeURIComponent(problem.slug)}`}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:opacity-95"
            >
              Solve Interactive Challenge in Browser →
            </Link>
            <Link
              href="/playground"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-muted px-5 py-3 text-sm font-semibold hover:bg-surface-hover"
            >
              Open 17-Language Playground
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
