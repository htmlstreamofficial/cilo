// Where each installed file renders from: an item imports another's where it installs (a block as
// "@/components/cilo/<name>", a component file in its type's folder), which only these paths resolve in development.
import path from "node:path";

import { installedModules } from "@cilo/registry-meta";

interface ShippedItem {
  files?: { path: string; target?: string }[];
}

// tsconfig `paths` entries resolving every installed file's import to its source.
export function installedImportPaths(
  root: string,
  items: ShippedItem[],
): Record<string, string[]> {
  return Object.fromEntries(
    Object.entries(installedModules(items)).map(([specifier, file]) => [
      specifier,
      [path.join(root, file)],
    ]),
  );
}
