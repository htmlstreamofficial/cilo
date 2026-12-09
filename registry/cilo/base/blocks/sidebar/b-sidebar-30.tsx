"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  SidebarTrigger,
} from "@/components/ui/sidebar";

// The avatar's letter is written beside the name it stands for.
type Farm = {
  name: string;
  initial: string;
  town: string;
  current?: boolean;
};

const header = { title: "Growers", note: "Replies as of Tue Oct 20, 7:05 AM" };

const groups: { label: string; farms: Farm[] }[] = [
  {
    label: "Yet to answer",
    farms: [
      {
        name: "Vogt Family Farms",
        initial: "V",
        town: "Aberdeen, Idaho",
        current: true,
      },
      { name: "Brenner Ranch", initial: "B", town: "Blackfoot, Idaho" },
      { name: "Castillo Farms", initial: "C", town: "Shelley, Idaho" },
      { name: "Thorne Farms", initial: "T", town: "Arco, Idaho" },
      {
        name: "Wexler Family Farms",
        initial: "W",
        town: "Othello, Washington",
      },
      { name: "Lund Farms", initial: "L", town: "Rhinelander, Wisconsin" },
    ],
  },
  {
    label: "Ordered for 2027",
    farms: [
      { name: "Harlan Farms", initial: "H", town: "Rupert, Idaho" },
      { name: "Ferris Farms", initial: "F", town: "Rexburg, Idaho" },
      { name: "Hollis Potatoes", initial: "H", town: "Ashton, Idaho" },
      {
        name: "Yoder Family Farms",
        initial: "Y",
        town: "Moses Lake, Washington",
      },
      { name: "Gunderson Farms", initial: "G", town: "Antigo, Wisconsin" },
      { name: "Nygaard Ranch", initial: "N", town: "Presque Isle, Maine" },
      {
        name: "Hart Family Farms",
        initial: "H",
        town: "Monte Vista, Colorado",
      },
    ],
  },
  {
    label: "Said no",
    farms: [
      { name: "Kessler Ranch", initial: "K", town: "Burley, Idaho" },
      { name: "Abbott Farms", initial: "A", town: "Warden, Washington" },
      { name: "Olsen Potatoes", initial: "O", town: "Fort Fairfield, Maine" },
    ],
  },
];

const total = groups.reduce((sum, group) => sum + group.farms.length, 0);

function matches(farm: Farm, query: string) {
  return `${farm.name} ${farm.town}`.toLowerCase().includes(query);
}

// Typing narrows the rows where they stand, no results page: each group keeps
// its label with the count of its matches, and an empty group drops out.
function FilterInPlaceSidebar() {
  const id = React.useId();
  const [query, setQuery] = React.useState("");
  const needle = query.trim().toLowerCase();
  const shown = groups
    .map((group) => ({
      ...group,
      farms: group.farms.filter((farm) => matches(farm, needle)),
    }))
    .filter((group) => group.farms.length > 0);
  const found = shown.reduce((sum, group) => sum + group.farms.length, 0);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="px-2 pt-1">
            <h2 className="text-sm font-semibold">{header.title}</h2>
            <p className="text-xs text-muted-foreground">{header.note}</p>
          </div>
          <Label htmlFor={`${id}-filter`} className="sr-only">
            Find a farm
          </Label>
          <SidebarInput
            id={`${id}-filter`}
            type="search"
            placeholder={`Find one of ${total} ${total === 1 ? "farm" : "farms"}`}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <p role="status" className="sr-only">
            {needle
              ? `${found} of ${total} ${total === 1 ? "farm" : "farms"} match`
              : ""}
          </p>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<a href="#" />}>
                  <IconPlaceholder
                    lucide="UsersIcon"
                    hugeicons="UserMultipleIcon"
                    phosphor="UsersIcon"
                    tabler="IconUsers"
                    remixicon="RiGroupLine"
                  />
                  <span>Overview</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
          {shown.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel className="justify-between">
                {group.label}
                <span className="tabular-nums">{group.farms.length}</span>
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.farms.map((farm) => (
                    <SidebarMenuItem key={farm.name}>
                      <SidebarMenuButton
                        size="lg"
                        render={<a href="#" />}
                        isActive={farm.current}
                        aria-current={farm.current ? "page" : undefined}
                      >
                        <Avatar
                          size="sm"
                          aria-hidden="true"
                          className="rounded-lg"
                        >
                          <AvatarFallback className="rounded-lg">
                            {farm.initial}
                          </AvatarFallback>
                        </Avatar>
                        <div className="grid flex-1 text-start text-sm leading-tight">
                          <span className="truncate font-medium">
                            {farm.name}
                          </span>
                          <span className="truncate text-xs text-muted-foreground">
                            {farm.town}
                          </span>
                        </div>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
          {shown.length === 0 && (
            <p className="px-4 py-2 text-sm wrap-break-word text-muted-foreground">
              No farm called “{query.trim()}”.
            </p>
          )}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { FilterInPlaceSidebar };
