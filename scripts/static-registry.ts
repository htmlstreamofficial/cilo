import fs from "node:fs/promises";
import path from "node:path";

import { loadRegistry, loadRegistryItem } from "shadcn/registry";
import {
  registrySchema,
  registryItemSchema,
  type RegistryItem,
} from "shadcn/schema";

import {
  CILO_TARGET,
  COMBINED_THEMES,
  COMPONENT_DIRS,
  SAFE_ITEM_NAME,
  SOURCE_ROOT,
  STATIC_OUT_DIR,
  STOCK_PRIMITIVES,
  VARIANTS,
  importOfTarget,
  installsCode,
  manifestPath,
  componentDir,
  stockDir,
  type ComponentFileType,
  type Variant,
} from "@cilo/registry-meta";

import { BLOCK_NAME } from "./constants";

import { rootParams } from "./block-architecture";
import { blockExports } from "./block-layout";
import { clientCalls } from "./client-calls";
import {
  iconImportAboveDirective,
  iconNameClashes,
  needsUseClient,
} from "./icon-names";
import { CANONICAL_FORMS, nonCanonicalImports } from "./import-forms";
import { installNotes } from "./install-notes";
import { undeclaredPackages, unusedPackages } from "./npm-imports";
import { stockItems, stockNames } from "./stock-items";
import { publishDirectory, recoverPublication } from "./publish-directory";
import { hasStyleMarkers } from "./style-markers";

async function writeJson(file: string, value: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });

  await fs.writeFile(file, `${JSON.stringify(value)}\n`);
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

// Code of ours: a block or a component part, installed under cilo/ of its folder.
function isOwnCode(item: RegistryItem): boolean {
  return installsCode(item);
}

// A component part's main file exports the component named after the part (data-table-pagination →
// DataTablePagination), or the export its spec names as main; main itself never ships.
function withMainExport(item: RegistryItem): RegistryItem {
  const source = item.files?.[0]?.content;
  if (!isOwnCode(item) || !source) return item;
  const { main: named, ...meta } = item.meta ?? {};
  if (!meta.component) return item;
  const main = named ?? pascalCase(item.name);
  if (!blockExports(source, main).includes(main))
    throw new Error(
      `${item.name}: its main file exports no ${main}; name its main export in component() as main`,
    );

  return { ...item, meta };
}

function pascalCase(name: string): string {
  return name.replace(/(?:^|-)([a-z0-9])/g, (_, c: string) => c.toUpperCase());
}

// Appends what the item needs from the app around it to any docs it already has.
function withInstallNotes(item: RegistryItem): RegistryItem {
  const source = (item.files ?? [])
    .map((file) => file.content ?? "")
    .join("\n");
  const notes = isOwnCode(item) ? installNotes(source) : [];
  if (notes.length === 0) return item;

  return { ...item, docs: [item.docs, ...notes].filter(Boolean).join("\n\n") };
}

