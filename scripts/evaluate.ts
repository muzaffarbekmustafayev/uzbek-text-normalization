// Evaluation harness — computes rigorous metrics over the benchmark and
// produces both a console report, a machine-readable results.json, and a
// Markdown report (eval/REPORT.md) for the article.
//
// Run:  npm run eval
//
// Metrics:
//   - Sentence-level Exact Match (EM)
//   - Token-level accuracy (ordered)
//   - Per-category and per-difficulty breakdown
//   - Full error-analysis listing (every failure)

import { writeFileSync, mkdirSync } from "node:fs";
import { normalize } from "../lib/normalizer/index.js";
import { ALL_CASES, type BenchCase } from "../benchmark/dataset.js";

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[.,;:!?()]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** Ordered token-level accuracy between prediction and gold. */
function tokenAccuracy(pred: string, gold: string): number {
  const p = tokenize(pred);
  const g = tokenize(gold);
  const n = Math.max(p.length, g.length);
  if (n === 0) return 1;
  let correct = 0;
  for (let i = 0; i < Math.min(p.length, g.length); i++) {
    if (p[i] === g[i]) correct++;
  }
  return correct / n;
}

interface Outcome extends BenchCase {
  got: string;
  exact: boolean;
  tokAcc: number;
}

interface Bucket {
  total: number;
  exact: number;
  tokAccSum: number;
}

function emptyBucket(): Bucket {
  return { total: 0, exact: 0, tokAccSum: 0 };
}

function pct(n: number, d: number): string {
  return d === 0 ? "—" : ((n / d) * 100).toFixed(1) + "%";
}

// ── Run ────────────────────────────────────────────────────────────
const outcomes: Outcome[] = ALL_CASES.map((c) => {
  const got = normalize(c.input).normalizedText.trim();
  const exact = got === c.expected.trim();
  return { ...c, got, exact, tokAcc: tokenAccuracy(got, c.expected) };
});

const overall = emptyBucket();
const byCategory: Record<string, Bucket> = {};
const byLevel: Record<string, Bucket> = {};

for (const o of outcomes) {
  for (const b of [overall, (byCategory[o.category] ??= emptyBucket()), (byLevel[o.level] ??= emptyBucket())]) {
    b.total++;
    if (o.exact) b.exact++;
    b.tokAccSum += o.tokAcc;
  }
}

const failures = outcomes.filter((o) => !o.exact);

// ── Console report ─────────────────────────────────────────────────
console.log("\n  Uzbek TTS Normalizer — Benchmark Evaluation");
console.log("  ════════════════════════════════════════════\n");
console.log(`  Total cases:            ${overall.total}`);
console.log(`  Exact match (EM):       ${overall.exact}/${overall.total} (${pct(overall.exact, overall.total)})`);
console.log(`  Token-level accuracy:   ${pct(overall.tokAccSum, overall.total)}\n`);

console.log("  By category:");
for (const [cat, b] of Object.entries(byCategory).sort()) {
  console.log(`    ${cat.padEnd(12)} EM ${String(b.exact).padStart(2)}/${b.total}  (${pct(b.exact, b.total).padStart(6)})   tok ${pct(b.tokAccSum, b.total)}`);
}

console.log("\n  By difficulty:");
for (const [lvl, b] of Object.entries(byLevel).sort()) {
  console.log(`    ${lvl.padEnd(12)} EM ${String(b.exact).padStart(2)}/${b.total}  (${pct(b.exact, b.total).padStart(6)})`);
}

console.log(`\n  Error analysis — ${failures.length} failure(s):`);
for (const f of failures) {
  console.log(`\n  ✗ [${f.id} · ${f.category}/${f.level}]`);
  console.log(`    input:    ${f.input}`);
  console.log(`    expected: ${f.expected}`);
  console.log(`    got:      ${f.got}`);
}
console.log("\n  ════════════════════════════════════════════\n");

// ── Write machine-readable + Markdown artifacts ────────────────────
mkdirSync("eval", { recursive: true });

const results = {
  generatedAt: new Date().toISOString(),
  overall: {
    total: overall.total,
    exactMatch: overall.exact,
    exactMatchRate: overall.exact / overall.total,
    tokenAccuracy: overall.tokAccSum / overall.total,
  },
  byCategory: Object.fromEntries(
    Object.entries(byCategory).map(([k, b]) => [k, {
      total: b.total, exactMatch: b.exact,
      exactMatchRate: b.exact / b.total, tokenAccuracy: b.tokAccSum / b.total,
    }])
  ),
  byLevel: Object.fromEntries(
    Object.entries(byLevel).map(([k, b]) => [k, {
      total: b.total, exactMatch: b.exact, exactMatchRate: b.exact / b.total,
    }])
  ),
  failures: failures.map((f) => ({
    id: f.id, category: f.category, level: f.level,
    input: f.input, expected: f.expected, got: f.got,
  })),
};
writeFileSync("eval/results.json", JSON.stringify(results, null, 2));

const md: string[] = [];
md.push("# Benchmark Evaluation Report\n");
md.push(`_Generated: ${results.generatedAt}_\n`);
md.push("## Overall\n");
md.push("| Metric | Value |");
md.push("|--------|-------|");
md.push(`| Total cases | ${overall.total} |`);
md.push(`| Exact match (EM) | ${overall.exact}/${overall.total} (${pct(overall.exact, overall.total)}) |`);
md.push(`| Token accuracy | ${pct(overall.tokAccSum, overall.total)} |\n`);
md.push("## By category\n");
md.push("| Category | EM | EM rate | Token acc |");
md.push("|----------|----|---------|-----------|");
for (const [cat, b] of Object.entries(byCategory).sort())
  md.push(`| ${cat} | ${b.exact}/${b.total} | ${pct(b.exact, b.total)} | ${pct(b.tokAccSum, b.total)} |`);
md.push("\n## By difficulty\n");
md.push("| Level | EM | EM rate |");
md.push("|-------|----|---------|");
for (const [lvl, b] of Object.entries(byLevel).sort())
  md.push(`| ${lvl} | ${b.exact}/${b.total} | ${pct(b.exact, b.total)} |`);
md.push(`\n## Error analysis (${failures.length} failures)\n`);
for (const f of failures) {
  md.push(`### ${f.id} · ${f.category}/${f.level}`);
  md.push(`- **input:** \`${f.input}\``);
  md.push(`- **expected:** \`${f.expected}\``);
  md.push(`- **got:** \`${f.got}\`\n`);
}
writeFileSync("eval/REPORT.md", md.join("\n"));

console.log("  Wrote eval/results.json and eval/REPORT.md\n");
