"use client";

import * as React from "react";
import type { PanelImperativeHandle } from "react-resizable-panels";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

const MIN = 20;
const MAX = 50;
const STEP = 10;

// The buttons reach every size a drag can, without dragging. At a limit a button
// is disabled.
function ResizableStepControls() {
  const id = React.useId();
  const panelRef = React.useRef<PanelImperativeHandle>(null);
  const [size, setSize] = React.useState(30);

  function step(delta: number) {
    const next = Math.min(MAX, Math.max(MIN, Math.round(size) + delta));
    panelRef.current?.resize(`${next}%`);
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="flex items-center justify-end gap-1">
        <span className="me-2 text-sm text-muted-foreground">
          Sidebar width
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Make sidebar narrower"
          disabled={size <= MIN}
          onClick={() => step(-STEP)}
        >
          <IconPlaceholder
            lucide="MinusIcon"
            hugeicons="MinusSignIcon"
            phosphor="MinusIcon"
            tabler="IconMinus"
            remixicon="RiSubtractLine"
          />
        </Button>
        <span className="w-10 text-center text-sm tabular-nums">{size}%</span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label="Make sidebar wider"
          disabled={size >= MAX}
          onClick={() => step(STEP)}
        >
          <IconPlaceholder
            lucide="PlusIcon"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            tabler="IconPlus"
            remixicon="RiAddLine"
          />
        </Button>
      </div>
      <ResizablePanelGroup
        orientation="horizontal"
        className="min-h-[200px] rounded-lg border"
        onLayoutChange={(layout) =>
          setSize(Math.round(layout[`${id}-sidebar`] ?? MIN))
        }
      >
        <ResizablePanel
          id={`${id}-sidebar`}
          panelRef={panelRef}
          defaultSize="30%"
          minSize={`${MIN}%`}
          maxSize={`${MAX}%`}
        >
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Sidebar</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Sidebar width" />
        <ResizablePanel>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Content</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

export { ResizableStepControls };
