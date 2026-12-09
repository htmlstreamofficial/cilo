"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Textarea } from "@/components/ui/textarea";

// Two panels at least 280px wide each: below that the group stacks instead of
// squeezing them under a readable width.
const SIDE_BY_SIDE_MIN = 560;

// The block measures its own container, not the window. The note lives in the
// block, not the panel, so it survives the group re-rendering in a new orientation.
function ResizableStackWhenNarrow() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const [stacked, setStacked] = React.useState(false);
  const [note, setNote] = React.useState("");

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setStacked(entry.contentRect.width < SIDE_BY_SIDE_MIN);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="flex w-full max-w-3xl flex-col gap-2">
      <ResizablePanelGroup
        orientation={stacked ? "vertical" : "horizontal"}
        className={cn(
          stacked ? "min-h-96 rounded-lg border" : "min-h-64 rounded-lg border",
        )}
      >
        <ResizablePanel id={`${id}-notes`} defaultSize="45%" minSize="30%">
          <div className="flex h-full flex-col gap-2 p-3">
            <Label htmlFor={`${id}-notes-field`}>Notes</Label>
            <Textarea
              id={`${id}-notes-field`}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Type a note, then make the frame narrower"
              className="min-h-0 flex-1 resize-none"
            />
          </div>
        </ResizablePanel>
        <ResizableHandle
          withHandle
          aria-label={stacked ? "Notes height" : "Notes width"}
        />
        <ResizablePanel id={`${id}-preview`} minSize="30%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Preview</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
      <p role="status" className="text-sm text-muted-foreground">
        {stacked ? "Stacked: notes above the preview" : "Side by side"}
      </p>
    </div>
  );
}

export { ResizableStackWhenNarrow };
