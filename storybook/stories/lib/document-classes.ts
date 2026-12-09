import { DEFAULT_STYLE } from "@cilo/registry-meta";

import { DEFAULT_THEME } from "./themes";

export const MODES = ["light", "dark"] as const;
const DARK_CLASS = "dark";

interface PreviewGlobals {
  style?: string;
  theme?: string;
  mode?: string;
}

function styleClass(style: string) {
  return `style-${style}`;
}

function themeClass(theme: string) {
  return `theme-${theme}`;
}

// Exactly what preview.ts puts on <html> for a set of toolbar globals — every
// stock style sheet is wrapped (nova too), the default palette is :root.
export function documentClasses({ style, theme, mode }: PreviewGlobals) {
  return [
    styleClass(style ?? DEFAULT_STYLE),
    theme && theme !== DEFAULT_THEME ? themeClass(theme) : null,
    mode === "dark" ? DARK_CLASS : null,
  ].filter((value): value is string => value !== null);
}
