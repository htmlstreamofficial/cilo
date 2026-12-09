"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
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
  "Website redesign",
  "Mobile app",
  "Billing migration",
  "Onboarding emails",
  "Help center",
  "Partner portal",
  "Brand refresh",
  "Analytics export",
];
const current = "Brand refresh";
const SHORT = 5;

// The list shows five rows; the toggle is its last row. Shortened, the current
// row stays in the list even when it sits past the cut.
function ShowMoreSidebar() {
  const [expanded, setExpanded] = React.useState(false);
  const listId = React.useId();

  const shown = expanded
    ? projects
    : projects.filter((name, index) => index < SHORT || name === current);
  const hidden = projects.length - shown.length;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu id={listId}>
                {shown.map((name) => (
                  <SidebarMenuItem key={name}>
                    <SidebarMenuButton
                      render={<a href="#" />}
                      isActive={name === current}
                      aria-current={name === current ? "page" : undefined}
                    >
                      <span>{name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
                <SidebarMenuItem key="toggle">
                  <SidebarMenuButton
                    aria-expanded={expanded}
                    aria-controls={listId}
                    onClick={() => setExpanded((value) => !value)}
                  >
                    <IconPlaceholder
                      lucide="ChevronDownIcon"
                      hugeicons="ArrowDown01Icon"
                      phosphor="CaretDownIcon"
                      tabler="IconChevronDown"
                      remixicon="RiArrowDownSLine"
                      className={cn(
                        "transition-transform",
                        expanded && "rotate-180",
                      )}
                    />
                    <span>
                      {expanded ? "Show less" : `Show ${hidden} more`}
                    </span>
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

export { ShowMoreSidebar };
