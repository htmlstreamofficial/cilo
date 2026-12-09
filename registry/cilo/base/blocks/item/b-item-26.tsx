import * as React from "react";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { ScrollArea } from "@/components/ui/scroll-area";

type Answer = "open" | "reordered";

type Farm = {
  name: string;
  grower: string;
  place: string;
  answer: Answer;
  acres?: string;
  lastYear: string;
};

const GROUPS: { answer: Answer; label: string }[] = [
  { answer: "open", label: "Not yet answered" },
  { answer: "reordered", label: "Reordered" },
];

const FOLLOW_UP = "Theo calls this week";

const FARMS: Farm[] = [
  {
    name: "Vogt Family Farms",
    grower: "Ned Vogt",
    place: "Aberdeen, ID",
    answer: "open",
    lastYear: "670 in 2026",
  },
  {
    name: "Brenner Ranch",
    grower: "Frank Brenner",
    place: "Blackfoot, ID",
    answer: "open",
    lastYear: "800 in 2026",
  },
  {
    name: "Castillo Farms",
    grower: "Pete Castillo",
    place: "Shelley, ID",
    answer: "open",
    lastYear: "800 in 2026",
  },
  {
    name: "Thorne Farms",
    grower: "Pete Thorne",
    place: "Arco, ID",
    answer: "open",
    lastYear: "520 in 2026",
  },
  {
    name: "Wexler Family Farms",
    grower: "Ivy Wexler",
    place: "Othello, WA",
    answer: "open",
    lastYear: "800 in 2026",
  },
  {
    name: "Lund Farms",
    grower: "Hank Lund",
    place: "Rhinelander, WI",
    answer: "open",
    lastYear: "330 in 2026",
  },
  {
    name: "Ruud Acres",
    grower: "Bill Ruud",
    place: "Houlton, ME",
    answer: "open",
    lastYear: "520 in 2026",
  },
  {
    name: "Harlan Farms",
    grower: "Carla Harlan",
    place: "Rupert, ID",
    answer: "reordered",
    acres: "580 acres",
    lastYear: "630 in 2026",
  },
  {
    name: "Ferris Farms",
    grower: "Gwen Ferris",
    place: "Rexburg, ID",
    answer: "reordered",
    acres: "490 acres",
    lastYear: "390 in 2026",
  },
  {
    name: "Hollis Potatoes",
    grower: "Ann Hollis",
    place: "Ashton, ID",
    answer: "reordered",
    acres: "290 acres",
    lastYear: "310 in 2026",
  },
  {
    name: "Jensen Potatoes",
    grower: "Mona Jensen",
    place: "Twin Falls, ID",
    answer: "reordered",
    acres: "1,100 acres",
    lastYear: "890 in 2026",
  },
  {
    name: "Kowal Family Farms",
    grower: "Gwen Kowal",
    place: "Paul, ID",
    answer: "reordered",
    acres: "500 acres",
    lastYear: "410 in 2026",
  },
  {
    name: "Mattson Family Farms",
    grower: "Ned Mattson",
    place: "Hamer, ID",
    answer: "reordered",
    acres: "390 acres",
    lastYear: "320 in 2026",
  },
  {
    name: "Nordby Potatoes",
    grower: "Elena Nordby",
    place: "Rigby, ID",
    answer: "reordered",
    acres: "270 acres",
    lastYear: "310 in 2026",
  },
];

function FarmRow({ farm }: { farm: Farm }) {
  return (
    <Item size="sm" role="listitem">
      <ItemMedia aria-hidden="true">
        <Avatar className="rounded-lg">
          <AvatarFallback className="rounded-lg">{farm.name[0]}</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent className="min-w-0">
        <ItemTitle>{farm.name}</ItemTitle>
        <ItemDescription>
          <span className="inline-flex items-center gap-1.5">
            <Avatar size="sm" aria-hidden="true">
              <AvatarFallback>{farm.grower[0]}</AvatarFallback>
            </Avatar>
            {farm.grower} · {farm.place}
          </span>
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <div className="flex flex-col items-end gap-0.5 text-xs">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                farm.answer === "open" && "bg-warning",
                farm.answer === "reordered" && "bg-info",
              )}
            />
            {farm.answer === "open" ? FOLLOW_UP : farm.acres}
          </span>
          <span className="text-muted-foreground tabular-nums">
            {farm.lastYear}
          </span>
        </div>
      </ItemActions>
    </Item>
  );
}

function AnswerGroup({ label, farms }: { label: string; farms: Farm[] }) {
  const labelId = React.useId();

  return (
    <div role="group" aria-labelledby={labelId}>
      <div className="sticky top-0 z-10 flex justify-between border-y bg-muted px-4 py-2 text-xs text-muted-foreground">
        <h3 id={labelId}>{label}</h3>
        <span>{farms.length}</span>
      </div>
      <div className="p-1">
        <ItemGroup>
          {farms.map((farm) => (
            <FarmRow key={farm.name} farm={farm} />
          ))}
        </ItemGroup>
      </div>
    </div>
  );
}

// Each group's head sticks to the top of the scroll area while its rows pass under
// it, then the next group's head pushes it out; every count derives from the rows.
function StickyGroupHeaders() {
  const reordered = FARMS.filter((farm) => farm.answer === "reordered").length;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Orders for 2027</CardTitle>
        <CardDescription>
          {reordered} of {FARMS.length} reordered
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-96">
          {GROUPS.map((group) => (
            <AnswerGroup
              key={group.answer}
              label={group.label}
              farms={FARMS.filter((farm) => farm.answer === group.answer)}
            />
          ))}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

export { StickyGroupHeaders };
