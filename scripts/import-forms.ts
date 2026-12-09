// A published file may only import what shadcn's CLI rewrites to the consumer's
// components.json aliases by rule: a guessed rewrite breaks when the CLI changes.
import ts from "typescript";

import {
  CILO_IMPORT,
  COMPONENT_DIRS,
  STOCK_PRIMITIVES,
  STOCK_UI_IMPORT,
} from "@cilo/registry-meta";

const STOCK = new Set<string>(STOCK_PRIMITIVES);
// The CLI drops this import while it swaps IconPlaceholder for the project's icons.
const ICON_PLACEHOLDER = "@/lib/icon-placeholder";
// What an item may import besides the stock forms, as shadcn's dashboard-01 does: a file it or a
// declared dependency installs, by the import that reaches it; never a relative path.
interface AllowedImports {
  modules?: Iterable<string>;
}

function isCanonical(specifier: string, allowed: AllowedImports): boolean {
  if (specifier.startsWith(".")) return false;
  if (!specifier.startsWith("@/")) return true;
  if (specifier === "@/lib/utils" || specifier === ICON_PLACEHOLDER)
    return true;
  if (new Set(allowed.modules).has(specifier)) return true;
  const under = (prefix: string) =>
    specifier.startsWith(`${prefix}/`)
      ? specifier.slice(prefix.length + 1)
      : undefined;
  const stock = under(STOCK_UI_IMPORT) ?? under("@/hooks");

  return stock !== undefined && STOCK.has(stock);
}

// Every import in `source` outside those forms.
export function nonCanonicalImports(
  source: string,
  allowed: AllowedImports,
): string[] {
  const specifiers = ts
    .preProcessFile(source, true, true)
    .importedFiles.map((file) => file.fileName);

  return [...new Set(specifiers)].filter(
    (specifier) => !isCanonical(specifier, allowed),
  );
}

// Kept beside the check so a message never names a form the check rejects.
export const CANONICAL_FORMS = `${STOCK_UI_IMPORT}/<stock>, @/hooks/<stock>, @/lib/utils, ${ICON_PLACEHOLDER}, ${CILO_IMPORT}/<block> or a component's ${COMPONENT_DIRS["registry:ui"].import}/<component>/<file> (its own, or a declared item's)`;
