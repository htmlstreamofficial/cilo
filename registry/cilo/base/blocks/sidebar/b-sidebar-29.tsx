"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

// The page beside the agent and what the agent says about it.
const page: { title: string; lines: [string, string]; agent: string } = {
  title: "Arrivals",
  lines: [
    "Sixteen arrivals tonight, nine of them roomed.",
    "The first check-in is at 2:00 PM.",
  ],
  agent:
    "Sixteen of tonight’s arrivals have no room yet. I can room all of them now, one slip to approve.",
};

// The header's Agent button reports the panel's state for the layout in use:
// the column on desktop, the sheet on a phone.
function AgentToggle() {
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();
  const expanded = isMobile ? openMobile : open;

  return (
    <Button
      variant="outline"
      size="sm"
      aria-expanded={expanded}
      className="ms-auto"
      onClick={toggleSidebar}
    >
      {expanded ? (
        <IconPlaceholder
          lucide="PanelRightCloseIcon"
          hugeicons="SidebarRight01Icon"
          phosphor="SidebarSimpleIcon"
          tabler="IconLayoutSidebarRightCollapse"
          remixicon="RiLayoutRight2Line"
          data-icon="inline-start"
        />
      ) : (
        <IconPlaceholder
          lucide="PanelRightIcon"
          hugeicons="SidebarRightIcon"
          phosphor="SidebarIcon"
          tabler="IconLayoutSidebarRight"
          remixicon="RiLayoutRightLine"
          data-icon="inline-start"
        />
      )}
      Agent
    </Button>
  );
}

function AgentClose() {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Close the agent"
      className="ms-auto"
      onClick={toggleSidebar}
    >
      <IconPlaceholder
        lucide="XIcon"
        hugeicons="Cancel01Icon"
        phosphor="XIcon"
        tabler="IconX"
        remixicon="RiCloseLine"
      />
    </Button>
  );
}

// The agent opens on the right: on desktop a column that narrows the page beside it
// instead of covering it, on a phone a sheet over the page, shut by Escape or the overlay.
function AgentColumnSidebar() {
  return (
    <SidebarProvider
      defaultOpen={false}
      style={{ "--sidebar-width": "20rem" } as React.CSSProperties}
    >
      <SidebarInset>
        <header className="flex h-12 items-center gap-3 border-b px-4">
          <h1 className="text-sm font-medium">{page.title}</h1>
          <AgentToggle />
        </header>
        <div className="flex flex-col gap-2 p-4 text-sm">
          <p>{page.lines[0]}</p>
          <p className="text-muted-foreground">{page.lines[1]}</p>
        </div>
      </SidebarInset>
      <Sidebar side="right" collapsible="offcanvas">
        <SidebarHeader className="flex-row items-center">
          <h2 className="ps-2 text-sm font-medium">Agent</h2>
          <AgentClose />
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <p className="p-4 text-sm text-muted-foreground">{page.agent}</p>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { AgentColumnSidebar };
