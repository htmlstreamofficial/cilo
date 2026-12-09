"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const projects = [
  {
    name: "Design Engineering",
    url: "#",
    badge: "24",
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
    badge: "12",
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
    badge: "3",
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

function MenuBadgeSidebar() {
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
                    <SidebarMenuBadge>{project.badge}</SidebarMenuBadge>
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

export { MenuBadgeSidebar };
