"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const CURRENT = "Dashboard";

const pages = [
  { title: "Dashboard" },
  { title: "Projects" },
  { title: "Reports" },
  { title: "Audit log", unavailable: "On the Business plan" },
  { title: "Settings" },
];

// An unavailable page keeps its place but is no link: a disabled row whose
// visible reason is its description.
function UnavailableRow({ title, reason }: { title: string; reason: string }) {
  const reasonId = React.useId();

  return (
    <SidebarMenuItem>
      <SidebarMenuButton disabled aria-describedby={reasonId}>
        <span>{title}</span>
        <IconPlaceholder
          lucide="LockIcon"
          hugeicons="LockIcon"
          phosphor="LockIcon"
          tabler="IconLock"
          remixicon="RiLockLine"
          className="ms-auto"
        />
      </SidebarMenuButton>
      <p id={reasonId} className="px-2 pb-1 text-xs text-sidebar-foreground/70">
        {reason}
      </p>
    </SidebarMenuItem>
  );
}

function UnavailableSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {pages.map((page) =>
                  page.unavailable ? (
                    <UnavailableRow
                      key={page.title}
                      title={page.title}
                      reason={page.unavailable}
                    />
                  ) : (
                    <SidebarMenuItem key={page.title}>
                      <SidebarMenuButton
                        render={
                          <a
                            href="#"
                            aria-current={
                              page.title === CURRENT ? "page" : undefined
                            }
                          />
                        }
                        isActive={page.title === CURRENT}
                      >
                        <span>{page.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ),
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { UnavailableSidebar };
