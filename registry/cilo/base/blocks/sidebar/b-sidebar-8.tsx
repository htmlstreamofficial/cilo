"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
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

// SidebarMenuAction sits beside the item's button; here it triggers a per-item menu.
function MenuActionSidebar() {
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
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<SidebarMenuAction />}>
                        <IconPlaceholder
                          lucide="MoreHorizontalIcon"
                          hugeicons="MoreHorizontalCircle01Icon"
                          phosphor="DotsThreeOutlineIcon"
                          tabler="IconDots"
                          remixicon="RiMoreLine"
                        />
                        <span className="sr-only">More</span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent side="right" align="start">
                        <DropdownMenuGroup>
                          <DropdownMenuItem>Edit Project</DropdownMenuItem>
                          <DropdownMenuItem>Delete Project</DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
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

export { MenuActionSidebar };
