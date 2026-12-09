"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";

function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">
        <IconPlaceholder
          lucide="BadgeCheckIcon"
          hugeicons="CheckmarkBadge02Icon"
          phosphor="SealCheckIcon"
          tabler="IconRosetteDiscountCheck"
          remixicon="RiVerifiedBadgeLine"
          data-icon="inline-start"
        />
        Verified
      </Badge>
      <Badge variant="outline">
        Bookmark
        <IconPlaceholder
          lucide="BookmarkIcon"
          hugeicons="Bookmark01Icon"
          phosphor="BookmarkSimpleIcon"
          tabler="IconBookmark"
          remixicon="RiBookmarkLine"
          data-icon="inline-end"
        />
      </Badge>
    </div>
  );
}

export { BadgeWithIcon };
