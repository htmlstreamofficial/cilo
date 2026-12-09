"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function ButtonGroupDropdown() {
  return (
    <ButtonGroup>
      <Button variant="outline">Follow</Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline" className="pl-2!" />}
        >
          <IconPlaceholder
            lucide="ChevronDownIcon"
            hugeicons="ArrowDown01Icon"
            phosphor="CaretDownIcon"
            tabler="IconChevronDown"
            remixicon="RiArrowDownSLine"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="VolumeOffIcon"
                hugeicons="VolumeOffIcon"
                phosphor="SpeakerSlashIcon"
                tabler="IconVolumeOff"
                remixicon="RiVolumeMuteLine"
              />
              Mute Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="CheckIcon"
                hugeicons="Tick02Icon"
                phosphor="CheckIcon"
                tabler="IconCheck"
                remixicon="RiCheckLine"
              />
              Mark as Read
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="AlertTriangleIcon"
                hugeicons="Alert02Icon"
                phosphor="WarningIcon"
                tabler="IconAlertTriangle"
                remixicon="RiAlertLine"
              />
              Report Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="UserRoundXIcon"
                hugeicons="UserRemove01Icon"
                phosphor="UserMinusIcon"
                tabler="IconUserX"
                remixicon="RiUserUnfollowLine"
              />
              Block User
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="ShareIcon"
                hugeicons="ShareIcon"
                phosphor="ShareIcon"
                tabler="IconShare"
                remixicon="RiShareLine"
              />
              Share Conversation
            </DropdownMenuItem>
            <DropdownMenuItem>
              <IconPlaceholder
                lucide="CopyIcon"
                hugeicons="CopyIcon"
                phosphor="CopyIcon"
                tabler="IconCopy"
                remixicon="RiFileCopyLine"
              />
              Copy Conversation
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive">
              <IconPlaceholder
                lucide="TrashIcon"
                hugeicons="DeleteIcon"
                phosphor="TrashIcon"
                tabler="IconTrash"
                remixicon="RiDeleteBinLine"
              />
              Delete Conversation
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}

export { ButtonGroupDropdown };
