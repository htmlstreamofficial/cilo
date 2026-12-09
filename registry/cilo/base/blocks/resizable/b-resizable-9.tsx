"use client";

import * as React from "react";
import type { GroupImperativeHandle, Layout } from "react-resizable-panels";

import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

// The key carries a layout version: a change to the panels bumps it, so an old
// saved layout is ignored rather than applied to panels it was not made for.
const STORAGE_KEY = "b-resizable-9:v1";
const MIN_SIZES: Record<string, number> = { inbox: 25, message: 40 };
const DEFAULT_LAYOUT: Layout = { inbox: 35, message: 65 };

function readStored() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Nothing to subscribe to: only this block writes the key, and each render reads it.
function subscribe() {
  return () => {};
}

// A saved layout counts only when it names exactly these panels, each at or
// above its minimum, adding up to the whole group.
function parseSaved(raw: string | null): Layout | null {
  try {
    const saved: unknown = raw ? JSON.parse(raw) : null;
    if (!saved || typeof saved !== "object") return null;
    const layout = saved as Record<string, unknown>;
    const ids = Object.keys(MIN_SIZES);
    if (Object.keys(layout).length !== ids.length) return null;
    let total = 0;
    for (const id of ids) {
      const size = layout[id];
      if (typeof size !== "number" || size < MIN_SIZES[id]!) return null;
      total += size;
    }
    return Math.abs(total - 100) < 0.5 ? (layout as Layout) : null;
  } catch {
    return null;
  }
}

function save(layout: Layout) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
    return true;
  } catch {
    return false;
  }
}

// Panel ids are the block's id plus the pane name; storage keeps the bare names,
// so a saved layout outlives where the block sits in the tree.
function toPanels(layout: Layout, id: string): Layout {
  return Object.fromEntries(
    Object.entries(layout).map(([name, size]) => [`${id}-${name}`, size]),
  );
}

function fromPanels(layout: Layout, id: string): Layout {
  return Object.fromEntries(
    Object.keys(MIN_SIZES).map((name) => [name, layout[`${id}-${name}`] ?? 0]),
  );
}

function describe(layout: Layout) {
  return Object.keys(MIN_SIZES)
    .map((id) => `${Math.round(layout[id] ?? 0)}%`)
    .join(" / ");
}

// Only a layout the person let go of is saved, never every step of a drag. The
// saved one is applied after mount, so the server and first client render agree.
function RememberedLayout() {
  const id = React.useId();
  const groupRef = React.useRef<GroupImperativeHandle>(null);
  // The server and hydration read no storage; the client's own read follows.
  const saved = parseSaved(
    React.useSyncExternalStore(subscribe, readStored, () => null),
  );
  const [committed, setCommitted] = React.useState<string | null>(null);
  const status =
    committed ??
    (saved ? `Restored: ${describe(saved)}` : "Using the default layout");

  React.useEffect(() => {
    const restored = parseSaved(readStored());
    if (restored) groupRef.current?.setLayout(toPanels(restored, id));
  }, [id]);

  function commit(layout: Layout) {
    setCommitted(
      save(layout)
        ? `Saved for next time: ${describe(layout)}`
        : "Not saved: this browser blocks storage",
    );
  }

  function reset() {
    groupRef.current?.setLayout(toPanels(DEFAULT_LAYOUT, id));
    commit(DEFAULT_LAYOUT);
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <ResizablePanelGroup
        orientation="horizontal"
        className="min-h-[200px] rounded-lg border"
        groupRef={groupRef}
        onLayoutChanged={(layout, meta) => {
          if (meta.isUserInteraction) commit(fromPanels(layout, id));
        }}
      >
        <ResizablePanel
          id={`${id}-inbox`}
          defaultSize={`${DEFAULT_LAYOUT.inbox}%`}
          minSize={`${MIN_SIZES.inbox}%`}
        >
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Inbox</span>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Inbox width" />
        <ResizablePanel
          id={`${id}-message`}
          defaultSize={`${DEFAULT_LAYOUT.message}%`}
          minSize={`${MIN_SIZES.message}%`}
        >
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Message</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="text-sm text-muted-foreground tabular-nums">
          {status}
        </p>
        <Button variant="outline" size="sm" onClick={reset}>
          Reset layout
        </Button>
      </div>
    </div>
  );
}

export { RememberedLayout };
