"use client";

import * as React from "react";

const NOTES = [
  "Checked against the CLI source, not inferred from one install.",
  "A version shadcn pins itself takes precedence over the tested major.",
];

// Each reference and each note is a plain link to the other's id; scroll-m keeps
// the target clear of a sticky header, and the reference names itself "Note n".
function Reference({ id, n }: { id: string; n: number }) {
  return (
    <sup>
      <a
        id={`${id}-ref-${n}`}
        href={`#${id}-note-${n}`}
        aria-label={`Note ${n}`}
        className="scroll-m-20 font-medium text-primary underline underline-offset-4"
      >
        {n}
      </a>
    </sup>
  );
}

function TypographyFootnotes() {
  const id = React.useId();

  return (
    <article className="flex w-full max-w-prose flex-col gap-6">
      <p className="leading-7">
        The CLI rewrites the imports of a library file but never those of a
        plain file
        <Reference id={id} n={1} />, so data modules ship as libraries. Package
        versions follow the major the registry was tested on
        <Reference id={id} n={2} />.
      </p>
      <section
        aria-labelledby={`${id}-notes`}
        className="flex flex-col gap-2 border-t pt-4"
      >
        <h3 id={`${id}-notes`} className="text-sm font-medium">
          Notes
        </h3>
        <ol className="ml-6 list-decimal text-sm text-muted-foreground [&>li]:mt-2">
          {NOTES.map((text, i) => (
            <li key={text} id={`${id}-note-${i + 1}`} className="scroll-m-20">
              {text}{" "}
              <a
                href={`#${id}-ref-${i + 1}`}
                className="font-medium text-primary underline underline-offset-4"
              >
                Back to reference {i + 1}
              </a>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}

export { TypographyFootnotes };
