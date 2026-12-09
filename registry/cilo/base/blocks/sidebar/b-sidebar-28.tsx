"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";

const PAGES = ["Overview", "Projects", "Reports", "Settings"];
const CURRENT = "Projects";

const panelIcon = (
  <IconPlaceholder
    lucide="PanelLeftIcon"
    hugeicons="SidebarLeftIcon"
    phosphor="SidebarIcon"
    tabler="IconLayoutSidebar"
    remixicon="RiSideBarLine"
    data-icon="inline-start"
  />
);

// Hiding moves focus to the page's Navigation button, as the hide button goes with
// the sidebar; showing focuses the current page. Hidden, the sidebar is inert.
function HideReopenLayout() {
  const { open, setOpen, openMobile, setOpenMobile, isMobile } = useSidebar();
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const currentRef = React.useRef<HTMLAnchorElement>(null);
  const pending = React.useRef<"toggle" | "current" | null>(null);
  const expanded = isMobile ? openMobile : open;

  React.useEffect(() => {
    const target = pending.current;
    pending.current = null;
    if (target === "toggle") toggleRef.current?.focus();
    if (target === "current") currentRef.current?.focus();
  }, [open]);

  function hide() {
    // The phone drawer returns focus to its opener by itself.
    if (isMobile) {
      setOpenMobile(false);
      return;
    }
    pending.current = "toggle";
    setOpen(false);
  }

  function toggle() {
    if (isMobile) {
      setOpenMobile(!openMobile);
      return;
    }
    pending.current = open ? null : "current";
    setOpen(!open);
  }

  return (
    <>
      <Sidebar inert={!isMobile && !open}>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={hide}>
                {panelIcon}
                <span>Hide navigation</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {PAGES.map((page) => (
                  <SidebarMenuItem key={page}>
                    <SidebarMenuButton
                      render={
                        <a
                          ref={page === CURRENT ? currentRef : undefined}
                          href="#"
                          aria-current={page === CURRENT ? "page" : undefined}
                        />
                      }
                      isActive={page === CURRENT}
                    >
                      <span>{page}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 px-4">
          <Button
            ref={toggleRef}
            variant="ghost"
            size="sm"
            aria-expanded={expanded}
            onClick={toggle}
          >
            {panelIcon}
            Navigation
          </Button>
          <span className="text-sm font-medium">{CURRENT}</span>
        </header>
      </SidebarInset>
    </>
  );
}

function HideReopenSidebar() {
  return (
    <SidebarProvider>
      <HideReopenLayout />
    </SidebarProvider>
  );
}

export { HideReopenSidebar };
