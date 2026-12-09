import * as React from "react";

import { Label } from "@/components/ui/label";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navMain = [
  {
    title: "Getting Started",
    items: [
      { title: "Installation", url: "#" },
      { title: "Project Structure", url: "#" },
    ],
  },
  {
    title: "Build Your Application",
    items: [
      { title: "Routing", url: "#" },
      { title: "Data Fetching", url: "#", isActive: true },
      { title: "Rendering", url: "#" },
    ],
  },
];

// A search field in the header and the current page marked with isActive; Enter
// sends the query to a results page, as a site search form does.
function SearchSidebar() {
  const id = React.useId();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <form role="search" action="/search">
            <Label htmlFor={`${id}-search`} className="sr-only">
              Search
            </Label>
            <SidebarInput
              id={`${id}-search`}
              type="search"
              name="q"
              placeholder="Search the docs..."
            />
          </form>
        </SidebarHeader>
        <SidebarContent>
          {navMain.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        render={<a href={item.url} />}
                        isActive={item.isActive}
                        aria-current={item.isActive ? "page" : undefined}
                      >
                        {item.title}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { SearchSidebar };
