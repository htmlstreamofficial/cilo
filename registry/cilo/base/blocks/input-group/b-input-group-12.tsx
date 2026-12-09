"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

function InputGroupTextareaExample() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <InputGroup>
        <InputGroupTextarea
          id="textarea-code-32"
          placeholder="console.log('Hello, world!');"
          className="min-h-[200px]"
        />
        <InputGroupAddon align="block-end" className="border-t">
          <InputGroupText>Line 1, Column 1</InputGroupText>
          <InputGroupButton size="sm" className="ml-auto" variant="default">
            Run{" "}
            <IconPlaceholder
              lucide="CornerDownLeftIcon"
              hugeicons="ArrowTurnBackwardIcon"
              phosphor="ArrowElbowDownLeftIcon"
              tabler="IconCornerDownLeft"
              remixicon="RiCornerDownLeftLine"
            />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupAddon align="block-start" className="border-b">
          <InputGroupText className="font-mono font-medium">
            <IconPlaceholder
              lucide="FileCodeIcon"
              hugeicons="JavaScriptIcon"
              phosphor="FileJsIcon"
              tabler="IconBrandJavascript"
              remixicon="RiJavascriptLine"
            />
            script.js
          </InputGroupText>
          <InputGroupButton className="ml-auto" size="icon-xs">
            <IconPlaceholder
              lucide="RefreshCwIcon"
              hugeicons="RefreshIcon"
              phosphor="ArrowsClockwiseIcon"
              tabler="IconRefresh"
              remixicon="RiRefreshLine"
            />
          </InputGroupButton>
          <InputGroupButton variant="ghost" size="icon-xs">
            <IconPlaceholder
              lucide="CopyIcon"
              hugeicons="CopyIcon"
              phosphor="CopyIcon"
              tabler="IconCopy"
              remixicon="RiFileCopyLine"
            />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export { InputGroupTextareaExample };
