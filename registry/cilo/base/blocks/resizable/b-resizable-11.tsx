"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const PANELS = [
  { id: "files", label: "Files", defaultSize: "25%" },
  { id: "editor", label: "Editor", defaultSize: "50%" },
  { id: "outline", label: "Outline", defaultSize: "25%" },
];

// The group's disabled stops drags and arrow keys; each separator's sets
// aria-disabled and drops its grip. The panels stay usable while locked.
function ResizableLockedLayout() {
  const [locked, setLocked] = React.useState(false);

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <Button
        variant="outline"
        size="sm"
        className="self-end"
        aria-pressed={locked}
        onClick={() => setLocked((value) => !value)}
      >
        Lock layout
      </Button>
      <ResizablePanelGroup
        orientation="horizontal"
        className="min-h-[200px] rounded-lg border"
        disabled={locked}
      >
        {PANELS.map((panel, index) => (
          <React.Fragment key={panel.id}>
            {index > 0 && (
              <ResizableHandle
                withHandle={!locked}
                disabled={locked}
                aria-label={`${PANELS[index - 1]!.label} width`}
              />
            )}
            <ResizablePanel
              id={panel.id}
              defaultSize={panel.defaultSize}
              minSize="15%"
            >
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">{panel.label}</span>
              </div>
            </ResizablePanel>
          </React.Fragment>
        ))}
      </ResizablePanelGroup>
    </div>
  );
}

export { ResizableLockedLayout };
