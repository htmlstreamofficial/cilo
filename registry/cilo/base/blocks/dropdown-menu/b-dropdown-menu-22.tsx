"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const RECENT = ["Invoices 2026", "Shared with legal"];
const FOLDERS = [
  "Archive",
  "Board minutes",
  "Brand assets",
  "Contracts",
  "Customer research",
  "Design reviews",
  "Engineering",
  "Finance",
  "Hiring",
  "Inbox",
  "Invoices 2026",
  "Legal",
  "Marketing",
  "Onboarding",
  "Operations",
  "Partners",
  "Press",
  "Product",
  "Receipts",
  "Roadmaps",
  "Sales",
  "Shared with legal",
  "Support",
  "Taxes",
];

// Moving is a command, so it stays a menu: recent folders first, then every
// folder in a bounded submenu that scrolls with focus; the current one can't run.
function MoveToMenu() {
  const [folder, setFolder] = React.useState("Inbox");

  function folderItem(name: string) {
    const current = name === folder;

    return (
      <DropdownMenuItem
        key={name}
        label={name}
        disabled={current}
        onClick={() => setFolder(name)}
      >
        {name}
        {current ? <DropdownMenuShortcut>Current</DropdownMenuShortcut> : null}
      </DropdownMenuItem>
    );
  }

  return (
    <div className="flex w-full max-w-xs items-center gap-2 rounded-lg border px-3 py-2">
      <div className="flex flex-1 flex-col">
        <span className="text-sm font-medium">brief.pdf</span>
        <span role="status" className="text-xs text-muted-foreground">
          In {folder}
        </span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" />}>
          <IconPlaceholder
            lucide="MoreHorizontalIcon"
            hugeicons="MoreHorizontalCircle01Icon"
            phosphor="DotsThreeIcon"
            tabler="IconDots"
            remixicon="RiMoreLine"
          />
          <span className="sr-only">Actions for brief.pdf</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuItem>Rename</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="max-h-72 w-52">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Recent</DropdownMenuLabel>
                  {RECENT.map(folderItem)}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuLabel>All folders</DropdownMenuLabel>
                  {FOLDERS.map(folderItem)}
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export { MoveToMenu };
