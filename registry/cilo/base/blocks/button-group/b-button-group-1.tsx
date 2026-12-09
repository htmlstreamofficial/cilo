"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function ButtonGroupDemo() {
  const [label, setLabel] = React.useState("personal");

  return (
    <ButtonGroup>
      <ButtonGroup className="hidden sm:flex">
        <Button variant="outline" size="icon" aria-label="Go Back">
          <IconPlaceholder
            lucide="ArrowLeftIcon"
            hugeicons="ArrowLeft01Icon"
            phosphor="ArrowLeftIcon"
            tabler="IconArrowLeft"
            remixicon="RiArrowLeftLine"
          />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Archive</Button>
        <Button variant="outline">Report</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Snooze</Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" size="icon" aria-label="More Options" />
            }
          >
            <IconPlaceholder
              lucide="MoreHorizontalIcon"
              hugeicons="MoreHorizontalCircle01Icon"
              phosphor="DotsThreeOutlineIcon"
              tabler="IconDots"
              remixicon="RiMoreLine"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="MailCheckIcon"
                  hugeicons="MailValidation01Icon"
                  phosphor="EnvelopeOpenIcon"
                  tabler="IconMailCheck"
                  remixicon="RiMailCheckLine"
                />
                Mark as Read
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="ArchiveIcon"
                  hugeicons="Archive02Icon"
                  phosphor="ArchiveIcon"
                  tabler="IconArchive"
                  remixicon="RiArchiveLine"
                />
                Archive
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="ClockIcon"
                  hugeicons="Clock01Icon"
                  phosphor="ClockIcon"
                  tabler="IconClock"
                  remixicon="RiTimeLine"
                />
                Snooze
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="CalendarPlusIcon"
                  hugeicons="CalendarAdd01Icon"
                  phosphor="CalendarPlusIcon"
                  tabler="IconCalendarPlus"
                  remixicon="RiCalendarEventLine"
                />
                Add to Calendar
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconPlaceholder
                  lucide="ListFilterIcon"
                  hugeicons="FilterHorizontalIcon"
                  phosphor="FunnelSimpleIcon"
                  tabler="IconFilter"
                  remixicon="RiFilter3Line"
                />
                Add to List
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <IconPlaceholder
                    lucide="TagIcon"
                    hugeicons="Tag01Icon"
                    phosphor="TagIcon"
                    tabler="IconTag"
                    remixicon="RiPriceTag3Line"
                  />
                  Label As...
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup
                    value={label}
                    onValueChange={setLabel}
                  >
                    <DropdownMenuRadioItem value="personal">
                      Personal
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="work">
                      Work
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="other">
                      Other
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant="destructive">
                <IconPlaceholder
                  lucide="Trash2Icon"
                  hugeicons="Delete02Icon"
                  phosphor="TrashIcon"
                  tabler="IconTrash"
                  remixicon="RiDeleteBinLine"
                />
                Trash
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </ButtonGroup>
  );
}

export { ButtonGroupDemo };
