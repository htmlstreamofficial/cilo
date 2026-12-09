"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Toggle } from "@/components/ui/toggle";

// Independent formatting tools: each keeps its own pressed state; the group
// only names the set, it adds no arrow keys or exclusivity.
function ToggleBasic() {
  return (
    <div
      role="group"
      aria-label="Text formatting"
      className="flex flex-wrap items-center gap-2"
    >
      <Toggle aria-label="Bold" defaultPressed>
        <IconPlaceholder
          lucide="BoldIcon"
          hugeicons="TextBoldIcon"
          phosphor="TextBIcon"
          tabler="IconBold"
          remixicon="RiBold"
        />
      </Toggle>
      <Toggle aria-label="Italic">
        <IconPlaceholder
          lucide="ItalicIcon"
          hugeicons="TextItalicIcon"
          phosphor="TextItalicIcon"
          tabler="IconItalic"
          remixicon="RiItalic"
        />
      </Toggle>
      <Toggle aria-label="Underline">
        <IconPlaceholder
          lucide="UnderlineIcon"
          hugeicons="TextUnderlineIcon"
          phosphor="TextUnderlineIcon"
          tabler="IconUnderline"
          remixicon="RiUnderline"
        />
      </Toggle>
    </div>
  );
}

export { ToggleBasic };
