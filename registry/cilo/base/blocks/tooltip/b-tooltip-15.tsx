"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const COMPACT_BELOW = 320;

const ACTIONS = [
  {
    label: "Reply",
    icon: (
      <IconPlaceholder
        lucide="ReplyIcon"
        hugeicons="ReplyIcon"
        phosphor="ArrowBendUpLeftIcon"
        tabler="IconArrowBackUp"
        remixicon="RiReplyLine"
      />
    ),
  },
  {
    label: "Forward",
    icon: (
      <IconPlaceholder
        lucide="ForwardIcon"
        hugeicons="Share01Icon"
        phosphor="ShareFatIcon"
        tabler="IconShare3"
        remixicon="RiShareForwardLine"
      />
    ),
  },
  {
    label: "Archive",
    icon: (
      <IconPlaceholder
        lucide="ArchiveIcon"
        hugeicons="Archive02Icon"
        phosphor="ArchiveIcon"
        tabler="IconArchive"
        remixicon="RiArchiveLine"
      />
    ),
  },
];

// A hint that repeats a visible label adds nothing, so tooltips turn on only once
// a narrow container hides the labels; each button keeps its name either way.
function HintsWhenLabelsHide() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [compact, setCompact] = React.useState(false);

  React.useEffect(() => {
    const toolbar = ref.current;
    if (!toolbar || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setCompact(entry.contentRect.width < COMPACT_BELOW);
    });
    observer.observe(toolbar);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Message actions"
      className="flex w-full items-center gap-1"
    >
      {ACTIONS.map((action) => (
        <Tooltip key={action.label} disabled={!compact}>
          <TooltipTrigger
            render={
              <Button variant="ghost" size={compact ? "icon-sm" : "sm"} />
            }
          >
            {action.icon}
            <span className={cn(compact && "sr-only")}>{action.label}</span>
          </TooltipTrigger>
          <TooltipContent>{action.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export { HintsWhenLabelsHide };
