// Generates every variant's registry.json from its typed _registry.ts —
// catalog shape only. Run via `pnpm registry:build`.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import {
  REGISTRY_HOMEPAGE,
  REGISTRY_NAME,
  VARIANTS,
  manifestPath,
  sourceDir,
} from "@cilo/registry-meta";
import { type Registry } from "shadcn/schema";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

// Injects the standard per-item $schema so _registry.ts entries don't need to repeat it.
function withItemSchema(items: Registry["items"]) {
  return items.map((item) => ({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
  }));
}

async function exists(file: string): Promise<boolean> {
  try {
    await fs.access(file);

    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;

    return false;
  }
}

async function main() {
  for (const variant of VARIANTS) {
    const source = path.join(repoRoot, sourceDir(variant), "_registry.ts");

    // A variant with no _registry.ts is simply absent.
    if (!(await exists(source))) continue;

    const { items } = (await import(pathToFileURL(source).href)) as {
      items: Registry["items"];
    };
    const manifest = {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: REGISTRY_NAME,
      homepage: REGISTRY_HOMEPAGE,
      items: withItemSchema(items),
    };
    const outFile = path.join(repoRoot, manifestPath(variant));

    await fs.writeFile(
      outFile,
      `${JSON.stringify(manifest, null, 2)}\n`,
      "utf-8",
    );
    console.log(`wrote ${path.relative(repoRoot, outFile)}`);
  }
}

await main();
