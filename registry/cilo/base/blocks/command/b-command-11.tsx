"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

const DIRECTORY = [
  "Ada Lovelace",
  "Alan Turing",
  "Grace Hopper",
  "Katherine Johnson",
  "Margaret Hamilton",
];

function searchDirectory(query: string): Promise<string[]> {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve(
          DIRECTORY.filter((name) =>
            name.toLowerCase().includes(query.toLowerCase()),
          ),
        ),
      400,
    ),
  );
}

// The last reply, with the request it answers.
type Reply = {
  search: (query: string) => Promise<string[]>;
  query: string;
  attempt: number;
  people: string[];
  failed: boolean;
};

type RemoteSearchCommandProps = {
  search?: (query: string) => Promise<string[]>;
};

// Server-side results (`shouldFilter={false}`): cmdk's Loading row while a request
// runs, a reply to an older query ignored, a failed one offers to try again.
function RemoteSearchCommand({
  search = searchDirectory,
}: RemoteSearchCommandProps) {
  const [query, setQuery] = React.useState("");
  const [attempt, setAttempt] = React.useState(0);
  const [reply, setReply] = React.useState<Reply | null>(null);
  const failureId = React.useId();

  React.useEffect(() => {
    if (!query.trim()) return;
    let current = true;
    search(query).then(
      (people) => {
        if (current)
          setReply({ search, query, attempt, people, failed: false });
      },
      () => {
        if (current)
          setReply({ search, query, attempt, people: [], failed: true });
      },
    );

    return () => {
      current = false;
    };
  }, [query, search, attempt]);

  // Only the reply to this very request counts: a new query or a retry drops the
  // old rows first, so Enter can never run a stale result.
  const asking = query.trim() !== "";
  const answer =
    asking &&
    reply?.search === search &&
    reply.query === query &&
    reply.attempt === attempt
      ? reply
      : null;
  const loading = asking && !answer;
  const failed = answer?.failed ?? false;
  const results = answer?.people ?? [];

  return (
    <Card className="max-w-sm p-0">
      <CardContent className="p-0">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search people…"
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            {loading && (
              <CommandPrimitive.Loading
                label="Searching the directory"
                className="py-6 text-center text-sm text-muted-foreground"
              >
                Searching…
              </CommandPrimitive.Loading>
            )}
            {failed && (
              <>
                <p
                  id={failureId}
                  className="pt-6 pb-2 text-center text-sm text-muted-foreground"
                >
                  Couldn&apos;t reach the directory.
                </p>
                <CommandGroup>
                  <CommandItem
                    value="retry"
                    aria-describedby={failureId}
                    onSelect={() => setAttempt((count) => count + 1)}
                  >
                    <IconPlaceholder
                      lucide="RotateCcwIcon"
                      hugeicons="ArrowReloadHorizontalIcon"
                      phosphor="ArrowCounterClockwiseIcon"
                      tabler="IconRotate"
                      remixicon="RiRestartLine"
                    />
                    Try again
                  </CommandItem>
                </CommandGroup>
              </>
            )}
            {!loading && !failed && query.trim() && (
              <CommandEmpty>No one matches “{query}”.</CommandEmpty>
            )}
            {results.length > 0 && (
              <CommandGroup heading="People">
                {results.map((name) => (
                  <CommandItem key={name} value={name}>
                    {name}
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

export { RemoteSearchCommand };
