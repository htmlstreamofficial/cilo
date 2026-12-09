"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";

// Icon and label keep the same padding and height as a button of that size.
function ToggleWithButtonIconText() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <IconPlaceholder
            data-icon="inline-start"
            lucide="BoldIcon"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            tabler="IconBold"
            remixicon="RiBold"
          />
          Button
        </Button>
        <Toggle variant="outline" size="sm">
          <IconPlaceholder
            data-icon="inline-start"
            lucide="BoldIcon"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            tabler="IconBold"
            remixicon="RiBold"
          />
          Toggle
        </Toggle>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">
          <IconPlaceholder
            data-icon="inline-start"
            lucide="ItalicIcon"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            tabler="IconItalic"
            remixicon="RiItalic"
          />
          Button
        </Button>
        <Toggle variant="outline">
          <IconPlaceholder
            data-icon="inline-start"
            lucide="ItalicIcon"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            tabler="IconItalic"
            remixicon="RiItalic"
          />
          Toggle
        </Toggle>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="lg">
          <IconPlaceholder
            data-icon="inline-start"
            lucide="UnderlineIcon"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            tabler="IconUnderline"
            remixicon="RiUnderline"
          />
          Button
        </Button>
        <Toggle variant="outline" size="lg">
          <IconPlaceholder
            data-icon="inline-start"
            lucide="UnderlineIcon"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            tabler="IconUnderline"
            remixicon="RiUnderline"
          />
          Toggle
        </Toggle>
      </div>
    </div>
  );
}

export { ToggleWithButtonIconText };
