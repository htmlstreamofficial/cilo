"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

function ContextMenuIcons() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
        <span className="hidden pointer-fine:inline-block">
          Right click here
        </span>
        <span className="hidden pointer-coarse:inline-block">
          Long press here
        </span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuItem>
            <IconPlaceholder
              lucide="CopyIcon"
              hugeicons="CopyIcon"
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
          <ContextMenuItem>
            <IconPlaceholder
              lucide="ClipboardPasteIcon"
              hugeicons="ClipboardIcon"
              phosphor="ClipboardIcon"
              tabler="IconClipboard"
              remixicon="RiClipboardLine"
            />
            Paste
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuItem variant="destructive">
            <IconPlaceholder
              lucide="TrashIcon"
              hugeicons="DeleteIcon"
              phosphor="TrashIcon"
              tabler="IconTrash"
              remixicon="RiDeleteBinLine"
            />
            Delete
          </ContextMenuItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export { ContextMenuIcons };
