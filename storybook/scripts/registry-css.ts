import type { RegistryItem } from "./registry-items";

interface RegistryCssInput {
  // Both path lists are written into the output verbatim, so they must
  // already be relative to the generated file's own directory.
  sourceDirs: string[];
  styleFiles: string[];
  themes: RegistryItem[];
  defaultTheme: string;
  components: RegistryItem[];
}

function cssBlock(selector: string, vars: Record<string, string>) {
  const lines = Object.entries(vars).map(
    ([key, value]) => `  --${key}: ${value};`,
  );

  return `${selector} {\n${lines.join("\n")}\n}`;
}

function nonEmptyBlock(selector: string, vars: Record<string, string>) {
  return Object.keys(vars).length > 0 ? [cssBlock(selector, vars)] : [];
}

// One --color-<token> utility per light/dark token, pointing at the runtime
// variable so a .theme-<name>/.dark ancestor re-resolves it per subtree.
function themeInlineMappings(items: RegistryItem[], themes: RegistryItem[]) {
  const colorKeys = new Set(
    items.flatMap(({ cssVars = {} }) => [
      ...Object.keys(cssVars.light ?? {}),
      ...Object.keys(cssVars.dark ?? {}),
    ]),
  );
  const themeKeys = new Set(
    themes.flatMap((theme) => Object.keys(theme.cssVars?.theme ?? {})),
  );

  return {
    ...Object.fromEntries(
      [...colorKeys].map((key) => [`color-${key}`, `var(--${key})`]),
    ),
    ...Object.fromEntries(
      [...themeKeys].map((key) => [key, `var(--cilo-theme-${key})`]),
    ),
  };
}

// :root for the default palette, .theme-<name> for the others; dark values
// apply whether .dark wraps the theme class or nests inside it.
function themeBlocks(themes: RegistryItem[], defaultTheme: string) {
  return themes.flatMap(({ name, cssVars = {} }) => {
    const selector = name === defaultTheme ? ":root" : `.theme-${name}`;
    const shared = cssVars.theme ?? {};
    const tokens = Object.fromEntries(
      Object.entries(shared).map(([key, value]) => [
        `cilo-theme-${key}`,
        value,
      ]),
    );

    return [
      cssBlock(selector, { ...shared, ...tokens, ...cssVars.light }),
      cssBlock(`${selector}.dark, .dark ${selector}`, { ...cssVars.dark }),
      ...(name === defaultTheme
        ? [cssBlock(".dark", { ...cssVars.dark })]
        : []),
    ];
  });
}

// Every component's own tokens merged into one :root/.dark pair — two items
// disagreeing on a value is a registry bug, so it throws rather than picks.
function componentBlocks(components: RegistryItem[]) {
  const light: Record<string, string> = {};
  const dark: Record<string, string> = {};
  const merge = (
    into: Record<string, string>,
    vars: Record<string, string>,
    name: string,
  ) => {
    for (const [key, value] of Object.entries(vars)) {
      if (key in into && into[key] !== value) {
        throw new Error(
          `cssVars conflict on --${key}: ${name} sets "${value}", an earlier item set "${into[key]}"`,
        );
      }
      into[key] = value;
    }
  };
  for (const { name, cssVars = {} } of components) {
    merge(light, cssVars.light ?? {}, name);
    merge(dark, cssVars.dark ?? {}, name);
  }

  return [...nonEmptyBlock(":root", light), ...nonEmptyBlock(".dark", dark)];
}

export function generateRegistryCss(input: RegistryCssInput): string {
  const { sourceDirs, styleFiles, themes, defaultTheme, components } = input;
  const sections = [
    sourceDirs.map((dir) => `@source "${dir}";`).join("\n"),
    styleFiles.map((file) => `@import "${file}" layer(base);`).join("\n"),
    cssBlock(
      "@theme inline",
      themeInlineMappings([...themes, ...components], themes),
    ),
    // Palettes after the blocks' own tokens: the shadcn CLI never overwrites a variable a palette
    // already set, so a palette's status colors win in a consumer's app too.
    ...componentBlocks(components),
    ...themeBlocks(themes, defaultTheme),
  ];

  return sections.filter(Boolean).join("\n\n") + "\n";
}
