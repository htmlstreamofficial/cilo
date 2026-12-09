"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";

function MenubarIcons() {
  return (
    <Menubar className="w-72">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <IconPlaceholder
              lucide="FileIcon"
              hugeicons="FileIcon"
              phosphor="FileIcon"
              tabler="IconFile"
              remixicon="RiFileLine"
            />
            New File <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <IconPlaceholder
              lucide="FolderIcon"
              hugeicons="FolderIcon"
              phosphor="FolderIcon"
              tabler="IconFolder"
              remixicon="RiFolderLine"
            />
            Open Folder
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <IconPlaceholder
              lucide="SaveIcon"
              hugeicons="FloppyDiskIcon"
              phosphor="FloppyDiskIcon"
              tabler="IconDeviceFloppy"
              remixicon="RiSaveLine"
            />
            Save <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>More</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              <IconPlaceholder
                lucide="SettingsIcon"
                hugeicons="SettingsIcon"
                phosphor="GearIcon"
                tabler="IconSettings"
                remixicon="RiSettingsLine"
              />
              Settings
            </MenubarItem>
            <MenubarItem>
              <IconPlaceholder
                lucide="HelpCircleIcon"
                hugeicons="HelpCircleIcon"
                phosphor="QuestionIcon"
                tabler="IconHelpCircle"
                remixicon="RiQuestionLine"
              />
              Help
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem variant="destructive">
              <IconPlaceholder
                lucide="TrashIcon"
                hugeicons="DeleteIcon"
                phosphor="TrashIcon"
                tabler="IconTrash"
                remixicon="RiDeleteBinLine"
              />
              Delete
            </MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

export { MenubarIcons };
