"use client";

import * as React from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const TOPICS = [
  {
    value: "deliveries",
    name: "Deliveries",
    description: "Today's drops and late vans",
  },
  { value: "returns", name: "Returns", description: "Items on the way back" },
  {
    value: "stock",
    name: "Stock alerts",
    description: "Lines below reorder level",
  },
  {
    value: "reviews",
    name: "Reviews",
    description: "New ratings under 3 stars",
  },
];

// Tiles wrap onto rows yet stay one arrow-key sequence in reading order;
// each is named by its title, the description is linked as a description.
function ToggleGroupDescriptiveTiles() {
  const id = React.useId();
  const labelId = `${id}-label`;

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <span id={labelId} className="text-sm font-medium">
        Show on the dashboard
      </span>
      <ToggleGroup
        variant="outline"
        multiple
        defaultValue={["deliveries", "stock"]}
        aria-labelledby={labelId}
        className="w-full flex-wrap"
      >
        {TOPICS.map((topic) => (
          <ToggleGroupItem
            key={topic.value}
            value={topic.value}
            aria-labelledby={`${id}-${topic.value}-name`}
            aria-describedby={`${id}-${topic.value}-description`}
            className="h-auto w-40 flex-col items-start justify-start self-stretch text-start whitespace-normal"
          >
            <span className="flex flex-col gap-0.5 py-2">
              <span id={`${id}-${topic.value}-name`}>{topic.name}</span>
              <span
                id={`${id}-${topic.value}-description`}
                className="text-xs font-normal text-muted-foreground"
              >
                {topic.description}
              </span>
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

export { ToggleGroupDescriptiveTiles };
