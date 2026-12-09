"use client";

import * as React from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const VIEWS = [
  {
    value: "overview",
    label: "Overview",
    summary: "Sales $12,480 this week, 214 orders.",
  },
  { value: "orders", label: "Orders", summary: "38 orders waiting to ship." },
  {
    value: "returns",
    label: "Returns",
    summary: "6 return requests, 2 need a decision.",
  },
  {
    value: "payouts",
    label: "Payouts",
    summary: "Next payout $8,920 on Oct 6.",
  },
  {
    value: "reviews",
    label: "Reviews",
    summary: "11 new reviews, average 4.6.",
  },
];

// One view value, two presentations: below the container's md width the tab list gives
// way to a Select bound to the same value, so resizing never changes the open view.
function ResponsiveTabs() {
  const [view, setView] = React.useState("overview");
  const pickerId = React.useId();

  // display:none keeps the hidden control out of the tab order and the accessibility tree.
  return (
    <Tabs
      value={view}
      onValueChange={(value) => setView(value as string)}
      className="@container w-full"
    >
      <Label htmlFor={pickerId} className="sr-only">
        View
      </Label>
      <Select
        items={VIEWS}
        value={view}
        onValueChange={(value) => value && setView(value)}
      >
        <SelectTrigger id={pickerId} className="w-full @md:hidden">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {VIEWS.map((v) => (
              <SelectItem key={v.value} value={v.value}>
                {v.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <TabsList className="hidden @md:flex">
        {VIEWS.map((v) => (
          <TabsTrigger key={v.value} value={v.value}>
            {v.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {VIEWS.map((v) => (
        <TabsContent key={v.value} value={v.value}>
          <p className="text-sm text-muted-foreground">{v.summary}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export { ResponsiveTabs };
