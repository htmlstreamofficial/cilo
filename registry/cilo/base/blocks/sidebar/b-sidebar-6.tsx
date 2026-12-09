"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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

// The group label renders as the CollapsibleTrigger; its chevron turns on the
// data-open attribute Base UI stamps on the Collapsible root.
function CollapsibleGroupSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <Collapsible defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel render={<CollapsibleTrigger />}>
                Help
                <IconPlaceholder
                  lucide="ChevronDownIcon"
                  hugeicons="ArrowDown01Icon"
                  phosphor="CaretDownIcon"
                  tabler="IconChevronDown"
                  remixicon="RiArrowDownSLine"
                  className="ml-auto transition-transform group-data-open/collapsible:rotate-180"
                />
              </SidebarGroupLabel>
              <CollapsibleContent>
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
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { CollapsibleGroupSidebar };
