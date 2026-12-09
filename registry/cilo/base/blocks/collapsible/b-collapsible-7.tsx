"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type Line = { sign: " " | "+" | "-"; text: string };

const BEFORE: Line[] = [
  { sign: " ", text: "export function total(items: Item[]) {" },
  { sign: "-", text: "  let sum = 0;" },
  { sign: "+", text: "  let sum = 0n;" },
];
const UNCHANGED: Line[] = [
  { sign: " ", text: "  // step 1 of the running total" },
  { sign: " ", text: "  // step 2 of the running total" },
  { sign: " ", text: "  // step 3 of the running total" },
  { sign: " ", text: "  // step 4 of the running total" },
  { sign: " ", text: "  // step 5 of the running total" },
  { sign: " ", text: "  // step 6 of the running total" },
  { sign: " ", text: "  // step 7 of the running total" },
  { sign: " ", text: "  // step 8 of the running total" },
  { sign: " ", text: "  // step 9 of the running total" },
  { sign: " ", text: "  // step 10 of the running total" },
  { sign: " ", text: "  // step 11 of the running total" },
  { sign: " ", text: "  // step 12 of the running total" },
  { sign: " ", text: "  // step 13 of the running total" },
  { sign: " ", text: "  // step 14 of the running total" },
];
const AFTER: Line[] = [
  { sign: "-", text: "  return sum;" },
  { sign: "+", text: "  return Number(sum);" },
  { sign: " ", text: "}" },
];

function Lines({ lines }: { lines: Line[] }) {
  return lines.map((line, i) => (
    <div key={i} className="whitespace-pre">
      <span className="text-muted-foreground select-none">{line.sign} </span>
      {line.text}
    </div>
  ));
}

// A long run of unchanged lines folds to one trigger; opening it puts the lines
// in its place for good and moves focus onto them, since the trigger is gone.
function InlineFoldCollapsible() {
  const hidden = React.useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-md overflow-x-auto rounded-lg border p-3 font-mono text-xs">
      <Lines lines={BEFORE} />
      <Collapsible
        onOpenChange={(open) => {
          if (open) requestAnimationFrame(() => hidden.current?.focus());
        }}
      >
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              size="xs"
              className="my-1 data-panel-open:hidden"
            />
          }
        >
          <IconPlaceholder
            lucide="ChevronsUpDownIcon"
            hugeicons="UnfoldMoreIcon"
            phosphor="CaretUpDownIcon"
            tabler="IconSelector"
            remixicon="RiExpandUpDownLine"
            data-icon="inline-start"
          />
          14 unchanged lines
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div
            ref={hidden}
            role="group"
            tabIndex={-1}
            aria-label="14 unchanged lines"
            className="rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Lines lines={UNCHANGED} />
          </div>
        </CollapsibleContent>
      </Collapsible>
      <Lines lines={AFTER} />
    </div>
  );
}

export { InlineFoldCollapsible };
