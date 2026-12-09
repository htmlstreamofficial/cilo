// A Server Component may render a client module's components but not call its functions:
// the functions a file calls from "use client" stock modules (buttonVariants(), say).
export function clientCalls(
  source: string,
  clientModules: ReadonlySet<string>,
): string[] {
  if (/^\s*["']use client["']/.test(source)) return [];
  const names = [
    ...source.matchAll(
      /import\s*\{([^}]*)\}\s*from\s*"@\/components\/ui\/([a-z-]+)"/g,
    ),
  ]
    .filter((match) => clientModules.has(match[2]!))
    .flatMap((match) => match[1]!.split(","))
    .map((name) => name.trim())
    .filter((name) => /^[a-z]\w*$/.test(name));

  return names.filter((name) => new RegExp(`\\b${name}\\(`).test(source));
}
