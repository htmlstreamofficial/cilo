"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const GROUPS = [
  {
    label: "Sell",
    items: [
      {
        title: "Orders",
        icon: (
          <IconPlaceholder
            lucide="ShoppingBagIcon"
            hugeicons="ShoppingBag01Icon"
            phosphor="ShoppingBagIcon"
            tabler="IconShoppingBag"
            remixicon="RiShoppingBagLine"
          />
        ),
      },
      {
        title: "Products",
        icon: (
          <IconPlaceholder
            lucide="PackageIcon"
            hugeicons="PackageIcon"
            phosphor="PackageIcon"
            tabler="IconPackage"
            remixicon="RiBox3Line"
          />
        ),
      },
    ],
  },
  {
    label: "Ship",
    items: [
      {
        title: "Deliveries",
        icon: (
          <IconPlaceholder
            lucide="TruckIcon"
            hugeicons="DeliveryTruck01Icon"
            phosphor="TruckIcon"
            tabler="IconTruck"
            remixicon="RiTruckLine"
          />
        ),
      },
      {
        title: "Returns",
        icon: (
          <IconPlaceholder
            lucide="Undo2Icon"
            hugeicons="ArrowTurnBackwardIcon"
            phosphor="ArrowUUpLeftIcon"
            tabler="IconArrowBackUp"
            remixicon="RiArrowGoBackLine"
          />
        ),
      },
    ],
  },
  {
    label: "Grow",
    items: [
      {
        title: "Discounts",
        icon: (
          <IconPlaceholder
            lucide="TicketPercentIcon"
            hugeicons="DiscountTag01Icon"
            phosphor="TicketIcon"
            tabler="IconDiscount"
            remixicon="RiCoupon3Line"
          />
        ),
      },
      {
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
    ],
  },
];

// In the icon rail a group label fades out, which leaves the groups running
// together; a hairline takes its place between the groups, as stock places a SidebarSeparator.
function GroupHairlineSidebar() {
  return (
    <SidebarProvider defaultOpen={false}>
      <Sidebar collapsible="icon">
        <SidebarContent>
          {GROUPS.map((group, i) => (
            <React.Fragment key={group.label}>
              {i > 0 && (
                // The stock separator is w-full, so its inset comes from a padded wrapper.
                <div className="hidden px-2 group-data-[collapsible=icon]:block">
                  <SidebarSeparator className="mx-0" />
                </div>
              )}
              <SidebarGroup>
                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          render={<a href="#" />}
                          tooltip={item.title}
                        >
                          {item.icon}
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </React.Fragment>
          ))}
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

export { GroupHairlineSidebar };
