"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Toggle } from "@/components/ui/toggle";

function ToggleDemo() {
  return (
    <Toggle aria-label="Toggle bookmark" size="sm" variant="outline">
      <IconPlaceholder
        lucide="BookmarkIcon"
        hugeicons="BookmarkIcon"
        phosphor="BookmarkIcon"
        tabler="IconBookmark"
        remixicon="RiBookmarkLine"
        className="group-aria-pressed/toggle:fill-foreground"
      />
      Bookmark
    </Toggle>
  );
}

export { ToggleDemo };
