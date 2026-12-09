// Typechecks every published file the way shadcn's own strictest templates compile it: the
// monorepo's noUncheckedIndexedAccess plus Vite's lint flags. `pnpm typecheck:templates`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  SHARED_VARIANT,
  STATIC_OUT_DIR,
  STOCK_ROOT,
  VARIANTS,
  sourceDir,
  stockDir,
  type Variant,
} from "@cilo/registry-meta";
import ts from "typescript";

import { installedImportPaths } from "./shipped-blocks";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

// `shadcn init --monorepo` (typescript-config/base.json) and `-t vite` (tsconfig.app.json).
const TEMPLATE_STRICTNESS: ts.CompilerOptions = {
  noUncheckedIndexedAccess: true,
  verbatimModuleSyntax: true,
  noUnusedLocals: true,
  noUnusedParameters: true,
  erasableSyntaxOnly: true,
  noFallthroughCasesInSwitch: true,
};

// The root tsconfig with "@/" on the variant's stock source; `items` resolve an import of
// another item's installed file.
function compilerOptions(
  root: string,
  variant: Variant,
  items: CatalogItem[],
): ts.CompilerOptions {
  const parsed = ts.getParsedCommandLineOfConfigFile(
    path.join(root, "tsconfig.json"),
    {},
    { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} },
  );
  if (!parsed) throw new Error("tsconfig.json could not be read");
  const at = (dir: string) => path.join(root, dir, "*");

  return {
    ...parsed.options,
    noEmit: true,
    paths: {
      "@/components/ui/*": [path.join(root, stockDir(variant), "ui", "*")],
      "@/registry/bases/*": [at(STOCK_ROOT)],
      "@/app/(create)/components/icon-placeholder": [
        path.join(root, sourceDir(SHARED_VARIANT), "lib/icon-placeholder.tsx"),
      ],
      "@/*": [at(stockDir(variant)), at(sourceDir(SHARED_VARIANT))],
      ...installedImportPaths(root, items),
    },
  };
}

interface CatalogItem {
  name: string;
  type: string;
  files?: { path: string; target?: string }[];
}

// Every item a variant ships, read off the built catalog.
function catalogItems(root: string, variant: Variant): CatalogItem[] {
  const styles = path.join(root, STATIC_OUT_DIR, "styles");
  if (!fs.existsSync(styles)) return [];
  const style = fs
    .readdirSync(styles)
    .find((dir) => dir.startsWith(`${variant}-`));
  if (!style) return [];

  return (
    JSON.parse(
      fs.readFileSync(path.join(styles, style, "registry.json"), "utf8"),
    ) as { items: CatalogItem[] }
  ).items;
}

// Source paths of every .ts/.tsx file a variant ships.
function publishedFiles(root: string, variant: Variant): string[] {
  const files = new Set<string>();
  for (const item of catalogItems(root, variant))
    for (const file of item.files ?? [])
      if (/\.tsx?$/.test(file.path)) files.add(file.path);

  return [...files].sort();
}

// Problems in published files only: vendored shadcn source is shadcn's to fix.
function checkStrictness(root: string, variant: Variant): string[] {
  const files = publishedFiles(root, variant);
  if (files.length === 0) return [];
  const options: ts.CompilerOptions = {
    ...compilerOptions(root, variant, catalogItems(root, variant)),
    ...TEMPLATE_STRICTNESS,
  };
  const published = new Set(files.map((file) => path.join(root, file)));
  const program = ts.createProgram([...published], options);

  return ts
    .getPreEmitDiagnostics(program)
    .filter((d) => d.file && published.has(path.resolve(d.file.fileName)))
    .map((d) => {
      const { line } = d.file!.getLineAndCharacterOfPosition(d.start ?? 0);
      const text = ts.flattenDiagnosticMessageText(d.messageText, "\n");

      return `${variant}: ${path.relative(root, d.file!.fileName)}:${line + 1} TS${d.code} ${text.split("\n")[0]}`;
    });
}

const problems = VARIANTS.flatMap((variant) =>
  checkStrictness(repoRoot, variant),
);
for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exitCode = 1;

console.log(
  `shadcn template strictness: ${problems.length} problem(s) in published files`,
);
