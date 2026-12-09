// Manifest factory: the path/target/type conventions live here once, so a
// _registry.ts states only what genuinely differs from item to item.
import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  CILO_TARGET,
  ITEM_NAME,
  KIND_DIRS,
  COMPONENT_DIRS,
  COMPONENT_NAME,
  STOCK_PRIMITIVES,
  componentDir,
  sourceDir,
} from "@cilo/registry-meta";

import type { ComponentFileType } from "@cilo/registry-meta";

import type { Item, ItemSpec, ComponentSpec, Scope } from "./types";

// Repo-relative source paths are read from the checkout root, whatever the process cwd.
const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));

// The shadcn CLI maps a light/dark token to --color-<name> only when its value reads as a colour
// (oklch, rgb, hsl, #); a colour written any other way is named in cssVars.theme here instead.
function withColourTheme(cssVars: Item["cssVars"]): Item["cssVars"] {
  if (!cssVars) return cssVars;
  const theme = { ...cssVars.theme };
  for (const vars of [cssVars.light, cssVars.dark]) {
    for (const [name, value] of Object.entries(vars ?? {})) {
      const key = `color-${name}`;
      if (key in theme || readsAsColour(value) || !isColour(value)) continue;
      theme[key] = `var(--${name})`;
    }
  }

  return Object.keys(theme).length > 0 ? { ...cssVars, theme } : cssVars;
}

const readsAsColour = (value: string) =>
  /^(?:hsl|rgb|#|oklch)/.test(value) || value.includes("--color-");

// A colour the CLI does not recognise: a mix, a light-dark pair, another colour space, or a token
// that is not a length, a font, a shadow or a timing.
const isColour = (value: string) =>
  /^(?:color-mix|light-dark|oklab|lab|lch|hwb|color)\(|^(?:transparent|currentcolor)$/i.test(
    value,
  ) ||
  /^var\(--(?!radius|spacing|font|text|leading|tracking|shadow|ease|duration|blur)[a-z0-9-]+\)$/.test(
    value,
  );

// A block is filed under the family its name carries (b-<family>-<n>).
function itemFamily(name: string): string {
  const match = ITEM_NAME.exec(name);
  if (!match) throw new Error(`"${name}" must be named b-<family>-<n>`);

  return match[1]!;
}

// A component's folder is its core item's name: the core is named after the component, a part
// <component>-<part>, so the folder is the longest name prefix that is a folder under components/.
function componentFolder(name: string, folders: readonly string[]): string {
  const folder = folders
    .filter((dir) => name === dir || name.startsWith(`${dir}-`))
    .sort((a, b) => b.length - a.length)[0];
  if (!folder)
    throw new Error(
      `${name}: no components/<component>/ folder its name starts with`,
    );

  return folder;
}

// .tsx is a part's UI, use-*.ts a hook, any other .ts plain code; each lands in its type's
// directory (COMPONENT_DIRS), so a ui file shares a workspace with its packages in a monorepo.
function componentFileType(file: string): ComponentFileType {
  if (file.endsWith(".tsx")) return "registry:ui";
  if (/^use-[\w-]+\.ts$/.test(file)) return "registry:hook";
  if (file.endsWith(".ts")) return "registry:lib";
  throw new Error(`${file}: a component ships .tsx and .ts files only`);
}

// shadcn's registry docs ask for a short title and a concise description (its CLI lists the first
// 80 characters).
const MAX_TITLE = 40;
const MAX_DESCRIPTION = 200;

function assertText(
  name: string,
  spec: { title: string; description: string },
): void {
  if (spec.title.length > MAX_TITLE)
    throw new Error(`${name}: a title is at most ${MAX_TITLE} characters`);
  if (spec.description.length > MAX_DESCRIPTION)
    throw new Error(
      `${name}: a description is at most ${MAX_DESCRIPTION} characters`,
    );
}

export function defineItems(scope: Scope) {
  // shadcn's own split: a component is fed through props (dashboard-01's data-table), a block
  // carries its content (chart-area-default); the CLI installs both under components.
  const block = (name: string, spec: ItemSpec): Item => {
    const family = itemFamily(name);
    if (spec.shadcnAdapted && !spec.shadcnExample)
      throw new Error(
        `${name}: shadcnAdapted needs the shadcnExample it adapts`,
      );
    assertText(name, spec);
    const meta = {
      ...(spec.shadcnExample ? { shadcnExample: spec.shadcnExample } : {}),
      ...(spec.shadcnAdapted ? { shadcnAdapted: spec.shadcnAdapted } : {}),
    };
    const categories = spec.categories ?? [];

    return {
      name,
      type: "registry:block",
      ...(categories.length > 0 && { categories }),
      title: spec.title,
      description: spec.description,
      ...(spec.docs && { docs: spec.docs }),
      ...(spec.deps && { registryDependencies: spec.deps }),
      ...(spec.npm && { dependencies: spec.npm }),
      files: [
        {
          path: `${sourceDir(scope.variant)}/${KIND_DIRS.block}/${family}/${name}.tsx`,
          type: "registry:block",
          target: `${CILO_TARGET}/${name}.tsx`,
        },
      ],
      ...(spec.cssVars && { cssVars: withColourTheme(spec.cssVars) }),
      ...(Object.keys(meta).length > 0 && { meta }),
    } as Item;
  };

  // A component part is an item of files in components/<component>/, each installed at
  // <its type's directory>/cilo/<component>/<file>, typed by its main file (files[0]).
  const component = (name: string, spec: ComponentSpec): Item => {
    if (
      !COMPONENT_NAME.test(name) ||
      (STOCK_PRIMITIVES as readonly string[]).includes(name)
    )
      throw new Error(
        `${name}: a component is named <component>[-<part>], never a stock shadcn name`,
      );
    if (spec.files.length === 0)
      throw new Error(`${name}: a component item ships at least one file`);
    const root = componentDir();
    const folder = componentFolder(
      name,
      readdirSync(path.join(REPO_ROOT, root), { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name),
    );
    assertText(name, spec);
    const categories = spec.categories ?? [];

    return {
      name,
      type: componentFileType(spec.files[0]!),
      ...(categories.length > 0 && { categories }),
      title: spec.title,
      description: spec.description,
      ...(spec.docs && { docs: spec.docs }),
      ...(spec.deps && { registryDependencies: spec.deps }),
      ...(spec.npm && { dependencies: spec.npm }),
      files: spec.files.map((file) => ({
        path: `${root}/${folder}/${file}`,
        type: componentFileType(file),
        target: `${COMPONENT_DIRS[componentFileType(file)].target}/${folder}/${file}`,
      })),
      ...(spec.cssVars && { cssVars: withColourTheme(spec.cssVars) }),
      meta: {
        component: folder,
        ...(spec.main ? { main: spec.main } : {}),
      },
    } as Item;
  };

  return {
    block,
    component,
  };
}
