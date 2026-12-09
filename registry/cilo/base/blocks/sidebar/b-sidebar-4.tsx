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

function GroupSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Help</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <IconPlaceholder
                      lucide="LifeBuoyIcon"
                      hugeicons="ChartRingIcon"
                      phosphor="LifebuoyIcon"
                      tabler="IconLifebuoy"
                      remixicon="RiLifebuoyLine"
                    />
                    Support
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <IconPlaceholder
                      lucide="SendIcon"
                      hugeicons="SentIcon"
                      phosphor="PaperPlaneTiltIcon"
                      tabler="IconSend"
                      remixicon="RiSendPlaneLine"
                    />
                    Feedback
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

export { GroupSidebar };
