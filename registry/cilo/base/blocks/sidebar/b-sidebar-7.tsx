"use client";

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
    name: "Sales & Marketing",
    url: "#",
    icon: (
      <IconPlaceholder
        lucide="PieChartIcon"
        hugeicons="PieChartIcon"
        phosphor="ChartPieIcon"
        tabler="IconChartPie"
        remixicon="RiPieChartLine"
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

// The render prop turns each menu button into a link, keeping its styles.
function MenuSidebar() {
  return (
    <SidebarProvider>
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
    </SidebarProvider>
  );
}

export { MenuSidebar };
