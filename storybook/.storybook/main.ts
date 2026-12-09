import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import type { StorybookConfig } from "@storybook/react-vite";
import {
  PRIMARY_VARIANT,
  SHARED_VARIANT,
  STOCK_ROOT,
  STOCK_UI_IMPORT,
  sourceDir,
  stockDir,
} from "@cilo/registry-meta";

import { registryResolverPlugin } from "./registry-resolver-plugin.ts";

const configDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(configDir, "../..");
// Blocks import stock primitives ("@/components/ui/x") from the vendored shadcn source.
const stockRoot = path.join(repoRoot, STOCK_ROOT);
const stockBaseDir = path.join(repoRoot, stockDir(PRIMARY_VARIANT));
const sharedDir = path.join(repoRoot, sourceDir(SHARED_VARIANT));
// "@/…" tries the stock source, then the registry's blocks, then its shared files.
const dirs = [
  stockBaseDir,
  path.join(repoRoot, sourceDir(PRIMARY_VARIANT)),
  sharedDir,
];
// Written by `pnpm generate:blocks`: the source file of each file an item installs.
const blocks = Object.fromEntries(
  Object.entries(
    JSON.parse(
      fs.readFileSync(path.join(configDir, "blocks.generated.json"), "utf8"),
    ) as Record<string, string>,
  ).map(([name, file]) => [name, path.join(repoRoot, file)]),
);

export default {
  stories: [{ directory: "../stories", files: "**/*.stories.@(ts|tsx)" }],
  // Controls/Actions/backgrounds ship in Storybook core since v8 — no
  // addon-essentials/addon-docs package needed.
  addons: [],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  // Wires the registry source dirs above into Vite's module resolution —
  // see registry-resolver.ts for the actual rules.
  async viteFinal(viteConfig) {
    // Without tailwindcss() here, @import "tailwindcss" falls back to a
    // raw CSS import with no JIT compile, so no utilities get generated.
    viteConfig.resolve ??= {};
    viteConfig.plugins ??= [];
    viteConfig.plugins.push(
      tailwindcss(),
      registryResolverPlugin({
        dirs,
        prefixes: {
          [`${STOCK_UI_IMPORT}/`]: path.join(stockBaseDir, "ui"),
          "@/registry/bases/": stockRoot,
          "@/app/(create)/components/icon-placeholder": path.join(
            sharedDir,
            "lib/icon-placeholder.tsx",
          ),
        },
        blocks,
      }),
    );
    // Registry source resolves react via root's node_modules; dedupe pins it to
    // the app's copy so a version split could never load React twice.
    viteConfig.resolve.dedupe = [
      ...(viteConfig.resolve.dedupe ?? []),
      "react",
      "react-dom",
    ];
    // Libraries' "use client" means nothing in this client-only bundle; Vite warns once per
    // file (2000+), which buries every real warning in the build log.
    viteConfig.build ??= {};
    const onwarn = viteConfig.build.rolldownOptions?.onwarn;
    viteConfig.build.rolldownOptions = {
      ...viteConfig.build.rolldownOptions,
      onwarn(warning, warn) {
        if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
        if (onwarn) onwarn(warning, warn);
        else warn(warning);
      },
    };
    return viteConfig;
  },
} satisfies StorybookConfig;
