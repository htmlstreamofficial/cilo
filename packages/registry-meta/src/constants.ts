import type { ItemKind, Variant } from "./types.ts";

// The primitive family is an axis of the URL (styles/<variant>-<style>/) with one value today.
export const VARIANTS = ["base"] as const;
export const PRIMARY_VARIANT = "base" as const satisfies Variant;

// nova is the unwrapped default (no .style-* shell); the rest are overrides.
export const DEFAULT_STYLE = "nova" as const;
export const SHARED_THEMES = [
  "lyra",
  "luma",
  "maia",
  "mira",
  "rhea",
  "sera",
  "vega",
] as const;
export const COMBINED_THEMES = [DEFAULT_STYLE, ...SHARED_THEMES] as const;

export const SAFE_ITEM_NAME = /^[a-z0-9][a-z0-9-]*$/;
// What an item is: a block a ready example, a component a part of a library of parts of our own
// (data-table, beam).
export const ITEM_KINDS = ["block", "component"] as const;
export const KIND_DIRS: Record<ItemKind, string> = {
  block: "blocks",
  component: "components",
};
// A block is b-<family>-<n>, each family counting from 1.
export const ITEM_NAME = /^b-(.+)-(\d+)$/;
// A component item carries no kind prefix: its component's name, or <component>-<part>.
export const COMPONENT_NAME = /^(?!b-)[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
// Where a block of ours installs (the CLI maps "@components" to the components alias) and how
// another file imports it: <dir>/<name>.tsx.
export const CILO_TARGET = "@components/cilo";
export const CILO_IMPORT = "@/components/cilo";
// A component's file installs in the shadcn directory of its type, under cilo/<component>/: a ui file sits
// beside the stock ones and the packages they need (packages/ui in a monorepo), imported as such.
export const COMPONENT_DIRS = {
  "registry:ui": { target: "@ui/cilo", import: "@/components/ui/cilo" },
  "registry:hook": { target: "@hooks/cilo", import: "@/hooks/cilo" },
  "registry:lib": { target: "@lib/cilo", import: "@/lib/cilo" },
} as const;
export type ComponentFileType = keyof typeof COMPONENT_DIRS;

// Source layout, relative to the repo root — the one place it is written down.
// Component source itself never uses these (it ships to consumers as-is).
export const SOURCE_ROOT = "registry/cilo";
// Family-agnostic source (icon placeholder, themes, status tokens) — a location
// items are projected *from*, never a variant a catalog is built *for*.
export const SHARED_VARIANT = "shared" as const;
export const REGISTRY_NAME = "cilo";
export const REGISTRY_HOMEPAGE = "https://github.com/htmlstreamofficial/cilo";

// shadcn's vendored source (dev-only): <variant>/{ui,hooks,lib,examples}, styles/.
export const STOCK_ROOT = "registry/shadcn";
// How a block imports a stock primitive: shadcn's default ui alias, which the CLI maps to
// components.json aliases.ui by rule (a shorter "@/ui/x" only by a file-name guess).
export const STOCK_UI_IMPORT = "@/components/ui";

// Static build output, relative to the repo root: what the shadcn CLI installs from.
export const STATIC_OUT_DIR = "r";
// shadcn's own Base UI registry items (registry/shadcn/UPSTREAM.md's commit), which a block
// names bare.
export const STOCK_PRIMITIVES = [
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "avatar",
  "badge",
  "breadcrumb",
  "button",
  "button-group",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "dialog",
  "drawer",
  "dropdown-menu",
  "empty",
  "field",
  "form",
  "hover-card",
  "input",
  "input-group",
  "input-otp",
  "item",
  "label",
  "menubar",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toast",
  "toggle",
  "toggle-group",
  "tooltip",
  "kbd",
  "native-select",
  "direction",
  "attachment",
  "bubble",
  "message-scroller",
  "questionnaire",
  "marker",
  "message",
  "trace",
  "code-block",
  "utils",
  "use-mobile",
  "use-highlighted-code",
] as const;
