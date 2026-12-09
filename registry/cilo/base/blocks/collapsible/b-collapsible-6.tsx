"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Spinner } from "@/components/ui/spinner";

// Open while the work runs, folded and announced once done; a manual toggle takes
// the decision off the clock (`userOpen` stays null until then).
function AutoOpenCollapsible() {
  const [running, setRunning] = React.useState(false);
  const [seconds, setSeconds] = React.useState(0);
  const [userOpen, setUserOpen] = React.useState<boolean | null>(null);
  const [autoOpen, setAutoOpen] = React.useState(false);
  // Hover and focus inside the panel hold the automatic fold until both end.
  const held = React.useRef({ hover: false, focus: false });

  const isHeld = () => held.current.hover || held.current.focus;

  React.useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => setSeconds((s) => s + 1), 1000);
    const stop = setTimeout(() => {
      setRunning(false);
      if (!isHeld()) setAutoOpen(false);
    }, 4000);
    return () => {
      clearInterval(tick);
      clearTimeout(stop);
    };
  }, [running]);

  function hold(kind: "hover" | "focus", on: boolean) {
    held.current[kind] = on;
    if (!running && !isHeld()) setAutoOpen(false);
  }

  function run() {
    setSeconds(0);
    setUserOpen(null);
    setAutoOpen(true);
    setRunning(true);
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      <Button size="sm" variant="outline" disabled={running} onClick={run}>
        Run
      </Button>
      <span role="status" className="sr-only">
        {!running && seconds > 0 ? `Done, thought for ${seconds} s` : ""}
      </span>
      {(running || seconds > 0) && (
        <Collapsible
          open={userOpen ?? autoOpen}
          onOpenChange={setUserOpen}
          onPointerEnter={() => hold("hover", true)}
          onPointerLeave={() => hold("hover", false)}
          onFocus={() => hold("focus", true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              hold("focus", false);
            }
          }}
        >
          <CollapsibleTrigger
            render={
              <Button
                variant="ghost"
                size="sm"
                className={cn(running ? "-ms-1.5" : "-ms-2.5")}
              />
            }
          >
            {running && <Spinner aria-hidden data-icon="inline-start" />}
            {running ? "Thinking…" : `Thought for ${seconds} s`}
            <IconPlaceholder
              lucide="ChevronDownIcon"
              hugeicons="ArrowDown01Icon"
              phosphor="CaretDownIcon"
              tabler="IconChevronDown"
              remixicon="RiArrowDownSLine"
              data-icon="inline-end"
              className="transition-transform group-data-panel-open/button:rotate-180"
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <p className="mt-1 border-s-2 ps-3 text-sm text-muted-foreground">
              The request names two sites. Harlow has an open inspection, so its
              pour moves to Thursday; Leyton keeps Tuesday.
            </p>
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}

export { AutoOpenCollapsible };
