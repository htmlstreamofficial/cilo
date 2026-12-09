import * as React from "react";

const FILE = "registry/cilo/base/blocks/typography/_registry.ts";
const LINK = "https://example.com/r/styles/base-nova/b-typography-25.json";
const COMMIT = "5113664f0c2e9a7d81b3e4c6a90d2f7b18c5e3a4";

// A break opportunity after every slash and dot, where a reader expects one; wbr
// adds no text, so selecting or copying the identifier gives it back exactly.
function Breakable({ text }: { text: string }) {
  return text.split(/(?<=[/.])/).map((part, i) => (
    <React.Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </React.Fragment>
  ));
}

// break-words is the fallback for a run with no slash or dot, such as the hash:
// nothing is clipped or cut with an ellipsis.
function TypographyLongIdentifiers() {
  return (
    <p className="w-full max-w-prose leading-7">
      The build reads{" "}
      <code className="rounded bg-muted px-1 py-0.5 font-mono text-sm break-words">
        <Breakable text={FILE} />
      </code>{" "}
      and writes{" "}
      <a
        href={LINK}
        className="font-medium break-words text-primary underline underline-offset-4"
      >
        <Breakable text={LINK} />
      </a>{" "}
      at commit{" "}
      <code className="rounded bg-muted px-1 py-0.5 font-mono text-sm break-all">
        {COMMIT}
      </code>
      .
    </p>
  );
}

export { TypographyLongIdentifiers };
