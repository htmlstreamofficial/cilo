"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Card, CardContent } from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

// Synonyms match through `keywords` without being shown in the row:
// "logout" finds Sign out, "bin" finds Trash, "options" finds Preferences.
function SynonymCommand() {
  return (
    <Card className="max-w-sm p-0">
      <CardContent className="p-0">
        <Command>
          <CommandInput placeholder='Try "logout", "bin" or "options"…' />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Commands">
              <CommandItem keywords={["settings", "options", "config"]}>
                <IconPlaceholder
                  lucide="SettingsIcon"
                  hugeicons="Settings01Icon"
                  phosphor="GearIcon"
                  tabler="IconSettings"
                  remixicon="RiSettings3Line"
                />
                <span>Preferences</span>
              </CommandItem>
              <CommandItem keywords={["delete", "remove", "bin"]}>
                <IconPlaceholder
                  lucide="Trash2Icon"
                  hugeicons="Delete02Icon"
                  phosphor="TrashIcon"
                  tabler="IconTrash"
                  remixicon="RiDeleteBinLine"
                />
                <span>Trash</span>
              </CommandItem>
              <CommandItem keywords={["logout", "log out", "exit"]}>
                <IconPlaceholder
                  lucide="LogOutIcon"
                  hugeicons="Logout01Icon"
                  phosphor="SignOutIcon"
                  tabler="IconLogout"
                  remixicon="RiLogoutBoxLine"
                />
                <span>Sign out</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CardContent>
    </Card>
  );
}

export { SynonymCommand };
