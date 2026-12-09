"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const items = [
  {
    title: "Notifications",
    count: 12,
    icon: (
      <IconPlaceholder
        lucide="BellIcon"
        hugeicons="NotificationIcon"
        phosphor="BellIcon"
        tabler="IconBell"
        remixicon="RiNotificationLine"
      />
    ),
  },
  {
    title: "Invoices",
    count: 4,
    icon: (
      <IconPlaceholder
        lucide="CreditCardIcon"
        hugeicons="CreditCardIcon"
        phosphor="CreditCardIcon"
        tabler="IconCreditCard"
        remixicon="RiBankCardLine"
      />
    ),
  },
  {
    title: "Files",
    icon: (
      <IconPlaceholder
        lucide="FolderIcon"
        hugeicons="FolderIcon"
        phosphor="FolderIcon"
        tabler="IconFolder"
        remixicon="RiFolderLine"
      />
    ),
  },
];

// The badge hides in the icon rail, so the count moves into the tooltip there; the
// aria-label keeps it in the button's name, so the badge itself is not read twice.
function CountsIconSidebar() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      render={<a href="#" />}
                      tooltip={
                        item.count
                          ? `${item.title} · ${item.count}`
                          : item.title
                      }
                      aria-label={
                        item.count ? `${item.title}, ${item.count}` : undefined
                      }
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                    {item.count ? (
                      <SidebarMenuBadge aria-hidden="true">
                        {item.count}
                      </SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { CountsIconSidebar };
