"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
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
} from "@/components/ui/sidebar";

const projects = [
  {
    name: "Design Engineering",
    url: "#",
    icon: (
      <IconPlaceholder
        lucide="FrameIcon"
        hugeicons="CropIcon"
        phosphor="CropIcon"
        tabler="IconFrame"
        remixicon="RiCropLine"
      />
    ),
  },
  {
    name: "Travel",
    url: "#",
    icon: (
      <IconPlaceholder
        lucide="MapIcon"
        hugeicons="MapsIcon"
        phosphor="MapTrifoldIcon"
        tabler="IconMap"
        remixicon="RiMapLine"
      />
    ),
  },
];

// open/onOpenChange hand the provider's state to the page, so any control can
// open or close the sidebar — here a Button in the inset header.
function ControlledSidebar() {
  const [open, setOpen] = React.useState(true);

  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton render={<a href={project.url} />}>
                      {project.icon}
                      <span>{project.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOpen((open) => !open)}
          >
            <IconPlaceholder
              lucide="PanelLeftIcon"
              hugeicons="SidebarLeftIcon"
              phosphor="SidebarIcon"
              tabler="IconLayoutSidebar"
              remixicon="RiSideBarLine"
              data-icon="inline-start"
            />
            {open ? "Close" : "Open"} Sidebar
          </Button>
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { ControlledSidebar };
