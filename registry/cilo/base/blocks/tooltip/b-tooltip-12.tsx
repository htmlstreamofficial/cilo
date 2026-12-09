"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const TOOLS = [
  {
    label: "Bold",
    icon: (
      <IconPlaceholder
        lucide="BoldIcon"
        hugeicons="TextBoldIcon"
        phosphor="TextBIcon"
        tabler="IconBold"
        remixicon="RiBold"
      />
    ),
  },
  {
    label: "Italic",
    icon: (
      <IconPlaceholder
        lucide="ItalicIcon"
        hugeicons="TextItalicIcon"
        phosphor="TextItalicIcon"
        tabler="IconItalic"
        remixicon="RiItalic"
      />
    ),
  },
  {
    label: "Insert link",
    icon: (
      <IconPlaceholder
        lucide="LinkIcon"
        hugeicons="LinkIcon"
        phosphor="LinkIcon"
        tabler="IconLink"
        remixicon="RiLinksLine"
      />
    ),
  },
  {
    label: "Code",
    icon: (
      <IconPlaceholder
        lucide="CodeIcon"
        hugeicons="CodeIcon"
        phosphor="CodeIcon"
        tabler="IconCode"
        remixicon="RiCodeLine"
      />
    ),
  },
];

// One provider: the first hint waits out a passing pointer, a neighbor's opens at once
// and replaces it. Keyboard focus opens without the wait.
function ToolbarHintGroup() {
  return (
    <TooltipProvider delay={600}>
      <div
        role="group"
        aria-label="Formatting"
        className="flex items-center gap-1 rounded-lg border p-1"
      >
        {TOOLS.map((tool) => (
          <Tooltip key={tool.label}>
            <TooltipTrigger render={<Button variant="ghost" size="icon-sm" />}>
              {tool.icon}
              <span className="sr-only">{tool.label}</span>
            </TooltipTrigger>
            <TooltipContent>{tool.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

export { ToolbarHintGroup };
