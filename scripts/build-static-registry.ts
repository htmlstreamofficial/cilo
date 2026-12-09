// Builds the registry into installable per-family/style JSON in r/. `--watch` rebuilds on any
// change under the source root.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SOURCE_ROOT } from "@cilo/registry-meta";

import { buildRegistry } from "./static-registry";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const WATCH_DEBOUNCE_MS = 300;

// _registry.ts modules are cached once imported, so manifests regenerate in a
// child process on every change instead of inside this long-lived one.
function regenerateManifests() {
  const result = spawnSync(
    process.execPath,
    ["--import", "tsx", path.join(repoRoot, "scripts", "build-registry.ts")],
    { stdio: "inherit" },
  );

  if (result.status !== 0) throw new Error("registry:build failed");
}

if (process.argv.includes("--watch")) {
  const watched = [path.join(repoRoot, SOURCE_ROOT)];
  let timer: NodeJS.Timeout | undefined;
  let building = false;
  let dirty = false;

  const rebuild = async () => {
    if (building) {
      dirty = true;

      return;
    }
    building = true;
    try {
      regenerateManifests();
      await buildRegistry(repoRoot);
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
    } finally {
      building = false;
      if (dirty) {
        dirty = false;
        void rebuild();
      }
    }
  };

  await rebuild();
  console.log(`watching ${watched.join(", ")}`);
  for (const dir of watched) {
    fs.watch(dir, { recursive: true }, (_event, file) => {
      // Generated manifests are written by the rebuild itself — never re-trigger on them.
      if (file?.endsWith("registry.json")) return;
      clearTimeout(timer);
      timer = setTimeout(() => void rebuild(), WATCH_DEBOUNCE_MS);
    });
  }
} else {
  await buildRegistry(repoRoot);
}
