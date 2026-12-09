"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";

// An icon-only toggle is as square as the matching icon button.
function ToggleWithButtonIcon() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon-sm" aria-label="Bold">
          <IconPlaceholder
            lucide="BoldIcon"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            tabler="IconBold"
            remixicon="RiBold"
          />
        </Button>
        <Toggle variant="outline" size="sm" aria-label="Bold">
          <IconPlaceholder
            lucide="BoldIcon"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            tabler="IconBold"
            remixicon="RiBold"
          />
        </Toggle>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" aria-label="Italic">
          <IconPlaceholder
            lucide="ItalicIcon"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            tabler="IconItalic"
            remixicon="RiItalic"
          />
        </Button>
        <Toggle variant="outline" aria-label="Italic">
          <IconPlaceholder
            lucide="ItalicIcon"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            tabler="IconItalic"
            remixicon="RiItalic"
          />
        </Toggle>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon-lg" aria-label="Underline">
          <IconPlaceholder
            lucide="UnderlineIcon"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            tabler="IconUnderline"
            remixicon="RiUnderline"
          />
        </Button>
        <Toggle variant="outline" size="lg" aria-label="Underline">
          <IconPlaceholder
            lucide="UnderlineIcon"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            tabler="IconUnderline"
            remixicon="RiUnderline"
          />
        </Toggle>
      </div>
    </div>
  );
}

export { ToggleWithButtonIcon };
