import type { Plugin } from "vite";

import {
  resolveBlockImport,
  resolveRegistryAlias,
  type RegistryDirs,
} from "./registry-resolver.ts";

interface RegistryResolverOptions extends RegistryDirs {
  // Installed files by import: what "@/components/cilo/<name>" or "@/components/ui/cilo/<component>/<file>" renders.
  blocks?: Record<string, string>;
}

// Wires registry/cilo/'s "@/*" alias into Vite. Its bare imports need no help:
// one workspace lockfile makes root's node_modules the same packages as ours.
export function registryResolverPlugin(
  options: RegistryResolverOptions,
): Plugin {
  const { blocks = {} } = options;

  return {
    name: "cilo-registry-resolver",
    // Runs before Vite's own alias handling would hard-fail on "@/...".
    enforce: "pre",
    resolveId(source) {
      return (
        resolveBlockImport(source, blocks) ??
        resolveRegistryAlias(source, options)
      );
    },
  };
}
