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
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

type Row = {
  title: string;
  figure: string;
  icon: React.ReactNode;
  needsLook?: boolean;
  current?: boolean;
};

// Each page's live figure, and whether something there waits on the dispatcher.
const groups: { label?: string; rows: Row[] }[] = [
  {
    rows: [
      {
        title: "Floor",
        figure: "16 trucks",
        icon: (
          <IconPlaceholder
            lucide="LayoutGridIcon"
            hugeicons="GridViewIcon"
            phosphor="SquaresFourIcon"
            tabler="IconLayoutGrid"
            remixicon="RiLayoutGridLine"
          />
        ),
      },
    ],
  },
  {
    label: "Drivers",
    rows: [
      {
        title: "Relay",
        figure: "38 mi",
        needsLook: true,
        current: true,
        icon: (
          <IconPlaceholder
            lucide="RouteIcon"
            hugeicons="Route01Icon"
            phosphor="PathIcon"
            tabler="IconRoute"
            remixicon="RiRouteLine"
          />
        ),
      },
      {
        title: "Home",
        figure: "5 of 6",
        icon: (
          <IconPlaceholder
            lucide="HouseIcon"
            hugeicons="Home01Icon"
            phosphor="HouseIcon"
            tabler="IconHome"
            remixicon="RiHomeLine"
          />
        ),
      },
    ],
  },
  {
    label: "Loads",
    rows: [
      {
        title: "Friday",
        figure: "4 loads",
        icon: (
          <IconPlaceholder
            lucide="CalendarIcon"
            hugeicons="Calendar01Icon"
            phosphor="CalendarIcon"
            tabler="IconCalendar"
            remixicon="RiCalendarLine"
          />
        ),
      },
      {
        title: "Empty miles",
        figure: "1,875",
        needsLook: true,
        icon: (
          <IconPlaceholder
            lucide="TruckIcon"
            hugeicons="DeliveryTruck01Icon"
            phosphor="TruckIcon"
            tabler="IconTruck"
            remixicon="RiTruckLine"
          />
        ),
      },
      {
        title: "Reefers",
        figure: "1 reefer",
        needsLook: true,
        icon: (
          <IconPlaceholder
            lucide="ThermometerIcon"
            hugeicons="ThermometerIcon"
            phosphor="ThermometerIcon"
            tabler="IconThermometer"
            remixicon="RiTempHotLine"
          />
        ),
      },
      {
        title: "Docks",
        figure: "3 h 40",
        needsLook: true,
        icon: (
          <IconPlaceholder
            lucide="ClockIcon"
            hugeicons="Clock01Icon"
            phosphor="ClockIcon"
            tabler="IconClock"
            remixicon="RiTimeLine"
          />
        ),
      },
    ],
  },
  {
    label: "Money",
    rows: [
      {
        title: "Fuel",
        figure: "$140",
        needsLook: true,
        icon: (
          <IconPlaceholder
            lucide="GaugeIcon"
            hugeicons="DashboardSpeed01Icon"
            phosphor="GaugeIcon"
            tabler="IconGauge"
            remixicon="RiDashboard3Line"
          />
        ),
      },
      {
        title: "Paper",
        figure: "7 loads",
        needsLook: true,
        icon: (
          <IconPlaceholder
            lucide="FileTextIcon"
            hugeicons="File01Icon"
            phosphor="FileTextIcon"
            tabler="IconFileText"
            remixicon="RiFileTextLine"
          />
        ),
      },
    ],
  },
  {
    rows: [
      {
        title: "Ahead",
        figure: "179 days",
        icon: (
          <IconPlaceholder
            lucide="CalendarRangeIcon"
            hugeicons="Calendar04Icon"
            phosphor="CalendarDotsIcon"
            tabler="IconCalendarWeek"
            remixicon="RiCalendarScheduleLine"
          />
        ),
      },
    ],
  },
];

// The row's name carries what the eye reads off the badge: "Fuel, $140, needs a look".
function rowName(row: Row) {
  return [row.title, row.figure, row.needsLook && "needs a look"]
    .filter(Boolean)
    .join(", ");
}

// The figure and the dot are drawn beside the link, so they stay hidden from
// assistive tech and the link's own name says them instead.
function FiguresSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          {groups.map((group, index) => (
            <SidebarGroup key={group.label ?? index}>
              {group.label && (
                <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              )}
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.rows.map((row) => (
                    <SidebarMenuItem key={row.title}>
                      {row.current && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-2 -start-2 w-0.5 rounded-full bg-sidebar-primary"
                        />
                      )}
                      <SidebarMenuButton
                        render={<a href="#" />}
                        isActive={row.current}
                        aria-current={row.current ? "page" : undefined}
                        aria-label={rowName(row)}
                      >
                        {row.icon}
                        <span>{row.title}</span>
                      </SidebarMenuButton>
                      <SidebarMenuBadge aria-hidden="true">
                        <span className="flex items-center gap-1.5">
                          {row.figure}
                          <span
                            className={cn(
                              "size-1.5",
                              row.needsLook && "rounded-full bg-warning",
                            )}
                          />
                        </span>
                      </SidebarMenuBadge>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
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

export { FiguresSidebar };
