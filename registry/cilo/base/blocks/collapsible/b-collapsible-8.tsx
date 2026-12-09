"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const PRODUCTS = [
  "Stoneware mug",
  "Dinner plate",
  "Ramen bowl",
  "Espresso cup",
  "Salad bowl",
  "Side plate",
  "Nesting bowls",
  "Bud vase",
  "Serving platter",
  "Butter dish",
  "Tea bowl",
  "Pasta bowl",
  "Linen napkin",
];
const SHOWN = 5;

// The folded rest is a second list whose start continues the first, so the
// numbering runs on and a screen reader hears a list that says where it starts.
function ContinuedListCollapsible() {
  const [open, setOpen] = React.useState(false);
  const firstRevealed = React.useRef<HTMLLIElement>(null);
  const rest = PRODUCTS.slice(SHOWN);

  // The trigger sits below the revealed items, so focus goes to the first of them.
  function toggle(next: boolean) {
    setOpen(next);
    if (next) requestAnimationFrame(() => firstRevealed.current?.focus());
  }

  return (
    <Collapsible
      open={open}
      onOpenChange={toggle}
      className="flex w-full max-w-xs flex-col"
    >
      <h3 className="mb-1 text-sm font-medium">Best sellers this month</h3>
      <ol className="list-decimal ps-6 text-sm leading-7 marker:text-muted-foreground marker:tabular-nums">
        {PRODUCTS.slice(0, SHOWN).map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ol>
      <CollapsibleContent>
        <ol
          start={SHOWN + 1}
          className="list-decimal ps-6 text-sm leading-7 marker:text-muted-foreground marker:tabular-nums"
        >
          {rest.map((name, i) => (
            <li
              key={name}
              ref={i === 0 ? firstRevealed : undefined}
              tabIndex={i === 0 ? -1 : undefined}
              className="rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {name}
            </li>
          ))}
        </ol>
      </CollapsibleContent>
      <CollapsibleTrigger
        render={
          <Button variant="link" size="sm" className="ms-6 self-start p-0" />
        }
      >
        {open ? "Show fewer" : `Show all ${PRODUCTS.length}`}
      </CollapsibleTrigger>
    </Collapsible>
  );
}

export { ContinuedListCollapsible };
