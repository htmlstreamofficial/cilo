// The names a block file exports, its component first, read off its source.
import ts from "typescript";

// Value exports read off the syntax tree, so code inside a string never counts: export { A },
// export function A, export const A; types and a default export are not importable by name.
function exportNames(file: ts.SourceFile): string[] {
  const names: string[] = [];
  const exported = (node: ts.Node) =>
    ts.canHaveModifiers(node) &&
    (ts.getModifiers(node) ?? []).some(
      (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
    ) &&
    !(ts.getModifiers(node) ?? []).some(
      (modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword,
    );
  for (const statement of file.statements) {
    if (
      ts.isExportDeclaration(statement) &&
      !statement.isTypeOnly &&
      !statement.moduleSpecifier &&
      statement.exportClause &&
      ts.isNamedExports(statement.exportClause)
    ) {
      for (const element of statement.exportClause.elements)
        if (!element.isTypeOnly) names.push(element.name.text);
    } else if (
      ts.isFunctionDeclaration(statement) &&
      statement.name &&
      exported(statement)
    ) {
      names.push(statement.name.text);
    } else if (ts.isVariableStatement(statement) && exported(statement)) {
      for (const declaration of statement.declarationList.declarations)
        if (ts.isIdentifier(declaration.name))
          names.push(declaration.name.text);
    }
  }

  return [...new Set(names)];
}

// main names the component when the file's order cannot: a component file exports its parts first.
export function blockExports(source: string, main?: string): string[] {
  const file = ts.createSourceFile(
    "block.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const names = exportNames(file);
  // Helpers come first in a block file; the block's own component is defined last.
  const defined = names
    .map((name) => ({
      name,
      at: source.search(new RegExp(`function ${name}\\b`)),
    }))
    .filter(({ at }) => at !== -1)
    .sort((a, b) => b.at - a.at);
  const component =
    main && names.includes(main) ? main : (defined[0]?.name ?? names[0]);

  return component
    ? [component, ...names.filter((name) => name !== component)]
    : names;
}
