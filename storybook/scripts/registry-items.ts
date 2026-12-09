import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { PRIMARY_VARIANT, sourceDir } from "@cilo/registry-meta";

export const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
// Where the generators write: this app's .storybook folder.
export const configDir = path.join(repoRoot, "storybook/.storybook");

export interface CssVars {
  theme?: Record<string, string>;
  light?: Record<string, string>;
  dark?: Record<string, string>;
}

// The slice of a registry item this app reads; the real type is shadcn's
// Registry["items"][number], a dependency this app deliberately doesn't take.
export interface RegistryItem {
  name: string;
  type: string;
  cssVars?: CssVars;
  files?: { path: string; target?: string }[];
}

// Loads the registry's authored manifest (the `items` its _registry.ts exports),
// not the built registry.json, so source edits need no build.
export async function loadManifestItems(): Promise<RegistryItem[]> {
  const manifest = path.join(
    repoRoot,
    sourceDir(PRIMARY_VARIANT),
    "_registry.ts",
  );
  const { items } = (await import(pathToFileURL(manifest).href)) as {
    items: RegistryItem[];
  };

  return items;
}
