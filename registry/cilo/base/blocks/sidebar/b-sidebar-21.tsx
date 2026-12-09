"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const CURRENT = "Returns";

type Section = { title: string; icon: React.ReactNode; pages: string[] };

const sections: Section[] = [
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
    pages: ["All orders", "Returns", "Drafts"],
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
    pages: ["Catalog", "Inventory"],
  },
];

const chevron = (
  <IconPlaceholder
    lucide="ChevronRightIcon"
    hugeicons="ArrowRight01Icon"
    phosphor="CaretRightIcon"
    tabler="IconChevronRight"
    remixicon="RiArrowRightSLine"
    className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90"
  />
);

// The rail hides SidebarMenuSub, so there a section opens its pages as a menu beside its icon;
// switching modes swaps the trigger element, so focus moves to the new one if it was on the old.
function NavSection({ section }: { section: Section }) {
  const { state, isMobile } = useSidebar();
  const rail = state === "collapsed" && !isMobile;
  const holdsCurrent = section.pages.includes(CURRENT);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const hadFocus = React.useRef(false);

  React.useEffect(() => {
    const active = document.activeElement;
    const restore = hadFocus.current && (!active || active === document.body);
    hadFocus.current = false;
    if (restore) buttonRef.current?.focus();
  }, [rail]);

  const focusProps = {
    ref: buttonRef,
    onFocus: () => {
      hadFocus.current = true;
    },
    // Any blur clears the flag except one from a button that is being unmounted.
    onBlur: (event: React.FocusEvent) => {
      if (event.relatedTarget || event.currentTarget.isConnected)
        hadFocus.current = false;
    },
  };

  if (rail) {
    return (
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            {...focusProps}
            render={
              <SidebarMenuButton
                isActive={holdsCurrent}
                tooltip={section.title}
              />
            }
          >
            {section.icon}
            <span>{section.title}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="min-w-48"
            side="right"
            align="start"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>{section.title}</DropdownMenuLabel>
              {section.pages.map((page) => (
                <DropdownMenuItem
                  key={page}
                  render={
                    <a
                      href="#"
                      aria-current={page === CURRENT ? "page" : undefined}
                    />
                  }
                >
                  {page === CURRENT ? (
                    <span className="font-medium">{page}</span>
                  ) : (
                    page
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    );
  }

  return (
    <Collapsible defaultOpen={holdsCurrent} className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger
          {...focusProps}
          render={<SidebarMenuButton isActive={holdsCurrent} />}
        >
          {section.icon}
          <span>{section.title}</span>
          {chevron}
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {section.pages.map((page) => (
              <SidebarMenuSubItem key={page}>
                <SidebarMenuSubButton
                  render={
                    <a
                      href="#"
                      aria-current={page === CURRENT ? "page" : undefined}
                    />
                  }
                  isActive={page === CURRENT}
                >
                  <span>{page}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

// Opens in the icon rail; the header's trigger (or ⌘B) expands it into inline sections.
function RailFlyoutSidebar() {
  return (
    <SidebarProvider defaultOpen={false}>
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    render={<a href="#" />}
                    tooltip="Dashboard"
                  >
                    <IconPlaceholder
                      lucide="LayoutGridIcon"
                      hugeicons="GridViewIcon"
                      phosphor="SquaresFourIcon"
                      tabler="IconLayoutGrid"
                      remixicon="RiLayoutGridLine"
                    />
                    <span>Dashboard</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                {sections.map((section) => (
                  <NavSection key={section.title} section={section} />
                ))}
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#" />} tooltip="Settings">
                    <IconPlaceholder
                      lucide="SettingsIcon"
                      hugeicons="SettingsIcon"
                      phosphor="GearIcon"
                      tabler="IconSettings"
                      remixicon="RiSettingsLine"
                    />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { RailFlyoutSidebar };
