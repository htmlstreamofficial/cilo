"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// The icon fills while its item is pressed, a cue besides the pressed ground.
function ToggleGroupWithIcons() {
  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      spacing={2}
      multiple
      aria-label="Mark this article"
    >
      <ToggleGroupItem value="star">
        <IconPlaceholder
          data-icon="inline-start"
          lucide="StarIcon"
          hugeicons="StarIcon"
          phosphor="StarIcon"
          tabler="IconStar"
          remixicon="RiStarLine"
          className="group-aria-pressed/toggle:fill-foreground"
        />
        Star
      </ToggleGroupItem>
      <ToggleGroupItem value="heart">
        <IconPlaceholder
          data-icon="inline-start"
          lucide="HeartIcon"
          hugeicons="FavouriteIcon"
          phosphor="HeartIcon"
          tabler="IconHeart"
          remixicon="RiHeartLine"
          className="group-aria-pressed/toggle:fill-foreground"
        />
        Heart
      </ToggleGroupItem>
      <ToggleGroupItem value="bookmark">
        <IconPlaceholder
          data-icon="inline-start"
          lucide="BookmarkIcon"
          hugeicons="BookmarkIcon"
          phosphor="BookmarkIcon"
          tabler="IconBookmark"
          remixicon="RiBookmarkLine"
          className="group-aria-pressed/toggle:fill-foreground"
        />
        Bookmark
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export { ToggleGroupWithIcons };
