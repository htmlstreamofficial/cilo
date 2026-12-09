"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

function GroupActionSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction title="Add Project">
              <IconPlaceholder
                lucide="PlusIcon"
                hugeicons="PlusSignIcon"
                phosphor="PlusIcon"
                tabler="IconPlus"
                remixicon="RiAddLine"
              />
              <span className="sr-only">Add Project</span>
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#" />}>
                    <IconPlaceholder
                      lucide="FrameIcon"
                      hugeicons="CropIcon"
                      phosphor="CropIcon"
                      tabler="IconFrame"
                      remixicon="RiCropLine"
                    />
                    <span>Design Engineering</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton render={<a href="#" />}>
                    <IconPlaceholder
                      lucide="PieChartIcon"
                      hugeicons="PieChartIcon"
                      phosphor="ChartPieIcon"
                      tabler="IconChartPie"
                      remixicon="RiPieChartLine"
                    />
                    <span>Sales & Marketing</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { GroupActionSidebar };
