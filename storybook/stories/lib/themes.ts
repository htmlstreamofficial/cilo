import { THEMES as REGISTRY_THEMES } from "@/themes";

const THEMES = REGISTRY_THEMES.map((theme) => theme.name);
type Theme = (typeof THEMES)[number];

const flaggedDefaults = REGISTRY_THEMES.filter(
  (theme) => theme.meta?.isCategoryDefault === true,
);
if (flaggedDefaults.length !== 1) {
  throw new Error(
    `expected exactly one registry:theme with meta.isCategoryDefault, found ${flaggedDefaults.length}`,
  );
}

// The palette that owns :root — the registry's own flagged default, so
// ".theme-<default>" is never used as a class (it would be a no-op).
export const DEFAULT_THEME: Theme = flaggedDefaults[0].name;

export const NAMED_THEMES = THEMES.filter((theme) => theme !== DEFAULT_THEME);
