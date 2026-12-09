"use client";

import * as React from "react";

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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const tree = [
  {
    title: "Guides",
    pages: ["Installation", "Theming"],
    sections: [],
  },
  {
    title: "Components",
    pages: [],
    sections: [
      { title: "Forms", pages: ["Input", "Select", "Checkbox"] },
      { title: "Overlays", pages: ["Dialog", "Popover", "Tooltip"] },
    ],
  },
];
const current = "Popover";

type Group = (typeof tree)[number];
type Section = Group["sections"][number];

function contains(pages: string[]) {
  return pages.includes(current);
}

function holdsCurrent(group: Group) {
  return (
    contains(group.pages) ||
    group.sections.some((section) => contains(section.pages))
  );
}

// Folded, a fold that holds the current page shows a dot and says so in its
// name; it is not itself the current page, so no isActive or aria-current.
function HoldsCurrent() {
  return (
    <>
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-sidebar-primary"
      />
      <span className="sr-only"> (contains current page)</span>
    </>
  );
}

function TreeSection({ section }: { section: Section }) {
  const holds = contains(section.pages);
  const [open, setOpen] = React.useState(holds);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="group/tree-section"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger render={<SidebarMenuButton />}>
          <IconPlaceholder
            lucide="FolderIcon"
            hugeicons="FolderIcon"
            phosphor="FolderIcon"
            tabler="IconFolder"
            remixicon="RiFolderLine"
          />
          <span>{section.title}</span>
          {holds && !open && <HoldsCurrent />}
          <IconPlaceholder
            lucide="ChevronRightIcon"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            tabler="IconChevronRight"
            remixicon="RiArrowRightSLine"
            className="ml-auto transition-transform group-data-open/tree-section:rotate-90"
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {section.pages.map((page) => (
              <SidebarMenuSubItem key={page}>
                <SidebarMenuSubButton
                  href="#"
                  isActive={page === current}
                  aria-current={page === current ? "page" : undefined}
                >
                  <span>{page}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

function TreeGroup({ group }: { group: Group }) {
  const holds = holdsCurrent(group);
  const [open, setOpen] = React.useState(holds);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="group/tree-group"
    >
      <SidebarGroup>
        <SidebarGroupLabel render={<CollapsibleTrigger />}>
          {group.title}
          {holds && !open && <HoldsCurrent />}
          <IconPlaceholder
            lucide="ChevronDownIcon"
            hugeicons="ArrowDown01Icon"
            phosphor="CaretDownIcon"
            tabler="IconChevronDown"
            remixicon="RiArrowDownSLine"
            className="ml-auto transition-transform group-data-open/tree-group:rotate-180"
          />
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu>
              {group.pages.map((page) => (
                <SidebarMenuItem key={page}>
                  <SidebarMenuButton
                    render={<a href="#" />}
                    isActive={page === current}
                    aria-current={page === current ? "page" : undefined}
                  >
                    <span>{page}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {group.sections.map((section) => (
                <TreeSection key={section.title} section={section} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}

// Groups fold, and so do the sections inside them; whatever leads to the
// current page starts open, the rest starts folded.
function DocsTreeSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          {tree.map((group) => (
            <TreeGroup key={group.title} group={group} />
          ))}
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { DocsTreeSidebar };
