"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  SidebarTrigger,
} from "@/components/ui/sidebar";

const WORKSPACES = [
  {
    id: "studio",
    name: "Studio",
    pages: ["Overview", "Campaigns", "Assets", "Reports"],
  },
  {
    id: "field-ops",
    name: "Field Ops",
    pages: ["Overview", "Crews", "Equipment", "Reports"],
  },
];

// Switching swaps the destinations; a current page the new workspace lacks
// falls back to its Overview, and the status line says so.
function WorkspaceSwitchSidebar() {
  const [workspaceId, setWorkspaceId] = React.useState("studio");
  const [current, setCurrent] = React.useState("Campaigns");
  const [status, setStatus] = React.useState("");
  const workspace =
    WORKSPACES.find((item) => item.id === workspaceId) ?? WORKSPACES[0]!;

  function switchTo(id: string) {
    const next = WORKSPACES.find((item) => item.id === id);
    if (!next || next.id === workspaceId) return;
    const kept = next.pages.includes(current);
    setWorkspaceId(next.id);
    if (!kept) setCurrent("Overview");
    setStatus(
      kept
        ? `Switched to ${next.name}.`
        : `Switched to ${next.name}. ${current} isn't in ${next.name}, showing Overview.`,
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                  <div className="grid flex-1 text-start text-sm leading-tight">
                    <span className="truncate font-medium">
                      {workspace.name}
                    </span>
                    <span className="truncate text-xs">Workspace</span>
                  </div>
                  <IconPlaceholder
                    lucide="ChevronsUpDownIcon"
                    hugeicons="UnfoldMoreIcon"
                    phosphor="CaretUpDownIcon"
                    tabler="IconSelector"
                    remixicon="RiArrowUpDownLine"
                    className="ms-auto"
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="min-w-56" align="start">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                    <DropdownMenuRadioGroup
                      value={workspaceId}
                      onValueChange={switchTo}
                    >
                      {WORKSPACES.map((item) => (
                        <DropdownMenuRadioItem key={item.id} value={item.id}>
                          {item.name}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu aria-label={`${workspace.name} pages`}>
                {workspace.pages.map((page) => (
                  <SidebarMenuItem key={page}>
                    <SidebarMenuButton
                      render={
                        <a
                          href="#"
                          aria-current={page === current ? "page" : undefined}
                        />
                      }
                      isActive={page === current}
                      onClick={() => setCurrent(page)}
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
          <SidebarTrigger />
          <span className="text-sm font-medium">
            {workspace.name} · {current}
          </span>
        </header>
        <p role="status" className="px-4 text-sm text-muted-foreground">
          {status}
        </p>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { WorkspaceSwitchSidebar };
