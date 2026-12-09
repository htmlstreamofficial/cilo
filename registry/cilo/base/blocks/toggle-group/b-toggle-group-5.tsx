"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

function ToggleGroupVertical() {
  return (
    <ToggleGroup
      multiple
      orientation="vertical"
      spacing={1}
      defaultValue={["bold", "italic"]}
    >
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <IconPlaceholder
          lucide="BoldIcon"
          hugeicons="TextBoldIcon"
          phosphor="TextBIcon"
          tabler="IconBold"
          remixicon="RiBold"
        />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <IconPlaceholder
          lucide="ItalicIcon"
          hugeicons="TextItalicIcon"
          phosphor="TextItalicIcon"
          tabler="IconItalic"
          remixicon="RiItalic"
        />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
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

export { ToggleGroupVertical };
