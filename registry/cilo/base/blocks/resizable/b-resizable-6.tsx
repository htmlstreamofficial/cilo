"use client";

import * as React from "react";
import type { PanelImperativeHandle } from "react-resizable-panels";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const PRESETS = [
  { label: "Phone", width: 360 },
  { label: "Rail", width: 448 },
  { label: "Tablet", width: 672 },
];

// Sizes can be pixels: onResize reports the preview's width in px and a preset
// resizes it to an exact "360px"; preserve-pixel-size holds it when the window changes.
function ResizableWidthPresets() {
  const panelRef = React.useRef<PanelImperativeHandle>(null);
  const [width, setWidth] = React.useState(448);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          variant="outline"
          size="sm"
          aria-label="Width presets"
          value={PRESETS.filter((p) => p.width === width).map((p) => p.label)}
          onValueChange={(value) => {
            const preset = PRESETS.find((p) => p.label === value[0]);
            if (preset) panelRef.current?.resize(`${preset.width}px`);
          }}
          className="flex-wrap"
        >
          {PRESETS.map((preset) => (
            <ToggleGroupItem key={preset.label} value={preset.label}>
              {preset.label} {preset.width}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <span className="ms-auto text-sm text-muted-foreground tabular-nums">
          {width} px
        </span>
      </div>
      {/* Below its min width the group scrolls sideways instead of going under minSize. */}
      <div className="w-full overflow-x-auto">
        <ResizablePanelGroup
          orientation="horizontal"
          className="min-h-[200px] min-w-sm rounded-lg border"
        >
          <ResizablePanel
            panelRef={panelRef}
            defaultSize="448px"
            minSize="320px"
            groupResizeBehavior="preserve-pixel-size"
            onResize={(size) => setWidth(Math.round(size.inPixels))}
          >
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">Preview</span>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle aria-label="Preview width" />
          <ResizablePanel minSize="10%">
            <div className="h-full bg-muted/50" />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}

export { ResizableWidthPresets };
