"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

function CommandManyItems() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex flex-col gap-4">
      <Button onClick={() => setOpen(true)} variant="outline" className="w-fit">
        Open Menu
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Navigation">
              <CommandItem>
                <IconPlaceholder
                  lucide="HomeIcon"
                  hugeicons="HomeIcon"
                  phosphor="HouseIcon"
                  tabler="IconHome"
                  remixicon="RiHomeLine"
                />
                <span>Home</span>
                <CommandShortcut>⌘H</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="InboxIcon"
                  hugeicons="InboxIcon"
                  phosphor="TrayIcon"
                  tabler="IconInbox"
                  remixicon="RiInboxLine"
                />
                <span>Inbox</span>
                <CommandShortcut>⌘I</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="FileTextIcon"
                  hugeicons="File01Icon"
                  phosphor="FileTextIcon"
                  tabler="IconFileText"
                  remixicon="RiFileTextLine"
                />
                <span>Documents</span>
                <CommandShortcut>⌘D</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="FolderIcon"
                  hugeicons="FolderIcon"
                  phosphor="FolderIcon"
                  tabler="IconFolder"
                  remixicon="RiFolderLine"
                />
                <span>Folders</span>
                <CommandShortcut>⌘F</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Actions">
              <CommandItem>
                <IconPlaceholder
                  lucide="PlusIcon"
                  hugeicons="PlusSignIcon"
                  phosphor="PlusIcon"
                  tabler="IconPlus"
                  remixicon="RiAddLine"
                />
                <span>New File</span>
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="FolderPlusIcon"
                  hugeicons="FolderAddIcon"
                  phosphor="FolderPlusIcon"
                  tabler="IconFolderPlus"
                  remixicon="RiFolderAddLine"
                />
                <span>New Folder</span>
                <CommandShortcut>⇧⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="CopyIcon"
                  hugeicons="CopyIcon"
                  phosphor="CopyIcon"
                  tabler="IconCopy"
                  remixicon="RiFileCopyLine"
                />
                <span>Copy</span>
                <CommandShortcut>⌘C</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="ScissorsIcon"
                  hugeicons="ScissorIcon"
                  phosphor="ScissorsIcon"
                  tabler="IconCut"
                  remixicon="RiScissorsLine"
                />
                <span>Cut</span>
                <CommandShortcut>⌘X</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="ClipboardPasteIcon"
                  hugeicons="ClipboardIcon"
                  phosphor="ClipboardIcon"
                  tabler="IconClipboard"
                  remixicon="RiClipboardLine"
                />
                <span>Paste</span>
                <CommandShortcut>⌘V</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="TrashIcon"
                  hugeicons="DeleteIcon"
                  phosphor="TrashIcon"
                  tabler="IconTrash"
                  remixicon="RiDeleteBinLine"
                />
                <span>Delete</span>
                <CommandShortcut>⌫</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="View">
              <CommandItem>
                <IconPlaceholder
                  lucide="LayoutGridIcon"
                  hugeicons="GridViewIcon"
                  phosphor="SquaresFourIcon"
                  tabler="IconLayoutGrid"
                  remixicon="RiLayoutGridLine"
                />
                <span>Grid View</span>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="ListIcon"
                  hugeicons="LeftToRightListBulletIcon"
                  phosphor="ListIcon"
                  tabler="IconList"
                  remixicon="RiListUnordered"
                />
                <span>List View</span>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="ZoomInIcon"
                  hugeicons="ZoomInAreaIcon"
                  phosphor="MagnifyingGlassPlusIcon"
                  tabler="IconZoomIn"
                  remixicon="RiZoomInLine"
                />
                <span>Zoom In</span>
                <CommandShortcut>⌘+</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="ZoomOutIcon"
                  hugeicons="ZoomOutAreaIcon"
                  phosphor="MagnifyingGlassMinusIcon"
                  tabler="IconZoomOut"
                  remixicon="RiZoomOutLine"
                />
                <span>Zoom Out</span>
                <CommandShortcut>⌘-</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Account">
              <CommandItem>
                <IconPlaceholder
                  lucide="UserIcon"
                  hugeicons="UserIcon"
                  phosphor="UserIcon"
                  tabler="IconUser"
                  remixicon="RiUserLine"
                />
                <span>Profile</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="CreditCardIcon"
                  hugeicons="CreditCardIcon"
                  phosphor="CreditCardIcon"
                  tabler="IconCreditCard"
                  remixicon="RiBankCardLine"
                />
                <span>Billing</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="SettingsIcon"
                  hugeicons="SettingsIcon"
                  phosphor="GearIcon"
                  tabler="IconSettings"
                  remixicon="RiSettingsLine"
                />
                <span>Settings</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="BellIcon"
                  hugeicons="NotificationIcon"
                  phosphor="BellIcon"
                  tabler="IconBell"
                  remixicon="RiNotificationLine"
                />
                <span>Notifications</span>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="HelpCircleIcon"
                  hugeicons="HelpCircleIcon"
                  phosphor="QuestionIcon"
                  tabler="IconHelpCircle"
                  remixicon="RiQuestionLine"
                />
                <span>Help & Support</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Tools">
              <CommandItem>
                <IconPlaceholder
                  lucide="CalculatorIcon"
                  hugeicons="Calculator01Icon"
                  phosphor="CalculatorIcon"
                  tabler="IconCalculator"
                  remixicon="RiCalculatorLine"
                />
                <span>Calculator</span>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="CalendarIcon"
                  hugeicons="Calendar01Icon"
                  phosphor="CalendarIcon"
                  tabler="IconCalendar"
                  remixicon="RiCalendarLine"
                />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="ImageIcon"
                  hugeicons="ImageIcon"
                  phosphor="ImageIcon"
                  tabler="IconPhoto"
                  remixicon="RiImageLine"
                />
                <span>Image Editor</span>
              </CommandItem>
              <CommandItem>
                <IconPlaceholder
                  lucide="CodeIcon"
                  hugeicons="CodeIcon"
                  phosphor="CodeIcon"
                  tabler="IconCode"
                  remixicon="RiCodeLine"
                />
                <span>Code Editor</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  );
}

export { CommandManyItems };
