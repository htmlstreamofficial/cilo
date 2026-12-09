"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

type Article = { id: string; title: string; description: string };

const ARTICLES: Article[] = [
  {
    id: "refund-partial",
    title: "Refund a partial order",
    description:
      "Return money for some items and keep the rest of the order open.",
  },
  {
    id: "cancel-order",
    title: "Cancel an order",
    description: "Stop an order before it ships and refund the full amount.",
  },
  {
    id: "change-address",
    title: "Change a shipping address",
    description:
      "Edit where an unfulfilled order ships before the label is printed.",
  },
  {
    id: "packing-slips",
    title: "Print packing slips",
    description:
      "Print one slip per order, or a batch for the day's shipments.",
  },
  {
    id: "local-pickup",
    title: "Set up local pickup",
    description:
      "Let customers collect orders from your store instead of shipping.",
  },
  {
    id: "restock-returns",
    title: "Restock returned items",
    description:
      "Put returned items back into stock once they have been inspected.",
  },
];

function wordsOf(query: string) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);

  return [...new Set(words)];
}

// A result is listed only when every word occurs in its title or description,
// so the marks below always account for the match.
function matches(article: Article, words: string[]) {
  const text = `${article.title}\n${article.description}`.toLocaleLowerCase();

  return words.every((word) => text.includes(word));
}

// Flags every character covered by a word, so overlapping and adjacent hits
// merge into one mark and the text keeps its own casing.
function Highlighted({ text, words }: { text: string; words: string[] }) {
  const lower = text.toLocaleLowerCase();
  const hit = Array.from({ length: text.length }, () => false);
  for (const word of words) {
    let at = lower.indexOf(word);
    while (at !== -1) {
      hit.fill(true, at, at + word.length);
      at = lower.indexOf(word, at + 1);
    }
  }
  const runs: { text: string; hit: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const last = runs[runs.length - 1];
    if (last && last.hit === hit[i]) last.text += text[i];
    else runs.push({ text: text[i]!, hit: hit[i]! });
  }

  return runs.map((run, i) =>
    run.hit ? (
      <mark key={i} className="bg-transparent font-semibold text-current">
        {run.text}
      </mark>
    ) : (
      <React.Fragment key={i}>{run.text}</React.Fragment>
    ),
  );
}

function HighlightedMatchesCommand() {
  const [query, setQuery] = React.useState("");
  const words = wordsOf(query);
  const results = ARTICLES.filter((article) => matches(article, words));

  return (
    <Card className="max-w-sm p-0">
      <CardContent className="p-0">
        <Command shouldFilter={false} label="Search help articles">
          <CommandInput
            placeholder="Search help articles…"
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty className="wrap-break-word">
              No articles match “{query.trim()}”.
            </CommandEmpty>
            {results.length > 0 && (
              <CommandGroup heading="Help articles">
                {results.map((article) => (
                  <CommandItem key={article.id} value={article.id}>
                    <div className="flex flex-col gap-0.5">
                      <span>
                        <Highlighted text={article.title} words={words} />
                      </span>
                      <span className="text-xs text-muted-foreground">
                        <Highlighted text={article.description} words={words} />
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </CardContent>
    </Card>
  );
}

export { HighlightedMatchesCommand };
