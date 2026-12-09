import path from "node:path";
import { pathToFileURL } from "node:url";

import { stockDir, type Variant } from "@cilo/registry-meta";

interface StockItem {
  name: string;
  dependencies?: string[];
}

// The items shadcn ships for one variant, from the vendored {ui,hooks,lib}/_registry.ts.
export async function stockItems(
  root: string,
  variant: Variant,
): Promise<StockItem[]> {
  const files = ["ui", "hooks", "lib"].map((folder) =>
    path.join(root, stockDir(variant), folder, "_registry.ts"),
  );
  const items: StockItem[] = [];
  for (const file of files) {
    const module = (await import(pathToFileURL(file).href)) as Record<
      string,
      StockItem[]
    >;
    items.push(...Object.values(module).flat());
  }

  return items;
}

export async function stockNames(
  root: string,
  variant: Variant,
): Promise<Set<string>> {
  const items = await stockItems(root, variant);

  return new Set(items.map((item) => item.name));
}
