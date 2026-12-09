"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";

const STAY = [
  {
    label: "Dates",
    value: "Oct 1 to 3",
    icon: (
      <IconPlaceholder
        lucide="CalendarIcon"
        hugeicons="Calendar01Icon"
        phosphor="CalendarIcon"
        tabler="IconCalendar"
        className="size-3"
        remixicon="RiCalendarLine"
      />
    ),
  },
  {
    label: "Room",
    value: "412",
    icon: (
      <IconPlaceholder
        lucide="BedDoubleIcon"
        hugeicons="BedDoubleIcon"
        phosphor="BedIcon"
        tabler="IconBed"
        className="size-3"
        remixicon="RiHotelBedLine"
      />
    ),
  },
  {
    label: "Guests",
    value: "2 guests",
    icon: (
      <IconPlaceholder
        lucide="UsersIcon"
        hugeicons="UserMultipleIcon"
        phosphor="UsersIcon"
        tabler="IconUsers"
        className="size-3"
        remixicon="RiGroupLine"
      />
    ),
  },
  {
    label: "Due",
    value: "2:30 PM",
    warning: true,
    icon: (
      <IconPlaceholder
        lucide="ClockIcon"
        hugeicons="Clock01Icon"
        phosphor="ClockIcon"
        tabler="IconClock"
        className="size-3"
        remixicon="RiTimeLine"
      />
    ),
  },
];

// A detail line of marks and values instead of words: each mark is hidden and
// its word sits beside the value for a screen reader, so the line reads in full.
function ItemWithMetaLine() {
  return (
    <Item variant="outline" className="w-full max-w-md">
      <ItemContent>
        <ItemTitle>Adaeze Okafor</ItemTitle>
        <ItemDescription>
          <span className="flex flex-wrap gap-x-3 gap-y-1">
            {STAY.map((fact) => (
              <span
                key={fact.label}
                className={cn(
                  "inline-flex items-center gap-1 tabular-nums",
                  fact.warning && "text-warning",
                )}
              >
                <span aria-hidden="true" className="contents">
                  {fact.icon}
                </span>
                <span className="sr-only">{fact.label}</span> {fact.value}
              </span>
            ))}
          </span>
        </ItemDescription>
      </ItemContent>
    </Item>
  );
}

export { ItemWithMetaLine };
