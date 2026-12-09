"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Toggle } from "@/components/ui/toggle";

function ToggleText() {
  return (
    <Toggle aria-label="Toggle italic">
      <IconPlaceholder
        lucide="ItalicIcon"
        hugeicons="TextItalicIcon"
        phosphor="TextItalicIcon"
        tabler="IconItalic"
        remixicon="RiItalic"
      />
      Italic
    </Toggle>
  );
}

export { ToggleText };
