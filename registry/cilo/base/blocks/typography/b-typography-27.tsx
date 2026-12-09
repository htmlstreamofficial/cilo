"use client";

import * as React from "react";

import { Input } from "@/components/ui/input";

const ARTICLES = [
  {
    title: "Measured clamp",
    snippet: "Show More only when the clamp actually hides text.",
  },
  {
    title: "Line height and clamp",
    snippet: "A clamp of two lines needs a fixed leading.",
  },
  {
    title: "Fluid type",
    snippet: "Use clamp() with readable minimum and maximum sizes.",
  },
  {
    title: "Tabular figures",
    snippet: "Columns of numbers line up when every digit is one width.",
  },
];

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Matches are marked on the real text, so find-in-page and copy still work; mark
// is heavier as well as tinted, so a match never depends on colour alone.
function Highlight({ text, query }: { text: string; query: string }) {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "i"));

  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark
        key={i}
        className="rounded-sm bg-primary/15 font-semibold text-foreground"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

// Typing filters and re-marks the list in place; focus stays in the field.
function TypographyHighlightedMatches() {
  const [query, setQuery] = React.useState("clamp");
  const trimmed = query.trim();
  const needle = trimmed.toLowerCase();
  const results = ARTICLES.filter((article) =>
    `${article.title} ${article.snippet}`.toLowerCase().includes(needle),
  );
  const one = results.length === 1;
  const count = `${results.length} ${one ? "article" : "articles"}`;

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input
        type="search"
        aria-label="Search help articles"
        placeholder="Search help articles"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p
        role="status"
        className="text-sm wrap-break-word text-muted-foreground"
      >
        {trimmed
          ? results.length > 0
            ? `${count} ${one ? "matches" : "match"} “${trimmed}”`
            : `No articles match “${trimmed}”`
          : count}
      </p>
      {results.length > 0 ? (
        <ul className="flex flex-col divide-y text-sm">
          {results.map((article) => (
            <li key={article.title} className="flex flex-col gap-0.5 py-2">
              <span className="font-medium">
                <Highlight text={article.title} query={trimmed} />
              </span>
              <span className="text-muted-foreground">
                <Highlight text={article.snippet} query={trimmed} />
              </span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export { TypographyHighlightedMatches };
