"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const PINNED = ["Inbox", "Approvals", "Budget board"];

const PAGES = [
  "Inbox",
  "Approvals",
  "Budget board",
  "Bid tracker",
  "Site photos",
  "Team settings",
];

// At rest the list is the pinned places; once a letter is typed it is the
// search, and its last row always hands the words to the agent.
function AskFallbackCommand() {
  const [query, setQuery] = React.useState("");
  const [asked, setAsked] = React.useState("");
  const words = query.trim();
  // Own matching: cmdk's sorting would move the ask row ahead of the matches.
  const matches = PAGES.filter((page) =>
    page.toLowerCase().includes(words.toLowerCase()),
  );

  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Card className="p-0">
        <CardContent className="p-0">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder="Search or ask…"
              value={query}
              onValueChange={setQuery}
            />
            <CommandList>
              {words ? (
                <>
                  {matches.length > 0 && (
                    <CommandGroup heading="Pages">
                      {matches.map((page) => (
                        <CommandItem key={page}>{page}</CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  <CommandGroup heading="Agent">
                    <CommandItem
                      value="ask-agent"
                      onSelect={() => {
                        setAsked(words);
                        setQuery("");
                      }}
                    >
                      <span className="min-w-0 truncate">
                        Ask about “{words}”
                      </span>
                    </CommandItem>
                  </CommandGroup>
                </>
              ) : (
                <CommandGroup heading="Pinned">
                  {PINNED.map((page) => (
                    <CommandItem key={page}>{page}</CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </CardContent>
      </Card>
      <p
        role="status"
        className="text-sm wrap-break-word text-muted-foreground"
      >
        {asked && `Asked the agent: “${asked}”`}
      </p>
    </div>
  );
}

export { AskFallbackCommand };
