// Published items never carry cn-* marker classes: blocks style the stock shadcn
// primitive the consumer installed, which shadcn already resolved for their style.
import ts from "typescript";

import { CN_CLASS_REGEXP } from "./constants";
import { type RegistryItemLike } from "./types";

// Strips comments before looking for a marker, so a doc comment naming one
// in plain English isn't a false positive.
function stripComments(source: string): string {
  const file = ts.createSourceFile(
    "component.tsx",
    source,
    ts.ScriptTarget.Latest,
    false,
    ts.ScriptKind.TSX,
  );

  return ts.createPrinter({ removeComments: true }).printFile(file);
}

export function hasStyleMarkers(item: RegistryItemLike): boolean {
  return (item.files ?? []).some(
    (file) => file.content && CN_CLASS_REGEXP.test(stripComments(file.content)),
  );
}
