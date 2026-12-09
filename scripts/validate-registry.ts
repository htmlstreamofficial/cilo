// Runs shadcn's own `registry validate` over every source manifest and every built
// catalog, so a schema rule the CLI enforces fails here first. `pnpm registry:validate`.
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

import { STATIC_OUT_DIR, VARIANTS, manifestPath } from "@cilo/registry-meta";

const run = promisify(execFile);
const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const shadcn = path.join(repoRoot, "node_modules", ".bin", "shadcn");
const PARALLEL = 8;

async function exists(file: string): Promise<boolean> {
  try {
    await fs.access(file);

    return true;
  } catch {
    return false;
  }
}

// Repo-root-relative registry.json files: each variant's manifest, each built style.
async function registryFiles(root: string): Promise<string[]> {
  const files: string[] = [];
  for (const variant of VARIANTS) {
    const manifest = manifestPath(variant);
    if (await exists(path.join(root, manifest))) files.push(manifest);
  }
  const styles = path.join(STATIC_OUT_DIR, "styles");
  if (!(await exists(path.join(root, styles)))) return files;
  for (const style of (await fs.readdir(path.join(root, styles))).sort()) {
    const catalog = path.join(styles, style, "registry.json");
    if (await exists(path.join(root, catalog))) files.push(catalog);
  }

  return files;
}

async function validate(file: string): Promise<string | undefined> {
  try {
    await run(shadcn, ["registry", "validate", file, "--cwd", repoRoot], {
      maxBuffer: 16 * 1024 * 1024,
    });

    return undefined;
  } catch (error) {
    const { stdout = "", stderr = "" } = error as {
      stdout?: string;
      stderr?: string;
    };

    return `${file}\n${stdout}${stderr}`.trim();
  }
}

async function main() {
  const files = await registryFiles(repoRoot);
  const failures: string[] = [];
  for (let i = 0; i < files.length; i += PARALLEL) {
    const batch = await Promise.all(files.slice(i, i + PARALLEL).map(validate));
    failures.push(...batch.filter((f): f is string => Boolean(f)));
  }
  if (failures.length > 0) {
    console.error(failures.join("\n\n"));
    process.exitCode = 1;
  }

  console.log(
    `shadcn registry validate: ${files.length - failures.length}/${files.length} registry files valid`,
  );
}

await main();
