// An item declares exactly the npm packages its files import: one only another item brings
// (a stock primitive's) goes away when that item changes; an extra one is installed for nothing.
import ts from "typescript";

// shadcn's scaffold installs these in every project it creates.
const SCAFFOLD = new Set(["react", "react-dom"]);

// "@scope/pkg/sub" → "@scope/pkg", "pkg/sub" → "pkg", "pkg@^1.2.0" → "pkg".
function packageName(specifier: string): string {
  const [first, second] = specifier.split("/");
  const name = first!.startsWith("@") ? `${first}/${second}` : first!;

  return name.replace(/(?<=.)@.*$/, "");
}

// The npm packages `source` imports (types included: tsc needs them too), scaffold excluded.
function importedPackages(source: string): string[] {
  const specifiers = ts
    .preProcessFile(source, true, true)
    .importedFiles.map((file) => file.fileName)
    .filter(
      (specifier) => !specifier.startsWith(".") && !specifier.startsWith("@/"),
    );

  return [...new Set(specifiers.map(packageName))].filter(
    (name) => !SCAFFOLD.has(name),
  );
}

interface PublishedFiles {
  dependencies?: string[];
  files?: { content?: string }[];
}

function packages(item: PublishedFiles) {
  const imported = new Set(
    (item.files ?? []).flatMap((file) => importedPackages(file.content ?? "")),
  );

  return {
    declared: new Set((item.dependencies ?? []).map(packageName)),
    imported,
  };
}

export function undeclaredPackages(item: PublishedFiles): string[] {
  const { declared, imported } = packages(item);

  return [...imported].filter((name) => !declared.has(name)).sort();
}

// A declared package no file imports.
export function unusedPackages(item: PublishedFiles): string[] {
  const { declared, imported } = packages(item);

  return [...declared].filter((name) => !imported.has(name)).sort();
}
