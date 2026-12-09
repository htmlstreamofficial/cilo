"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TAGS = [
  "Structural",
  "Phase 2",
  "Night work",
  "Permit pending",
  "Lane closure",
  "City funded",
];
const SHOWN = 3;

// The +N is a real button that shows the rest in place, in their order; it
// stays put as Show fewer, so focus never lands in tags that just disappeared.
function ShowMoreTagsBadge() {
  const [open, setOpen] = React.useState(false);
  const listId = React.useId();
  const hidden = TAGS.length - SHOWN;
  const tags = open ? TAGS : TAGS.slice(0, SHOWN);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2 text-sm">
      <p className="font-medium">Harbor bridge retrofit</p>
      <div className="flex flex-wrap items-center gap-1.5">
        <ul id={listId} className="contents">
          {tags.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary">{tag}</Badge>
            </li>
          ))}
        </ul>
        <Button
          variant="outline"
          size="xs"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={open ? "Show fewer tags" : `Show ${hidden} more tags`}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Show fewer" : `+${hidden}`}
        </Button>
      </div>
    </div>
  );
}

export { ShowMoreTagsBadge };
