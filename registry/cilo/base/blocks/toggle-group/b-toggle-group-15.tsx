"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// Watermark is pressed and disabled: a policy keeps it on, so it keeps its
// value while the other options stay usable, and the reason stays in view.
function ToggleGroupLockedTool() {
  const id = React.useId();
  const labelId = `${id}-label`;
  const reasonId = `${id}-reason`;

  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="text-sm font-medium">
        Include in the PDF
      </span>
      <ToggleGroup
        variant="outline"
        multiple
        defaultValue={["watermark", "page-numbers"]}
        aria-labelledby={labelId}
      >
        <ToggleGroupItem value="watermark" disabled aria-describedby={reasonId}>
          Watermark
          <IconPlaceholder
            data-icon="inline-end"
            lucide="LockIcon"
            hugeicons="LockIcon"
            phosphor="LockIcon"
            tabler="IconLock"
            remixicon="RiLockLine"
          />
        </ToggleGroupItem>
        <ToggleGroupItem value="page-numbers">Page numbers</ToggleGroupItem>
        <ToggleGroupItem value="comments">Comments</ToggleGroupItem>
      </ToggleGroup>
      <p id={reasonId} className="text-sm text-muted-foreground">
        Watermark is required by your workspace&apos;s sharing policy.
      </p>
    </div>
  );
}

export { ToggleGroupLockedTool };
