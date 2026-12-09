import type { Registry } from "shadcn/schema";
import type { SourceVariant, StockPrimitive } from "@cilo/registry-meta";

export type Item = Registry["items"][number];

export interface Scope {
  variant: SourceVariant;
}

export type RegistryDependency = StockPrimitive | `@cilo/${string}`;

export interface ItemSpec {
  title: string;
  description: string;
  // registryDependencies: a stock shadcn name (bare) or @cilo/<name>.
  deps?: RegistryDependency[];
  // npm dependencies; pass [] to declare "none" explicitly.
  npm?: string[];
  categories?: string[];
  docs?: string;
  cssVars?: Item["cssVars"];
  // The shadcn Base UI docs example this block is (exactly or adapted), by its function name.
  shadcnExample?: string;
  // What an adaptation changes from shadcnExample, in one short phrase; absent on an exact port.
  shadcnAdapted?: string;
}

// One part of a component: its files sit in registry/cilo/components/<component>/ and install, as they are, into
// cilo/<component>/ of their type's folder; a part imports another's as @/components/ui/cilo/<component>/<file>.
export interface ComponentSpec {
  title: string;
  description: string;
  // File names in the component's folder, the part's main file first.
  files: string[];
  deps?: RegistryDependency[];
  npm?: string[];
  categories?: string[];
  docs?: string;
  cssVars?: Item["cssVars"];
  // The main file's export the build checks for, when it is not the item's name in PascalCase.
  main?: string;
}
