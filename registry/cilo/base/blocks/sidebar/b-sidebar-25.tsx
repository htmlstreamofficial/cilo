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
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const CURRENT = "Billing";

const sections = [
  {
    title: "General",
    pages: [],
    icon: (
      <IconPlaceholder
        lucide="SettingsIcon"
        hugeicons="SettingsIcon"
        phosphor="GearIcon"
        tabler="IconSettings"
        remixicon="RiSettingsLine"
      />
    ),
  },
  {
    title: "Billing",
    pages: ["Invoices", "Payment methods"],
    icon: (
      <IconPlaceholder
        lucide="CreditCardIcon"
        hugeicons="CreditCardIcon"
        phosphor="CreditCardIcon"
        tabler="IconCreditCard"
        remixicon="RiBankCardLine"
      />
    ),
  },
  {
    title: "Members",
    pages: ["Roles", "Invitations"],
    icon: (
      <IconPlaceholder
        lucide="UsersIcon"
        hugeicons="UserMultipleIcon"
        phosphor="UsersIcon"
        tabler="IconUsers"
        remixicon="RiGroupLine"
      />
    ),
  },
];

// The name is a link to the section's own overview and the chevron beside it is a
// separate disclosure, so no single target both navigates and expands.
function SectionLinkSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Settings</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sections.map((section) => {
                  const current = section.title === CURRENT;
                  const link = (
                    <SidebarMenuButton
                      render={
                        <a
                          href="#"
                          aria-current={current ? "page" : undefined}
                        />
                      }
                      isActive={current}
                    >
                      {section.icon}
                      <span>{section.title}</span>
                    </SidebarMenuButton>
                  );

                  if (section.pages.length === 0) {
                    return (
                      <SidebarMenuItem key={section.title}>
                        {link}
                      </SidebarMenuItem>
                    );
                  }

                  return (
                    <Collapsible
                      key={section.title}
                      defaultOpen={current}
                      className="group/collapsible"
                    >
                      <SidebarMenuItem>
                        {link}
                        <CollapsibleTrigger render={<SidebarMenuAction />}>
                          <IconPlaceholder
                            lucide="ChevronRightIcon"
                            hugeicons="ArrowRight01Icon"
                            phosphor="CaretRightIcon"
                            tabler="IconChevronRight"
                            remixicon="RiArrowRightSLine"
                            className="transition-transform group-data-open/collapsible:rotate-90"
                          />
                          <span className="sr-only">{section.title} pages</span>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {section.pages.map((page) => (
                              <SidebarMenuSubItem key={page}>
                                <SidebarMenuSubButton href="#">
                                  <span>{page}</span>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { SectionLinkSidebar };
