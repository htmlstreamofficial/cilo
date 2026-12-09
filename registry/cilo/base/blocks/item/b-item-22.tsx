"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Sort = "recent" | "name";

// minutesAgo is fixed demo data, so server and client sort the same way.
const PROJECTS = [
  { id: "harbor", name: "Harbor tower", edited: "10 min ago", minutesAgo: 10 },
  {
    id: "canal",
    name: "Canal bridge retrofit",
    edited: "2 h ago",
    minutesAgo: 120,
  },
  {
    id: "alder",
    name: "Alder school annex",
    edited: "Yesterday",
    minutesAgo: 1440,
  },
  { id: "birch", name: "Birch lane depot", edited: "Oct 2", minutesAgo: 15000 },
];

type Project = (typeof PROJECTS)[number];

const SORTERS: Record<Sort, (a: Project, b: Project) => number> = {
  recent: (a, b) => a.minutesAgo - b.minutesAgo,
  name: (a, b) => a.name.localeCompare(b.name),
};

// Stars are kept by record id, not by position, so re-sorting moves each star
// with its project; keyed rows keep each star button with its record too.
function StarredRowsThatSurviveSorting() {
  const [sort, setSort] = React.useState<Sort>("recent");
  const [starred, setStarred] = React.useState<Set<string>>(
    new Set(["harbor", "alder"]),
  );
  const sorted = [...PROJECTS].sort(SORTERS[sort]);

  function toggleStar(id: string) {
    setStarred((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);

      return next;
    });
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium">Projects</h3>
        <ToggleGroup
          variant="outline"
          size="sm"
          aria-label="Sort projects"
          value={[sort]}
          onValueChange={(value) => {
            const next = value[0] as Sort | undefined;
            if (next) setSort(next);
          }}
        >
          <ToggleGroupItem value="name">Name</ToggleGroupItem>
          <ToggleGroupItem value="recent">Recent</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <ItemGroup aria-label="Projects">
        {sorted.map((project) => {
          const isStarred = starred.has(project.id);

          return (
            <Item key={project.id} size="sm" role="listitem">
              <ItemContent>
                <ItemTitle>{project.name}</ItemTitle>
                <ItemDescription>Edited {project.edited}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Star ${project.name}`}
                  aria-pressed={isStarred}
                  onClick={() => toggleStar(project.id)}
                >
                  <IconPlaceholder
                    lucide="StarIcon"
                    hugeicons="StarIcon"
                    phosphor="StarIcon"
                    tabler="IconStar"
                    remixicon="RiStarLine"
                    className={cn(isStarred && "fill-current")}
                  />
                </Button>
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
    </div>
  );
}

export { StarredRowsThatSurviveSorting };
