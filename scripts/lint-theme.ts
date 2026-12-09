import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { DEFAULT_STYLE, STATIC_OUT_DIR, VARIANTS } from "@cilo/registry-meta";

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

// The stylesheet components.json names for @shadcn/lint: a customer's theme as an install leaves it,
// every palette token and every token an item declares in cssVars, mapped to --color-* as shadcn init does.
const LINT_THEME = ".lint/theme.css";

type CssVars = {
  light?: Record<string, string>;
  dark?: Record<string, string>;
  theme?: Record<string, string>;
};

function lintThemeCss(items: readonly { cssVars?: CssVars }[]): string {
  const light = new Map<string, string>();
  const theme = new Map<string, string>();
  for (const { cssVars } of items) {
    for (const [name, value] of Object.entries({
      ...cssVars?.dark,
      ...cssVars?.light,
    })) {
      if (!light.has(name)) light.set(name, value);
    }
    for (const [name, value] of Object.entries(cssVars?.theme ?? {})) {
      if (!theme.has(name)) theme.set(name, value);
    }
  }
  for (const name of light.keys()) {
    if (!theme.has(`color-${name}`))
      theme.set(`color-${name}`, `var(--${name})`);
  }

  const block = (selector: string, vars: Map<string, string>) =>
    `${selector} {\n${[...vars].map(([name, value]) => `  --${name}: ${value};`).join("\n")}\n}\n`;

  return [
    '@import "tailwindcss";\n@import "tw-animate-css";\n@import "shadcn/tailwind.css";\n',
    '@import "../registry/shadcn/typeset/typeset.css";\n',
    block(":root", light),
    block("@theme inline", theme),
  ].join("\n");
}

function builtItems(): { cssVars?: CssVars }[] {
  const dir = path.join(
    repoRoot,
    STATIC_OUT_DIR,
    "styles",
    `${VARIANTS[0]}-${DEFAULT_STYLE}`,
  );
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".json") && file !== "registry.json")
    .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")));
}

function writeLintTheme() {
  const out = path.join(repoRoot, LINT_THEME);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, lintThemeCss(builtItems()));
}

writeLintTheme();
