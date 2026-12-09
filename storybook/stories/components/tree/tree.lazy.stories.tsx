import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import { Tree, useTreeView } from "@/components/ui/cilo/tree/tree";
import type { TreeItems } from "@/components/ui/cilo/tree/tree";

const ROOT: TreeItems = {
  root: { name: "", children: ["drive", "shared", "trash"] },
  drive: { name: "My drive", folder: true },
  shared: { name: "Shared with me", folder: true },
  trash: { name: "Trash", folder: true },
};

// A stand-in server: each folder answers after a delay with two subfolders and a file.
function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

async function fetchChildren(
  id: string,
  { signal }: { signal: AbortSignal },
): Promise<TreeItems> {
  await wait(900, signal);
  if (id === "trash") return {};

  return {
    [`${id}/reports`]: { name: "Reports", folder: true },
    [`${id}/photos`]: { name: "Photos", folder: true },
    [`${id}/notes`]: { name: "Notes.txt" },
  };
}

function LazyDemo() {
  const tree = useTreeView({
    rootId: "root",
    items: ROOT,
    loadChildren: fetchChildren,
  });

  return <Tree tree={tree} label="Drive" className="w-72" />;
}

// The first load of every folder fails; Retry, Right Arrow or Enter loads it again.
function LazyFailureDemo() {
  const failed = React.useRef(new Set<string>());
  const [source, setSource] = React.useState(0);
  const tree = useTreeView({
    rootId: "root",
    items: ROOT,
    source,
    loadChildren: async (id, context) => {
      await wait(700, context.signal);
      if (!failed.current.has(id)) {
        failed.current.add(id);
        throw new Error("Network error");
      }

      return fetchChildren(id, context);
    },
  });

  return (
    <div className="flex flex-col items-start gap-3">
      <Tree tree={tree} label="Drive" className="w-full max-w-96" />
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          failed.current.clear();
          setSource((n) => n + 1);
        }}
      >
        Reload from the server
      </Button>
    </div>
  );
}

function LazyEmptyDemo() {
  const tree = useTreeView({
    rootId: "root",
    items: { root: { name: "", children: ["trash"] }, trash: ROOT.trash! },
    defaultExpandedIds: ["trash"],
    loadChildren: fetchChildren,
  });

  return <Tree tree={tree} label="Drive" className="w-72" />;
}

const meta: Meta = {
  title: "Components/Tree/Lazy",
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Lazy: Story = { render: () => <LazyDemo /> };

export const LazyFailure: Story = { render: () => <LazyFailureDemo /> };

export const LazyEmpty: Story = { render: () => <LazyEmptyDemo /> };
