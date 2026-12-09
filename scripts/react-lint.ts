// Lints every published .ts/.tsx file with the eslint.config.mjs create-next-app writes (Next 16: core-web-vitals
// + typescript, the React Compiler's react-hooks rules among them). `pnpm lint:react [files]`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { STOCK_ROOT, VARIANTS, manifestPath } from "@cilo/registry-meta";
import { ESLint } from "eslint";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const CONFIG_FILE = "scripts/react-lint.config.mjs";
const BASELINE_FILE = "scripts/react-lint.baseline.json";

interface PublishedItem {
  name: string;
  meta?: { shadcnExample?: string; shadcnAdapted?: string };
}

interface Problem {
  file: string;
  line: number;
  rule: string;
  message: string;
}

// file → rule → how many times shadcn's own example makes that rule fire there.
type Baseline = Record<string, Record<string, number>>;

// Every .ts/.tsx file a manifest publishes, with its item; vendored shadcn source never is.
function publishedFiles(root: string): Map<string, PublishedItem> {
  const files = new Map<string, PublishedItem>();
  for (const variant of VARIANTS) {
    const manifest = path.join(root, manifestPath(variant));
    if (!fs.existsSync(manifest)) continue;

    const { items } = JSON.parse(fs.readFileSync(manifest, "utf8")) as {
      items: (PublishedItem & { files?: { path: string }[] })[];
    };
    for (const item of items)
      for (const file of item.files ?? [])
        if (/\.tsx?$/.test(file.path) && !file.path.startsWith(STOCK_ROOT))
          files.set(file.path, { name: item.name, meta: item.meta });
  }

  return new Map([...files].sort(([a], [b]) => a.localeCompare(b)));
}

// The consumer's lint, from a config file so that worker threads can load it ("auto": half the cores).
function createConsumerLint(root: string): ESLint {
  return new ESLint({
    cwd: root,
    overrideConfigFile: path.join(root, CONFIG_FILE),
    concurrency: "auto",
  });
}

// Errors as repo-relative problems, a parse failure too, each message's first line.
function errorsOf(root: string, results: ESLint.LintResult[]): Problem[] {
  return results.flatMap((result) =>
    result.messages
      .filter((message) => message.severity === 2)
      .map((message) => ({
        file: path.relative(root, result.filePath),
        line: message.line,
        rule: message.ruleId ?? "parse",
        message: message.message.split("\n")[0]!,
      })),
  );
}

async function lintFiles(
  root: string,
  files: string[],
): Promise<{ errors: Problem[]; warnings: number }> {
  const results = await createConsumerLint(root).lintFiles(
    files.map((file) => path.join(root, file)),
  );

  return {
    errors: errorsOf(root, results),
    warnings: results.reduce((sum, result) => sum + result.warningCount, 0),
  };
}

// Why an entry may not stand: only an exact port of a shadcn example (meta.shadcnExample, no
// meta.shadcnAdapted) carries errors that are shadcn's own.
function refusedEntries(
  baseline: Baseline,
  published: Map<string, PublishedItem>,
): string[] {
  return Object.keys(baseline).flatMap((file) => {
    const item = published.get(file);
    if (!item) return [`${file}: not a published file`];
    if (!item.meta?.shadcnExample)
      return [`${file}: ${item.name} is no port of a shadcn example`];
    if (item.meta.shadcnAdapted)
      return [
        `${file}: ${item.name} adapts ${item.meta.shadcnExample} (${item.meta.shadcnAdapted}), no exact port`,
      ];

    return [];
  });
}

// Errors the baseline does not hold, and its entries that fire fewer times than written (only linted
// files' entries can be stale). A file+rule firing more often than its count is reported whole.
function applyBaseline(
  errors: Problem[],
  baseline: Baseline,
  linted: Set<string>,
): { errors: Problem[]; stale: string[] } {
  const fired = new Map<string, number>();
  for (const error of errors) {
    const key = `${error.file}\0${error.rule}`;
    fired.set(key, (fired.get(key) ?? 0) + 1);
  }
  const held = (error: Problem) =>
    (fired.get(`${error.file}\0${error.rule}`) ?? 0) <=
    (baseline[error.file]?.[error.rule] ?? 0);
  const stale = Object.entries(baseline)
    .filter(([file]) => linted.has(file))
    .flatMap(([file, rules]) =>
      Object.entries(rules)
        .map(([rule, count]) => ({
          rule,
          count,
          now: fired.get(`${file}\0${rule}`) ?? 0,
        }))
        .filter(({ count, now }) => now < count)
        .map(
          ({ rule, count, now }) =>
            `${file}: ${rule} fires ${now} time(s), the baseline holds ${count}`,
        ),
    );

  return { errors: errors.filter((error) => !held(error)), stale };
}

const published = publishedFiles(repoRoot);
const asked = process.argv
  .slice(2)
  .map((file) => path.relative(repoRoot, path.resolve(file)));
const missing = asked.filter(
  (file) => !fs.existsSync(path.join(repoRoot, file)),
);
if (missing.length > 0) {
  console.error(`no such file: ${missing.join(", ")}`);
  process.exit(2);
}
const files = asked.length > 0 ? asked : [...published.keys()];
const baseline = JSON.parse(
  fs.readFileSync(path.join(repoRoot, BASELINE_FILE), "utf8"),
) as Baseline;
const refused = refusedEntries(baseline, published);
const linted = await lintFiles(repoRoot, files);
const { errors, stale } = applyBaseline(
  linted.errors,
  baseline,
  new Set(files),
);

for (const error of errors)
  console.error(`${error.file}:${error.line} ${error.rule} ${error.message}`);
for (const entry of [...refused, ...stale])
  console.error(`${BASELINE_FILE}: ${entry}`);
const failing = new Set(errors.map((error) => error.file)).size;
console.log(
  `Next consumer lint: ${errors.length} error(s) in ${failing} of ${files.length} file(s), ` +
    `${linted.errors.length - errors.length} held by the baseline, ${linted.warnings} warning(s) not listed`,
);
if (errors.length + refused.length + stale.length > 0) process.exitCode = 1;
