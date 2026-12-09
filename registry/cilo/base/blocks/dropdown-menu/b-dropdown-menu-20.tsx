"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Each row explains itself beneath its label, and Publish keeps its reason in
// the row rather than a hover hint; `label` keeps typeahead on the action name.
function ExplainedAvailabilityMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Share
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuItem label="Copy link">
            <IconPlaceholder
              lucide="LinkIcon"
              hugeicons="Link01Icon"
              phosphor="LinkIcon"
              tabler="IconLink"
              remixicon="RiLinkM"
            />
            <span className="flex flex-col">
              Copy link
              <span className="text-xs text-muted-foreground">
                Anyone at Acme with the link can view
              </span>
            </span>
          </DropdownMenuItem>
          <DropdownMenuItem label="Invite people">
            <IconPlaceholder
              lucide="UserPlusIcon"
              hugeicons="UserAdd01Icon"
              phosphor="UserPlusIcon"
              tabler="IconUserPlus"
              remixicon="RiUserAddLine"
            />
            <span className="flex flex-col">
              Invite people…
              <span className="text-xs text-muted-foreground">
                Choose who can edit
              </span>
            </span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem label="Publish to web" disabled>
            <IconPlaceholder
              lucide="GlobeIcon"
              hugeicons="Globe02Icon"
              phosphor="GlobeIcon"
              tabler="IconWorld"
              remixicon="RiGlobalLine"
            />
            <span className="flex flex-col">
              Publish to web
              <span className="text-xs text-muted-foreground">
                Add a title to publish
              </span>
            </span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <IconPlaceholder
              lucide="DownloadIcon"
              hugeicons="Download01Icon"
              phosphor="DownloadSimpleIcon"
              tabler="IconDownload"
              remixicon="RiDownloadLine"
            />
            Download PDF
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { ExplainedAvailabilityMenu };
