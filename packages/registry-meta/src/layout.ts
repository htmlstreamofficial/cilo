import {
  CILO_IMPORT,
  CILO_TARGET,
  KIND_DIRS,
  COMPONENT_DIRS,
  SOURCE_ROOT,
  STOCK_ROOT,
} from "./constants.ts";
import type { SourceVariant, Variant } from "./types.ts";

// All paths are POSIX and relative to the repo root; callers join them onto
// whatever absolute root they have.

export function sourceDir(variant: SourceVariant): string {
  return `${SOURCE_ROOT}/${variant}`;
}

export function manifestPath(variant: SourceVariant): string {
  return `${sourceDir(variant)}/registry.json`;
}

// A variant's stock shadcn source, the folder its "@/components/ui/x" imports resolve to in dev.
export function stockDir(variant: Variant): string {
  return `${STOCK_ROOT}/${variant}`;
}

// Components sit beside the variants: registry/cilo/components/<component>/<file>, one flat folder each.
export function componentDir(): string {
  return `${SOURCE_ROOT}/${KIND_DIRS.component}`;
}

interface InstalledFiles {
  files?: { path: string; target?: string }[];
}

// The import that reaches a file of ours by its target: a block's "@components/cilo/<name>.tsx" is
// "@/components/cilo/<name>", a component file's "@ui/cilo/<component>/<file>" "@/components/ui/cilo/<component>/<file>".
export function importOfTarget(target: string | undefined): string | undefined {
  const dirs = [
    { target: CILO_TARGET, import: CILO_IMPORT },
    ...Object.values(COMPONENT_DIRS),
  ];
  const dir = dirs.find((entry) => target?.startsWith(`${entry.target}/`));

  return dir && target
    ? `${dir.import}${target.slice(dir.target.length).replace(/\.tsx?$/, "")}`
    : undefined;
}

// Whether an item installs code of ours: a block, a component or a component part (a theme installs
// nothing).
export function installsCode(item: InstalledFiles): boolean {
  return (item.files ?? []).some(
    (file) => importOfTarget(file.target) !== undefined,
  );
}

// An import of ours → the source file, for every installed file of every item: what an import of
// another item's file resolves to in development.
export function installedModules(
  items: Iterable<InstalledFiles>,
): Record<string, string> {
  const modules: Record<string, string> = {};
  for (const item of items)
    for (const file of item.files ?? []) {
      const specifier = importOfTarget(file.target);
      if (specifier) modules[specifier] = file.path;
    }

  return modules;
}
