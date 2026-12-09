"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

const GROUPS = [
  {
    label: "Pests, reared here",
    insects: [
      {
        name: "Caterpillar",
        count: "2,400",
        note: "Generation 61, on cabbage seedlings",
      },
      {
        name: "Psyllid",
        count: "1,500",
        note: "Generation 33, on orange jasmine, screened room",
      },
      { name: "Lygus", count: "820", note: "Generation 24, on green beans" },
    ],
  },
  {
    label: "Insects the sprays must spare",
    insects: [
      {
        name: "Moth's wasp",
        count: "410",
        note: "Generation 18, on caterpillars and honey water",
      },
      {
        name: "Psyllid's wasp",
        count: "300",
        note: "Generation 12, on psyllid nymphs",
      },
      {
        name: "Honeybee",
        count: "38,000",
        note: "Tilth's hives, two hives on the roof",
      },
      {
        name: "Bumblebee",
        count: "180",
        note: "From a breeder, one colony in a box",
      },
      {
        name: "Ladybug",
        count: "600",
        note: "From a breeder, on aphids, in by post each month",
      },
      {
        name: "Lacewing",
        count: "900",
        note: "From a breeder, larvae from eggs by post",
      },
      {
        name: "Hoverfly",
        count: "220",
        note: "Generation 7, on aphids and pollen",
      },
      {
        name: "Pirate bug",
        count: "500",
        note: "From a breeder, on moth eggs, by post",
      },
    ],
  },
];

function InsectGroup({ group }: { group: (typeof GROUPS)[number] }) {
  const labelId = React.useId();

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-2">
      <h3 id={labelId} className="text-xs text-muted-foreground">
        {group.label}
      </h3>
      <ItemGroup className="grid grid-cols-2 items-start gap-4 @2xl:grid-cols-4">
        {group.insects.map((insect) => (
          <Item key={insect.name} size="xs" role="listitem" className="p-0">
            <ItemMedia variant="icon" aria-hidden="true">
              <IconPlaceholder
                lucide="BugIcon"
                hugeicons="Bug01Icon"
                phosphor="BugIcon"
                tabler="IconBug"
                remixicon="RiBugLine"
              />
            </ItemMedia>
            <ItemContent className="min-w-0">
              <ItemTitle>{insect.name}</ItemTitle>
              <span className="text-sm tabular-nums">{insect.count}</span>
              <ItemDescription>{insect.note}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}

// Items laid out as a grid instead of a column: four tiles to a row on a wide card,
// two on a narrow one, each note clamped to two lines so the rows stay even.
function GroupedTileGrid() {
  return (
    <Card className="@container w-full max-w-4xl">
      <CardHeader>
        <CardTitle>The insectary</CardTitle>
        <CardDescription>What the lab keeps alive to test on</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          {GROUPS.map((group) => (
            <InsectGroup key={group.label} group={group} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export { GroupedTileGrid };
