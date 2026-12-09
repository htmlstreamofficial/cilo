"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

// `inset` gives plain rows, labels, checkbox and radio rows and a submenu
// trigger the same text edge as rows that carry an icon.
function InsetContextMenu() {
  const [showBookmarks, setShowBookmarks] = React.useState(true);
  const [showUrls, setShowUrls] = React.useState(false);
  const [theme, setTheme] = React.useState("system");

  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex aspect-4/1 w-full items-center justify-center rounded-xl border text-sm">
        <span className="hidden pointer-fine:inline-block">
          Right click here
        </span>
        <span className="hidden pointer-coarse:inline-block">
          Long press here
        </span>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-44">
        <ContextMenuGroup>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuItem>
            <IconPlaceholder
              lucide="CopyIcon"
              hugeicons="Copy01Icon"
              phosphor="CopyIcon"
              tabler="IconCopy"
              remixicon="RiFileCopyLine"
            />
            Copy
          </ContextMenuItem>
          <ContextMenuItem>
            <IconPlaceholder
              lucide="ScissorsIcon"
              hugeicons="ScissorIcon"
              phosphor="ScissorsIcon"
              tabler="IconCut"
              remixicon="RiScissorsLine"
            />
            Cut
          </ContextMenuItem>
          <ContextMenuItem inset>Paste</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel inset>Appearance</ContextMenuLabel>
          <ContextMenuCheckboxItem
            inset
            checked={showBookmarks}
            onCheckedChange={setShowBookmarks}
          >
            Bookmarks
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem
            inset
            checked={showUrls}
            onCheckedChange={setShowUrls}
          >
            Full URLs
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuLabel inset>Theme</ContextMenuLabel>
          <ContextMenuRadioGroup value={theme} onValueChange={setTheme}>
            <ContextMenuRadioItem inset value="light">
              Light
            </ContextMenuRadioItem>
            <ContextMenuRadioItem inset value="dark">
              Dark
            </ContextMenuRadioItem>
            <ContextMenuRadioItem inset value="system">
              System
            </ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger inset>More options</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuGroup>
              <ContextMenuItem>Save page…</ContextMenuItem>
              <ContextMenuItem>Create shortcut…</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export { InsetContextMenu };
