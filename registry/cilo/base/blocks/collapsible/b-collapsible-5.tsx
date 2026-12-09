"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const TASKS = [
  "Rotate signing keys",
  "Retire the v1 webhook",
  "Audit log export",
  "Pricing page copy",
];

// A lane that collapses by width into a rail: the whole rail is the trigger and
// keeps the title and count readable; the panel animates Base UI's width variable.
function RailLaneCollapsible() {
  return (
    <div className="w-fit rounded-lg border">
      <Collapsible defaultOpen className="flex h-80">
        <CollapsibleTrigger
          aria-label={`Backlog lane, ${TASKS.length} ${TASKS.length === 1 ? "task" : "tasks"}`}
          render={
            <Button
              variant="ghost"
              className="h-full w-10 flex-col justify-start"
            />
          }
        >
          <IconPlaceholder
            lucide="ChevronRightIcon"
            tabler="IconChevronRight"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            remixicon="RiArrowRightSLine"
            className="mt-2 transition-transform group-data-panel-open/button:rotate-180 rtl:rotate-180 rtl:group-data-panel-open/button:rotate-0"
          />
          <span className="[writing-mode:vertical-rl]">Backlog</span>
          <span className="text-xs text-muted-foreground tabular-nums">
            {TASKS.length}
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent className="w-(--collapsible-panel-width) overflow-hidden transition-[width] data-ending-style:w-0 data-starting-style:w-0">
          <ul className="flex w-64 flex-col gap-2 py-3 pe-3">
            {TASKS.map((task) => (
              <li key={task} className="rounded-md border px-3 py-2 text-sm">
                {task}
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export { RailLaneCollapsible };
