"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const channels = [
  { name: "general", count: 8 },
  { name: "design", count: 3 },
  { name: "releases", count: 14 },
];

// The count and the row's menu share one slot: at rest the count shows, under the pointer,
// focus or an open menu the action replaces it (touch always); the link's name keeps the count.
function SharedSlotSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Channels</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {channels.map((channel) => (
                  <SidebarMenuItem key={channel.name}>
                    <SidebarMenuButton
                      render={<a href="#" />}
                      aria-label={`${channel.name}, ${channel.count} unread`}
                    >
                      <IconPlaceholder
                        lucide="HashIcon"
                        hugeicons="HashtagIcon"
                        phosphor="HashIcon"
                        tabler="IconHash"
                        remixicon="RiHashtag"
                      />
                      <span>{channel.name}</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge
                      aria-hidden="true"
                      className="max-md:invisible group-focus-within/menu-item:invisible group-hover/menu-item:invisible group-has-data-popup-open/menu-item:invisible"
                    >
                      {channel.count}
                    </SidebarMenuBadge>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<SidebarMenuAction showOnHover />}
                      >
                        <IconPlaceholder
                          lucide="MoreHorizontalIcon"
                          hugeicons="MoreHorizontalCircle01Icon"
                          phosphor="DotsThreeOutlineIcon"
                          tabler="IconDots"
                          remixicon="RiMoreLine"
                        />
                        <span className="sr-only">
                          More for #{channel.name}
                        </span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent side="right" align="start">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Mark as read</DropdownMenuItem>
                          <DropdownMenuItem>Mute channel</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { SharedSlotSidebar };
