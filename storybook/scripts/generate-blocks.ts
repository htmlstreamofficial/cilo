import fs from "node:fs";
import path from "node:path";

import { installedModules } from "@cilo/registry-meta";

import { configDir, loadManifestItems } from "./registry-items";

const outFile = path.join(configDir, "blocks.generated.json");

// Which file each installed file renders from, by the import that reaches it
// (a block's "@/components/cilo/<name>", a component file's by its type's folder).
const items = await loadManifestItems();
const blocks = installedModules(items);

fs.writeFileSync(outFile, `${JSON.stringify(blocks, null, 2)}\n`);
console.log(
  `wrote ${path.relative(process.cwd(), outFile)} (${Object.keys(blocks).length} installed files)`,
);
