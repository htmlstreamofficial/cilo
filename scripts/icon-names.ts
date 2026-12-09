// shadcn add turns <IconPlaceholder phosphor="Calendar" /> into `import { Calendar } from
// "@phosphor-icons/react"`: a name the file already binds breaks the build in that library.
import ts from "typescript";

const LIBRARIES = ["lucide", "hugeicons", "phosphor", "tabler", "remixicon"];
// What the hugeicons import adds beside the icon itself.
const ADDED = { hugeicons: ["HugeiconsIcon"] } as Record<string, string[]>;

function boundNames(file: ts.SourceFile): Set<string> {
  const names = new Set<string>();
  for (const statement of file.statements) {
    if (ts.isImportDeclaration(statement)) {
      const clause = statement.importClause;
      if (clause?.name) names.add(clause.name.text);
      const bindings = clause?.namedBindings;
      if (bindings && ts.isNamedImports(bindings))
        for (const element of bindings.elements) names.add(element.name.text);
      else if (bindings) names.add(bindings.name.text);
    } else if (ts.isVariableStatement(statement)) {
      for (const d of statement.declarationList.declarations)
        if (ts.isIdentifier(d.name)) names.add(d.name.text);
    } else if (
      (ts.isFunctionDeclaration(statement) ||
        ts.isClassDeclaration(statement) ||
        ts.isInterfaceDeclaration(statement) ||
        ts.isTypeAliasDeclaration(statement) ||
        ts.isEnumDeclaration(statement)) &&
      statement.name
    )
      names.add(statement.name.text);
  }
  names.delete("IconPlaceholder");

  return names;
}

// Some icon packages (phosphor) call createContext on import, so a block that draws icons, or
// imports a stock primitive that does without being a client module, must be one itself.
export function needsUseClient(
  source: string,
  iconPrimitives: ReadonlySet<string> = new Set(),
): boolean {
  if (/^\s*["']use client["']/.test(source)) return false;
  const primitives = [
    ...source.matchAll(/from "@\/components\/ui\/([a-z-]+)"/g),
  ].map((match) => match[1]!);

  return (
    source.includes("<IconPlaceholder") ||
    primitives.some((name) => iconPrimitives.has(name))
  );
}

// The CLI drops the IconPlaceholder import and adds the icon one after the last import left;
// with none left it lands above "use client", which Next rejects.
export function iconImportAboveDirective(source: string): boolean {
  const imports = source.match(/^import\s[^;]*;/gm) ?? [];

  return (
    /^\s*["']use client["']/.test(source) &&
    source.includes("<IconPlaceholder") &&
    imports.every((line) => line.includes("icon-placeholder"))
  );
}

// "phosphor: Calendar" for every icon name that would collide once the CLI resolves it,
// and every phosphor name without the Icon suffix shadcn itself always uses.
export function iconNameClashes(source: string): string[] {
  const file = ts.createSourceFile(
    "block.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const bound = boundNames(file);
  const clashes = new Set<string>();
  const visit = (node: ts.Node) => {
    if (
      (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) &&
      node.tagName.getText(file) === "IconPlaceholder"
    ) {
      for (const attribute of node.attributes.properties) {
        if (!ts.isJsxAttribute(attribute)) continue;
        const library = attribute.name.getText(file);
        const value = attribute.initializer;
        if (!LIBRARIES.includes(library) || !value) continue;
        // The CLI rewrites only a literal name; an expression becomes a broken import.
        if (!ts.isStringLiteral(value)) {
          clashes.add(`${library}: not a string literal`);
          continue;
        }
        for (const name of [value.text, ...(ADDED[library] ?? [])])
          if (bound.has(name)) clashes.add(`${library}: ${name}`);
        // phosphor's bare names (Calendar, Link, File) are deprecated aliases that collide.
        if (library === "phosphor" && !value.text.endsWith("Icon"))
          clashes.add(`phosphor: ${value.text} (use ${value.text}Icon)`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(file);

  return [...clashes].sort();
}
