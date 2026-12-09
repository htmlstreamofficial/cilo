"use client";

import * as React from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type Person = { id: string; name: string; initials: string; role: string };

const FIRST: Person[] = [
  { id: "ak", name: "Ana Kim", initials: "AK", role: "Design" },
  { id: "jo", name: "Jon Ortiz", initials: "JO", role: "Engineering" },
  { id: "pr", name: "Priya Rao", initials: "PR", role: "Support" },
];

const BATCHES: Person[][] = [
  [
    { id: "lm", name: "Lea Moreau", initials: "LM", role: "Finance" },
    { id: "tn", name: "Tomás Nunes", initials: "TN", role: "Sales" },
    { id: "hs", name: "Hana Sato", initials: "HS", role: "Engineering" },
  ],
  [],
];

const PLACEHOLDERS = 3;

// A stand-in for the next-page request; an empty batch means the list has ended.
function loadBatch(page: number, done: (people: Person[]) => void) {
  return setTimeout(() => done(BATCHES[page] ?? []), 900);
}

// Load more appends placeholder rows under the loaded ones and is disabled while
// they load; an empty batch ends the list, and focus moves to the list it leaves.
function LoadMoreRows() {
  const [people, setPeople] = React.useState(FIRST);
  const [page, setPage] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [ended, setEnded] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const listRef = React.useRef<HTMLUListElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function loadMore() {
    setLoading(true);
    setStatus("Loading more people…");
    timer.current = loadBatch(page, (batch) => {
      setLoading(false);
      setPage(page + 1);
      if (batch.length === 0) {
        setEnded(true);
        setStatus("That's everyone.");
        listRef.current?.focus();

        return;
      }
      setPeople((current) => [...current, ...batch]);
      setStatus(`${batch.length} more people loaded.`);
    });
  }

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <ul
        ref={listRef}
        tabIndex={-1}
        aria-label="People"
        className="flex flex-col divide-y outline-none"
      >
        {people.map((person) => (
          <li key={person.id} className="flex items-center gap-3 py-2">
            <Avatar aria-hidden="true">
              <AvatarFallback>{person.initials}</AvatarFallback>
            </Avatar>
            <span className="flex flex-col">
              <span className="text-sm font-medium">{person.name}</span>
              <span className="text-xs text-muted-foreground">
                {person.role}
              </span>
            </span>
          </li>
        ))}
      </ul>
      {loading && (
        <div aria-hidden="true" className="flex flex-col">
          {Array.from({ length: PLACEHOLDERS }).map((_, index) => (
            <div key={index} className="flex items-center gap-3 py-2">
              <Skeleton className="size-8 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
      {!ended && (
        <Button
          variant="outline"
          className="self-start"
          disabled={loading}
          onClick={loadMore}
        >
          {loading ? "Loading…" : "Load more"}
        </Button>
      )}
    </div>
  );
}

export { LoadMoreRows };
