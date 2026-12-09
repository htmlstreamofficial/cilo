"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const ITEMS = [
  {
    title: "Overview",
    icon: (
      <IconPlaceholder
        lucide="LayoutGridIcon"
        hugeicons="GridViewIcon"
        phosphor="SquaresFourIcon"
        tabler="IconLayoutGrid"
        remixicon="RiLayoutGridLine"
      />
    ),
  },
  {
    title: "Orders",
    icon: (
      <IconPlaceholder
        lucide="ShoppingCartIcon"
        hugeicons="ShoppingCart01Icon"
        phosphor="ShoppingCartIcon"
        tabler="IconShoppingCart"
        remixicon="RiShoppingCartLine"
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
  {
    title: "Customers",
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
];

// Opening the side panel folds the nav to its rail to make room and remembers
// how it was; closing the panel puts it back. The nav can still be opened by hand.
function PanelFoldsSidebar() {
  const id = React.useId();
  const [open, setOpen] = React.useState(true);
  const [panel, setPanel] = React.useState(false);
  const before = React.useRef(open);

  const togglePanel = () => {
    if (!panel) {
      before.current = open;
      setOpen(false);
    } else {
      setOpen(before.current);
    }
    setPanel(!panel);
  };

  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {ITEMS.map((item, i) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      render={<a href="#" />}
                      isActive={i === 1}
                      aria-current={i === 1 ? "page" : undefined}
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
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex-row">
        <div className="flex flex-1 flex-col">
          <header className="flex h-12 items-center gap-2 px-4">
            <SidebarTrigger />
            <span className="text-sm font-medium">Orders</span>
            <Button
              variant="outline"
              size="sm"
              className="ms-auto"
              aria-expanded={panel}
              aria-controls={`${id}-assistant`}
              onClick={togglePanel}
            >
              <IconPlaceholder
                lucide="SparklesIcon"
                hugeicons="SparklesIcon"
                phosphor="SparkleIcon"
                tabler="IconSparkles"
                remixicon="RiSparkling2Line"
                data-icon="inline-start"
              />
              Assistant
            </Button>
          </header>
          <p className="px-4 text-sm text-muted-foreground">
            Open the assistant: the nav folds to its rail, and comes back when
            the assistant closes.
          </p>
        </div>
        {panel && (
          <aside
            id={`${id}-assistant`}
            aria-label="Assistant"
            className="flex w-72 flex-col gap-2 border-s p-4"
          >
            <h2 className="text-sm font-medium">Assistant</h2>
            <p className="text-sm text-muted-foreground">
              Ask about an order, a product or a customer.
            </p>
          </aside>
        )}
      </SidebarInset>
    </SidebarProvider>
  );
}

export { PanelFoldsSidebar };
