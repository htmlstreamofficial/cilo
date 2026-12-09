"use client";

import * as React from "react";
import type { Layout } from "react-resizable-panels";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

// onLayoutChange reports each panel's size by id; minSize stops the drag short.
function ControlledResizable() {
  const [layout, setLayout] = React.useState<Layout>({});

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="min-h-[200px] max-w-md rounded-lg border"
      onLayoutChange={setLayout}
    >
      <ResizablePanel id="left" defaultSize="30%" minSize="20%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">
            {Math.round(layout.left ?? 30)}%
          </span>
        </div>
      </ResizablePanel>
      <ResizableHandle aria-label="Resize left panel" />
      <ResizablePanel id="right" defaultSize="70%" minSize="30%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">
            {Math.round(layout.right ?? 70)}%
          </span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export { ControlledResizable };
