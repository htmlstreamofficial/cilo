import fs from "node:fs";
import path from "node:path";

export interface RegistryDirs {
  // Every registry source dir in "@/..." priority order — append here, not
  // a new named field, to wire in another source folder.
  dirs: string[];
  // Exact specifiers or "prefix/" → target, tried before dirs: the vendored
  // shadcn source imports its own repo paths ("@/registry/bases/...").
  prefixes?: Record<string, string>;
}

const RESOLVE_EXTENSIONS = ["", ".tsx", ".ts", "/index.tsx", "/index.ts"];

// An item imports another's file where it installs; the map, keyed by that import, says what renders here.
export function resolveBlockImport(
  source: string,
  blocks: Record<string, string>,
): string | null {
  return Object.hasOwn(blocks, source) ? blocks[source]! : null;
}

// Resolves a "@/..." specifier against the registry's own alias, trying
// each dir in order (mirrors tsconfig.json's own fallback order).
export function resolveRegistryAlias(
  source: string,
  { dirs, prefixes = {} }: RegistryDirs,
): string | null {
  if (!source.startsWith("@/")) return null;
  for (const [prefix, target] of Object.entries(prefixes)) {
    if (source === prefix) return target;
    if (prefix.endsWith("/") && source.startsWith(prefix)) {
      return resolveInDir(target, source.slice(prefix.length));
    }
  }
  const rest = source.slice(2);
  for (const dir of dirs) {
    const found = resolveInDir(dir, rest);
    if (found) return found;
  }
  return null;
}

function resolveInDir(dir: string, rest: string): string | null {
  for (const ext of RESOLVE_EXTENSIONS) {
    const candidate = path.join(dir, rest + ext);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }

  return null;
}
