"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";

const CURRENT = "inbox";

const destinations = [
  {
    id: "inbox",
    title: "Inbox",
    icon: (
      <IconPlaceholder
        lucide="InboxIcon"
        hugeicons="InboxIcon"
        phosphor="TrayIcon"
        tabler="IconInbox"
        remixicon="RiInboxLine"
      />
    ),
  },
  {
    id: "tickets",
    title: "Tickets",
    icon: (
      <IconPlaceholder
        lucide="MessageSquareIcon"
        hugeicons="MessageIcon"
        phosphor="ChatCircleIcon"
        tabler="IconMessage"
        remixicon="RiChat1Line"
      />
    ),
  },
  {
    id: "contacts",
    title: "Contacts",
    icon: (
      <IconPlaceholder
        lucide="UsersIcon"
        hugeicons="UserMultipleIcon"
        phosphor="UsersIcon"
        tabler="IconUsers"
        remixicon="RiGroupLine"
      />
    ),
  },
  {
    id: "reports",
    title: "Reports",
    icon: (
      <IconPlaceholder
        lucide="ChartColumnIcon"
        hugeicons="ChartColumnIcon"
        phosphor="ChartBarIcon"
        tabler="IconChartBar"
        remixicon="RiBarChartLine"
      />
    ),
  },
  {
    id: "knowledge-base",
    title: "Knowledge base",
    icon: (
      <IconPlaceholder
        lucide="BookOpenIcon"
        hugeicons="BookOpen02Icon"
        phosphor="BookOpenIcon"
        tabler="IconBook"
        remixicon="RiBookOpenLine"
      />
    ),
  },
];

// The current page stays checked and disabled, its reason part of the item's name.
function CustomizeMenu({
  shown,
  onToggle,
}: {
  shown: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton />}>
            <IconPlaceholder
              lucide="Settings2Icon"
              hugeicons="Settings05Icon"
              phosphor="SlidersHorizontalIcon"
              tabler="IconAdjustmentsHorizontal"
              remixicon="RiEqualizerLine"
            />
            <span>Customize</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-56"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>Show in sidebar</DropdownMenuLabel>
              {destinations.map((item) =>
                item.id === CURRENT ? (
                  <DropdownMenuCheckboxItem key={item.id} checked disabled>
                    {item.title} (current page)
                  </DropdownMenuCheckboxItem>
                ) : (
                  <DropdownMenuCheckboxItem
                    key={item.id}
                    checked={shown.has(item.id)}
                    onCheckedChange={(checked) => onToggle(item.id, checked)}
                  >
                    {item.title}
                  </DropdownMenuCheckboxItem>
                ),
              )}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

// The nav filters the fixed list, so a row checked again returns to its own place.
// A product would store the choice per user; here it is local state.
function CustomizeMenuSidebar() {
  const [shown, setShown] = React.useState(
    () => new Set(["inbox", "tickets", "reports", "knowledge-base"]),
  );

  function toggle(id: string, checked: boolean) {
    setShown((previous) => {
      const next = new Set(previous);
      if (checked) next.add(id);
      else next.delete(id);

      return next;
    });
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {destinations
                  .filter((item) => shown.has(item.id))
                  .map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        render={
                          <a
                            href="#"
                            aria-current={
                              item.id === CURRENT ? "page" : undefined
                            }
                          />
                        }
                        isActive={item.id === CURRENT}
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <CustomizeMenu shown={shown} onToggle={toggle} />
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}

export { CustomizeMenuSidebar };
