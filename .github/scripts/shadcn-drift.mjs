// Compares registry/shadcn (vendored at UPSTREAM.md's commit) with shadcn/ui's current main:
// which stock primitives, hooks, examples and style sheets changed since. `--apply` re-copies
// them all at that commit and updates UPSTREAM.md; then run typecheck.
// usage: node .github/scripts/shadcn-drift.mjs [--ref=main] [--apply]
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import {
  cp,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const vendored = path.join(repoRoot, "registry/shadcn");
const ref =
  process.argv.find((a) => a.startsWith("--ref="))?.split("=")[1] ?? "main";
const apply = process.argv.includes("--apply");
// Upstream path → vendored path, as UPSTREAM.md lists them.
const COPIES = [
  ...["ui", "hooks", "lib"].map((dir) => [
    `apps/v4/registry/bases/base/${dir}`,
    `base/${dir}`,
  ]),
  ["apps/v4/examples/base", "base/examples"],
  ["apps/v4/registry/styles", "styles"],
  // shadcn/typeset, the CSS file its docs tell you to copy (code-block's typeset example uses it).
  ["apps/v4/app/(app)/(typeset)", "typeset"],
];

async function files(dir, only = () => true) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of await readdir(dir, {
    withFileTypes: true,
    recursive: true,
  })) {
    if (!entry.isFile()) continue;
    const rel = path.relative(dir, path.join(entry.parentPath, entry.name));
    if (only(rel)) out.push(rel);
  }

  return out.sort();
}

const styleSheet = (rel) => /^style-[a-z]+\.css$/.test(rel);
// Folders shared with other upstream files: only these of them are vendored.
const ONLY = {
  styles: styleSheet,
  typeset: (rel) => rel === "typeset.css",
};
const checkout = await mkdtemp(path.join(tmpdir(), "shadcn-upstream-"));

try {
  const git = (...args) =>
    execFileSync("git", args, { cwd: checkout, encoding: "utf8" }).trim();
  git("init", "-q");
  git("remote", "add", "origin", "https://github.com/shadcn-ui/ui");
  git(
    "sparse-checkout",
    "set",
    "--no-cone",
    ...COPIES.map(([from]) => `/${from}/`),
  );
  git("fetch", "-q", "--depth=1", "--filter=blob:none", "origin", ref);
  git("checkout", "-q", "FETCH_HEAD");
  const commit = git("rev-parse", "HEAD");
  const date = git("show", "-s", "--format=%cs", "HEAD");
  const pinned = /Commit: `([0-9a-f]{40})`/.exec(
    await readFile(path.join(vendored, "UPSTREAM.md"), "utf8"),
  )?.[1];

  const changes = { changed: [], added: [], removed: [] };
  for (const [from, to] of COPIES) {
    const only = ONLY[to] ?? (() => true);
    const up = await files(path.join(checkout, from), only);
    const ours = await files(path.join(vendored, to), only);
    for (const rel of up) {
      const mine = path.join(vendored, to, rel);
      if (!existsSync(mine)) changes.added.push(`${to}/${rel}`);
      else if (
        !(await readFile(mine)).equals(
          await readFile(path.join(checkout, from, rel)),
        )
      )
        changes.changed.push(`${to}/${rel}`);
    }
    for (const rel of ours)
      if (!up.includes(rel)) changes.removed.push(`${to}/${rel}`);
  }

  const total =
    changes.changed.length + changes.added.length + changes.removed.length;
  const report = [
    `shadcn/ui ${ref} is ${commit} (${date}); vendored ${pinned ?? "unknown"}.`,
    total === 0 ? "No drift." : `${total} file(s) differ:`,
    ...Object.entries(changes).flatMap(([kind, list]) =>
      list.map((f) => `  ${kind.padEnd(7)} ${f}`),
    ),
  ].join("\n");
  console.log(report);

  if (apply && total > 0) {
    for (const [from, to] of COPIES) {
      const target = path.join(vendored, to);
      const only = ONLY[to];
      if (only) {
        for (const rel of await files(target, only))
          await rm(path.join(target, rel));
        for (const rel of await files(path.join(checkout, from), only))
          await cp(path.join(checkout, from, rel), path.join(target, rel), {
            recursive: true,
          });
        continue;
      }
      await rm(target, { recursive: true, force: true });
      await cp(path.join(checkout, from), target, { recursive: true });
    }
    const upstream = path.join(vendored, "UPSTREAM.md");
    await writeFile(
      upstream,
      (await readFile(upstream, "utf8")).replace(
        /Commit: `[0-9a-f]{40}` \([^)]*\)/,
        `Commit: \`${commit}\` (${date})`,
      ),
    );
    console.log(
      "Applied. Next: pnpm install, pnpm typecheck, pnpm registry:build:static;",
    );
    console.log(
      "update STOCK_PRIMITIVES if the item list changed, and the root pin of any version shadcn pins.",
    );
  }
} finally {
  await rm(checkout, { recursive: true, force: true });
}
