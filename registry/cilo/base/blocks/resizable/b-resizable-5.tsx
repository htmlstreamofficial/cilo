"use client";

import * as React from "react";
import type { PanelImperativeHandle } from "react-resizable-panels";

import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

// Dragging the side panel below minSize snaps it shut; the button collapses and
// expands it. The separator's value is the board's share, so it is named after the board.
function CollapsibleResizable() {
  const panelRef = React.useRef<PanelImperativeHandle>(null);
  const panelId = React.useId();
  const [collapsed, setCollapsed] = React.useState(false);

  function toggle() {
    if (collapsed) {
      panelRef.current?.expand();
    } else {
      panelRef.current?.collapse();
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Button
        variant="outline"
        size="sm"
        className="self-end"
        aria-controls={panelId}
        onClick={toggle}
      >
        {collapsed ? "Show panel" : "Hide panel"}
      </Button>
      <ResizablePanelGroup
        orientation="horizontal"
        className="min-h-[200px] rounded-lg border"
        onLayoutChange={(layout) => setCollapsed(layout[panelId] === 0)}
      >
        <ResizablePanel defaultSize="65%" minSize="30%">
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Board</span>
          </div>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize board" />
        <ResizablePanel
          id={panelId}
          panelRef={panelRef}
          defaultSize="35%"
          minSize="25%"
          collapsible
          collapsedSize="0%"
        >
          {/* At zero width the content still exists; inert keeps it out of the tab order. */}
          <div
            inert={collapsed}
            className="flex h-full items-center justify-center p-6"
          >
            <span className="font-semibold">Panel</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

export { CollapsibleResizable };
