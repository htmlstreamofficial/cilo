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
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";

const FARMS = [
  {
    name: "Gila Fresh Farms",
    href: "#",
    town: "Yuma",
    acres: 160,
    host: "Marco Valdez",
    next: "First spray Thursday, v1",
    thisWeek: true,
  },
  {
    name: "Somerton Greens",
    href: "#",
    town: "Somerton",
    acres: 95,
    host: "Lupe Ortiz",
    next: "First spray Thursday, v1",
    thisWeek: true,
  },
  {
    name: "Roll Valley Produce",
    href: "#",
    town: "Roll",
    acres: 210,
    host: "Dale Whitcomb",
    next: "First spray Thursday, v1",
    thisWeek: true,
  },
  {
    name: "Desert Row Farms",
    href: "#",
    town: "Holtville",
    acres: 120,
    next: "Next count Monday",
  },
  {
    name: "Tilth field station",
    href: "#",
    town: "Salinas",
    acres: 12,
    next: "First spray Mon Nov 2",
  },
];

// Each row is one link: its next step trails the facts and takes the warning tone
// when it falls this week, which a screen reader hears as words before the step.
function RowsWithANextStep() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>The trial farms</CardTitle>
        <CardDescription>5 blocks of 16 plots</CardDescription>
      </CardHeader>
      <CardContent>
        <ItemGroup aria-label="Trial farms">
          {FARMS.map((farm, index) => (
            <React.Fragment key={farm.name}>
              {index > 0 && <ItemSeparator />}
              <Item size="sm" role="listitem" render={<a href={farm.href} />}>
                <ItemMedia aria-hidden="true">
                  <Avatar className="rounded-lg">
                    <AvatarFallback className="rounded-lg">
                      {farm.name[0]}
                    </AvatarFallback>
                  </Avatar>
                </ItemMedia>
                <ItemContent className="min-w-0">
                  <ItemTitle>{farm.name}</ItemTitle>
                  <ItemDescription>
                    {[farm.town, `${farm.acres} acres`, farm.host]
                      .filter(Boolean)
                      .join(" · ")}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <span
                    className={cn(
                      "text-end text-xs",
                      farm.thisWeek ? "text-warning" : "text-muted-foreground",
                    )}
                  >
                    {farm.thisWeek && (
                      <span className="sr-only">This week: </span>
                    )}
                    {farm.next}
                  </span>
                </ItemActions>
              </Item>
            </React.Fragment>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}

export { RowsWithANextStep };