// The CLI drops "use client" for rsc:false projects only when the statement reads exactly as
// shadcn writes it, with no semicolon; the source keeps Prettier's form.
const USE_CLIENT_STATEMENT = /^["']use client["'];/;

function withShadcnDirective(item: RegistryItem): RegistryItem {
  return {
    ...item,
    files: item.files?.map((file) =>
      file.content === undefined
        ? file
        : {
            ...file,
            content: file.content.replace(USE_CLIENT_STATEMENT, '"use client"'),
          },
    ),
  };
}

function catalogItem(item: RegistryItem): RegistryItem {
  return {
    ...item,
    files: item.files?.map(({ content: _content, ...file }) => file),
  };
}

// An item ships only files from the registry's own source tree.
function assertFilesWithinRegistry(item: RegistryItem, repoRoot: string): void {
  const root = path.resolve(repoRoot, SOURCE_ROOT);

  for (const file of item.files ?? []) {
    const resolved = path.resolve(repoRoot, file.path);
    const inside = resolved === root || resolved.startsWith(root + path.sep);

    if (!inside) {
      throw new Error(
        `${item.name}: file ${file.path} resolves outside ${SOURCE_ROOT} (${resolved})`,
      );
    }
  }
}

// A bare name resolves against shadcn's own registry in the consumer's variant, so it must
// be a stock item shadcn ships there; an @cilo/ one an item of this registry.
function assertDependencyResolvable(
  dep: string,
  names: Set<string>,
  variantStock: Set<string>,
  where: string,
) {
  if (!dep.includes("/")) {
    if (!(STOCK_PRIMITIVES as readonly string[]).includes(dep)) {
      throw new Error(
        `${where}: bare dependency ${dep} is not a stock shadcn item`,
      );
    }
    if (!variantStock.has(dep)) {
      throw new Error(`${where}: shadcn ships no ${dep} for this variant`);
    }
    return;
  }
  const name = /^@cilo\/(.+)$/.exec(dep)?.[1];
  if (!name) {
    throw new Error(
      `${where}: dependency ${dep} must be a stock name or @cilo/<name>`,
    );
  }

  if (!names.has(name)) {
    throw new Error(`${where}: dependency ${dep} is not in the registry`);
  }
}

// A cn-* marker needs a style sheet that only exists for shadcn's own primitives;
// an item of ours styles them through className instead.
function assertNoStyleMarkers(item: RegistryItem, where: string) {
  if (hasStyleMarkers(item)) {
    throw new Error(
      `${where}/${item.name}: cn-* marker classes are for stock primitives only — use Tailwind classes`,
    );
  }
}

// The CLI maps these imports to the consumer's aliases by rule; any other form would install
// fine and fail to resolve in their project. An item may also import a file an item it depends
// on installs, and a file of its own, as shadcn's dashboard-01 does: a component's by its alias, since
// packages/ui's NodeNext resolution refuses an extensionless relative import.
function assertCanonicalImports(
  item: RegistryItem,
  modulesOf: (name: string) => string[],
  where: string,
) {
  const modules = [
    ...installedFiles(item),
    ...(item.registryDependencies ?? []).flatMap((dep) => {
      const name = /^@cilo\/(.+)$/.exec(dep)?.[1];

      return name ? modulesOf(name) : [];
    }),
  ];
  const appSide = [
    COMPONENT_DIRS["registry:hook"],
    COMPONENT_DIRS["registry:lib"],
  ];
  const bad = (item.files ?? []).flatMap((file) => {
    // A component's ui file lands in packages/ui in a monorepo: its hooks and lib land in the app.
    const ui = file.target?.startsWith(
      `${COMPONENT_DIRS["registry:ui"].target}/`,
    );

    return nonCanonicalImports(file.content ?? "", {
      modules: ui
        ? modules.filter(
            (module) =>
              !appSide.some((dir) => module.startsWith(`${dir.import}/`)),
          )
        : modules,
    });
  });

  if (bad.length > 0) {
    throw new Error(
      `${where}/${item.name}: imports ${[...new Set(bad)].join(", ")} — allowed: ${CANONICAL_FORMS}`,
    );
  }
}

interface DependencyVersions {
  // Root package.json ranges: what the repo installs and the typecheck runs on.
  ranges: Readonly<Record<string, string>>;
  // Exact versions shadcn's own items pin ("recharts@3.8.0"): what a consumer gets.
  pins: Readonly<Record<string, string>>;
  // Each stock item's versioned packages ({ calendar: { "react-day-picker": "latest" } }): the
  // CLI installs a stock dependency's spec first, so a block's own spec for that package is dead.
  stock: Readonly<Record<string, Readonly<Record<string, string>>>>;
}

// An npm dependency ships with the version this repo installs it at: the spec of a stock item it
// depends on that versions the package, else shadcn's exact pin (the root must install exactly
// that), otherwise ^ the root version.
function withDependencyVersions(
  item: RegistryItem,
  { ranges, pins, stock }: DependencyVersions,
  where: string,
): RegistryItem {
  const fail = (message: string): never => {
    throw new Error(`${where}/${item.name}: ${message}`);
  };
  const stockSpec = (name: string) =>
    (item.registryDependencies ?? [])
      .map((dep) => stock[dep]?.[name])
      .find(Boolean);
  const pin = (specs: string[] | undefined) =>
    specs?.map((spec) => {
      const at = spec.indexOf("@", 1);
      const given = at === -1 ? undefined : spec.slice(at + 1);
      const name = at === -1 ? spec : spec.slice(0, at);
      const fromStock = stockSpec(name);
      if (given !== undefined) {
        if (fromStock && fromStock !== given)
          fail(
            `declares ${spec}, but its stock dependency installs ${name}@${fromStock} first`,
          );

        return spec;
      }
      const range = ranges[spec];
      if (!range) {
        fail(`npm dependency ${spec} is not installed at the repo root`);
      }
      if (fromStock && !/^\d+\.\d+\.\d+$/.test(fromStock))
        return `${spec}@${fromStock}`;
      const exact = pins[spec];
      if (exact) {
        if (range !== exact) {
          fail(
            `shadcn pins ${spec}@${exact}; the repo root must install exactly ${exact}, not ${range}`,
          );
        }

        return `${spec}@${exact}`;
      }
      const version = /^[\^~]?(\d+\.\d+\.\d+)$/.exec(range!)?.[1];

      return version
        ? `${spec}@^${version}`
        : fail(
            `root range ${range} for ${spec} is not a plain version to ship`,
          );
    });

  return {
    ...item,
    ...(item.dependencies && { dependencies: pin(item.dependencies) }),
  };
}

// The repo root's ranges, shadcn's pins and each stock item's versioned packages.
async function dependencyVersions(
  repoRoot: string,
): Promise<DependencyVersions> {
  const pkg = JSON.parse(
    await fs.readFile(path.join(repoRoot, "package.json"), "utf8"),
  ) as {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };

  return {
    ranges: { ...pkg.devDependencies, ...pkg.dependencies },
    pins: await stockPins(repoRoot),
    stock: await stockSpecs(repoRoot),
  };
}

// Every stock item's packages declared with a version, across the variants.
async function stockSpecs(
  repoRoot: string,
): Promise<Record<string, Record<string, string>>> {
  const specs: Record<string, Record<string, string>> = {};
  for (const variant of VARIANTS) {
    for (const item of await stockItems(repoRoot, variant)) {
      for (const dep of item.dependencies ?? []) {
        const at = dep.indexOf("@", 1);
        if (at === -1) continue;
        (specs[item.name] ??= {})[dep.slice(0, at)] = dep.slice(at + 1);
      }
    }
  }

  return specs;
}

// Stock primitives that draw icons without being client modules, across the variants.
async function stockIconPrimitives(repoRoot: string): Promise<Set<string>> {
  const names = new Set<string>();
  for (const variant of VARIANTS) {
    const dir = path.join(repoRoot, stockDir(variant), "ui");
    for (const file of await fs.readdir(dir)) {
      if (!file.endsWith(".tsx")) continue;
      const source = await fs.readFile(path.join(dir, file), "utf8");
      if (needsUseClient(source)) names.add(file.slice(0, -".tsx".length));
    }
  }

  return names;
}

// One variant's stock ui modules marked "use client".
async function stockClientModules(
  repoRoot: string,
  variant: Variant,
): Promise<Set<string>> {
  const names = new Set<string>();
  const dir = path.join(repoRoot, stockDir(variant), "ui");
  for (const file of await fs.readdir(dir)) {
    if (!file.endsWith(".tsx")) continue;
    const source = await fs.readFile(path.join(dir, file), "utf8");
    if (/^\s*["']use client["']/.test(source))
      names.add(file.slice(0, -".tsx".length));
  }

  return names;
}

// A Server Component can't call a client module's function, so a block that does is a client one.
function assertClientCalls(
  item: RegistryItem,
  clientModules: ReadonlySet<string>,
  where: string,
) {
  const calls = (item.files ?? []).flatMap((file) =>
    clientCalls(file.content ?? "", clientModules),
  );

  if (calls.length > 0) {
    throw new Error(
      `${where}/${item.name}: calls ${calls.join(", ")} from a "use client" stock module, so it starts with "use client"`,
    );
  }
}

// shadcn's hook files are named use-*.ts and typed registry:hook; a .ts module exporting a hook
// under any other name is listed as a lib, and pulls client code into what a server imports.
function hooksOutsideHookFiles(item: RegistryItem): string[] {
  return (item.files ?? [])
    .filter(
      (file) =>
        file.path.endsWith(".ts") && !/(^|\/)use-[\w-]+\.ts$/.test(file.path),
    )
    .filter((file) =>
      /^export (?:async )?(?:function|const) use[A-Z]/m.test(
        file.content ?? "",
      ),
    )
    .map((file) => file.path);
}

function assertHookFiles(item: RegistryItem, where: string) {
  const files = hooksOutsideHookFiles(item);

  if (files.length > 0) {
    throw new Error(
      `${where}/${item.name}: a .ts file exporting a hook is named use-<name>.ts (${files.join(", ")})`,
    );
  }
}

// A block's component reads its content from the block's own constants, as shadcn's blocks do:
// it takes no content props and no children.
async function assertArchitecture(
  items: RegistryItem[],
  repoRoot: string,
  where: string,
) {
  const blocks: { name: string; source: string }[] = [];
  for (const item of items) {
    const file = item.files?.[0];
    if (item.type !== "registry:block" || !BLOCK_NAME.test(item.name) || !file)
      continue;
    const source =
      file.content ??
      (await fs.readFile(path.resolve(repoRoot, file.path), "utf8"));
    blocks.push({ name: item.name, source });
  }
  const offenders = architectureOffenders(blocks);

  if (offenders.length > 0) {
    throw new Error(
      `${where}: ${offenders.length} block(s) break the block architecture:\n  ${offenders.join("\n  ")}`,
    );
  }
}

// Each block's breaches of the shape assertArchitecture holds.
function architectureOffenders(
  blocks: readonly { name: string; source: string }[],
): string[] {
  return blocks.flatMap(({ name, source }) => {
    const component = blockExports(source)[0];
    if (!component) return [];
    const { content, children } = rootParams(source, component);
    const found: string[] = [];
    if (content.length > 0)
      found.push(
        `${name}: ${component} takes content (${content.join(", ")}) — read it from the block's own constant`,
      );
    if (children)
      found.push(
        `${name}: ${component} takes children — drop the children prop`,
      );

    return found;
  });
}

async function stockPins(repoRoot: string): Promise<Record<string, string>> {
  const pins: Record<string, string> = {};
  for (const variant of VARIANTS) {
    for (const spec of (await stockItems(repoRoot, variant)).flatMap(
      (item) => item.dependencies ?? [],
    )) {
      const [, name, version] = /^(@?[^@]+)@(\d+\.\d+\.\d+)$/.exec(spec) ?? [];
      if (!name || !version) continue;
      if (pins[name] && pins[name] !== version) {
        throw new Error(
          `shadcn pins ${name} to both ${pins[name]} and ${version}`,
        );
      }
      pins[name] = version;
    }
  }

  return pins;
}

// shadcn's guideline: an item lists every npm package its files import, and nothing else
function assertNpmDeclared(item: RegistryItem, where: string) {
  const missing = undeclaredPackages(item);
  if (missing.length > 0) {
    throw new Error(
      `${where}/${item.name}: imports ${missing.join(", ")} without declaring it — add it to the block's npm`,
    );
  }
  const unused = unusedPackages(item);
  if (unused.length > 0) {
    throw new Error(
      `${where}/${item.name}: declares ${unused.join(", ")} but imports none of it — drop it`,
    );
  }
}

// Each library's icon name becomes an import once shadcn add resolves IconPlaceholder.
function assertIconNames(
  item: RegistryItem,
  iconPrimitives: ReadonlySet<string>,
  where: string,
) {
  const clashes = (item.files ?? []).flatMap((file) =>
    iconNameClashes(file.content ?? ""),
  );

  if (clashes.length > 0) {
    throw new Error(
      `${where}/${item.name}: icon names that break once resolved — ${clashes.join(", ")}`,
    );
  }
  if (
    isOwnCode(item) &&
    (item.files ?? []).some((file) =>
      needsUseClient(file.content ?? "", iconPrimitives),
    )
  ) {
    throw new Error(
      `${where}/${item.name}: an item with IconPlaceholder starts with "use client" (phosphor can't load in a Server Component)`,
    );
  }
  if (
    (item.files ?? []).some((file) =>
      iconImportAboveDirective(file.content ?? ""),
    )
  ) {
    throw new Error(
      `${where}/${item.name}: IconPlaceholder is its only import, so shadcn add puts the icon import above "use client"`,
    );
  }
}

// IconPlaceholder is resolved to the consumer's iconLibrary at add time, so an
// icon package is declared only when the source really imports it.
function assertIconDependency(item: RegistryItem, where: string) {
  const declared = item.dependencies?.includes("lucide-react") ?? false;
  const imported = (item.files ?? []).some((file) =>
    /from "lucide-react"/.test(file.content ?? ""),
  );

  if (declared !== imported) {
    throw new Error(
      `${where}/${item.name}: lucide-react must be declared exactly when the source imports it`,
    );
  }
}

// The files of ours an item installs, as another item imports them (@/components/cilo/b-card-1,
// @/components/ui/cilo/data-table/data-table).
function installedFiles(item: { files?: { target?: string }[] }): string[] {
  return (item.files ?? []).flatMap((file) => {
    const specifier = importOfTarget(file.target);

    return specifier ? [specifier] : [];
  });
}

// A component's file installs into its component's folder of its type's directory as it is named in the
// source (a ui file under @ui/cilo/<component>/, beside its packages in a monorepo); a block, flat.
function assertComponentTargets(item: RegistryItem, where: string) {
  const root = `${componentDir()}/`;
  for (const file of item.files ?? []) {
    const component = file.path.startsWith(root)
      ? file.path.slice(root.length)
      : undefined;
    const dir = COMPONENT_DIRS[file.type as ComponentFileType] as
      (typeof COMPONENT_DIRS)[ComponentFileType] | undefined;
    const nested = file.target?.startsWith(`${CILO_TARGET}/`)
      ? file.target.slice(CILO_TARGET.length + 1).includes("/")
      : Object.values(COMPONENT_DIRS).some((entry) =>
          file.target?.startsWith(`${entry.target}/`),
        );
    if (
      component === undefined
        ? nested
        : !dir || file.target !== `${dir.target}/${component}`
    )
      throw new Error(
        `${where}/${item.name}: ${file.path} must install at <@ui|@hooks|@lib>/cilo/<component>/<file> by its type from ${root}<component>/<file>, not at ${file.target}`,
      );
    // packages/ui exports its components folder as .tsx only: a plain .ts there resolves nowhere.
    if (dir === COMPONENT_DIRS["registry:ui"] && !file.path.endsWith(".tsx"))
      throw new Error(
        `${where}/${item.name}: ${file.path} — a component's ui file is .tsx (a .ts is its hook or lib)`,
      );
    if (component !== undefined && component.split("/").length !== 2)
      throw new Error(
        `${where}/${item.name}: ${file.path} — a component's folder is flat (shadcn add --path flattens subfolders)`,
      );
  }
}

// The CLI keeps the last of two files written to one path, so a file belongs to one item only.
function assertTargetsUnique(items: RegistryItem[], label: string): void {
  const owners = new Map<string, string>();
  for (const item of items)
    for (const target of installedFiles(item)) {
      const owner = owners.get(target);
      if (owner && owner !== item.name)
        throw new Error(
          `${label}: ${owner} and ${item.name} both install ${target}`,
        );
      owners.set(target, item.name);
    }
}

// Builds the registry from its source tree into r/.
export async function buildRegistry(repoRoot: string): Promise<void> {
  const outRoot = path.join(repoRoot, STATIC_OUT_DIR);
  await recoverPublication(outRoot);
  await fs.mkdir(path.dirname(outRoot), { recursive: true });
  const staging = await fs.mkdtemp(
    path.join(path.dirname(outRoot), ".registry-build-"),
  );
  // mkdtemp makes the folder owner-only; r/ is served and copied, so it is world-readable.
  await fs.chmod(staging, 0o755);
  const styles: { name: string; registry: string }[] = [];
  const versions = await dependencyVersions(repoRoot);
  const iconPrimitives = await stockIconPrimitives(repoRoot);

  try {
    for (const family of VARIANTS) {
      const registryFile = path.join(repoRoot, manifestPath(family));

      if (!(await exists(registryFile))) continue;

      const registry = await loadRegistry({ cwd: repoRoot, registryFile });
      const names = new Set(registry.items.map((item) => item.name));
      if (names.size !== registry.items.length)
        throw new Error(`${family}: duplicate registry item names`);

      const installed = new Map(
        registry.items.map((item) => [item.name, installedFiles(item)]),
      );
      const modulesOf = (name: string) => installed.get(name) ?? [];
      const variantStock = await stockNames(repoRoot, family);
      const clientModules = await stockClientModules(repoRoot, family);
      const items: RegistryItem[] = [];
      for (const stub of registry.items) {
        if (!SAFE_ITEM_NAME.test(stub.name) || stub.name === "registry") {
          throw new Error(
            `${family}: invalid or reserved item name ${stub.name}`,
          );
        }
        for (const dep of stub.registryDependencies ?? []) {
          assertDependencyResolvable(
            dep,
            names,
            variantStock,
            `${family}/${stub.name}`,
          );
        }
        const loaded = await loadRegistryItem(stub.name, {
          cwd: repoRoot,
          registryFile,
        });
        const item = withInstallNotes(
          withMainExport(withShadcnDirective(loaded)),
        );
        assertIconDependency(item, family);
        assertNoStyleMarkers(item, family);
        assertComponentTargets(item, family);
        assertCanonicalImports(item, modulesOf, family);
        assertNpmDeclared(item, family);
        assertIconNames(item, iconPrimitives, family);
        assertClientCalls(item, clientModules, family);
        assertHookFiles(item, family);
        assertFilesWithinRegistry(item, repoRoot);
        items.push(withDependencyVersions(item, versions, family));
      }
      await assertArchitecture(items, repoRoot, family);
      assertTargetsUnique(items, family);

      const catalog = {
        $schema: "https://ui.shadcn.com/schema/registry.json",
        ...registrySchema.parse({
          name: registry.name,
          homepage: registry.homepage,
          items: items.map(catalogItem),
        }),
      };
      // Every style serves the same item: the style lives in the stock primitive.
      const emit = async (segment: string) => {
        const dir = path.join(staging, "styles", segment);
        for (const item of items) {
          await writeJson(path.join(dir, `${item.name}.json`), {
            $schema: "https://ui.shadcn.com/schema/registry-item.json",
            ...registryItemSchema.parse(item),
          });
        }
        await writeJson(path.join(dir, "registry.json"), catalog);
      };

      for (const style of COMBINED_THEMES) {
        const segment = `${family}-${style}`;
        await emit(segment);
        styles.push({ name: segment, registry: `./${segment}/registry.json` });
      }
    }

    if (styles.length === 0) throw new Error("No registry variants found");
    await writeJson(path.join(staging, "styles", "index.json"), styles);
    // Retain a recoverable copy until the completed staging tree is in place.
    await publishDirectory(staging, outRoot);
  } finally {
    await fs.rm(staging, { recursive: true, force: true });
  }

  console.log(`wrote ${outRoot} (${styles.length} family/style catalogs)`);
}
