"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Toggle } from "@/components/ui/toggle";

function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" aria-label="Toggle italic">
        <IconPlaceholder
          lucide="ItalicIcon"
          hugeicons="TextItalicIcon"
          phosphor="TextItalicIcon"
          tabler="IconItalic"
          remixicon="RiItalic"
        />
        Italic
      </Toggle>
      <Toggle variant="outline" aria-label="Toggle bold">
        <IconPlaceholder
          lucide="BoldIcon"
          hugeicons="TextBoldIcon"
          phosphor="TextBIcon"
          tabler="IconBold"
          remixicon="RiBold"
        />
        Bold
      </Toggle>
    </div>
  );
}

export { ToggleOutline };
