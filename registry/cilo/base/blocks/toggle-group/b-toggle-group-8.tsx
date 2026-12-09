"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function ToggleGroupOutlineWithIcons() {
  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      multiple
      aria-label="Text formatting"
    >
      <ToggleGroupItem value="bold" aria-label="Bold">
        <IconPlaceholder
          lucide="BoldIcon"
          hugeicons="TextBoldIcon"
          phosphor="TextBIcon"
          tabler="IconBold"
          remixicon="RiBold"
        />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <IconPlaceholder
          lucide="ItalicIcon"
          hugeicons="TextItalicIcon"
          phosphor="TextItalicIcon"
          tabler="IconItalic"
          remixicon="RiItalic"
        />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <IconPlaceholder
          lucide="UnderlineIcon"
          hugeicons="TextUnderlineIcon"
          phosphor="TextUnderlineIcon"
          tabler="IconUnderline"
          remixicon="RiUnderline"
        />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export { ToggleGroupOutlineWithIcons };
