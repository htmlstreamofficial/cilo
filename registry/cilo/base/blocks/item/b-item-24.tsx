import * as React from "react";

import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

type StudyState = "done" | "booked" | "again";

const STATES: Record<StudyState, { word: string }> = {
  done: { word: "Done" },
  booked: { word: "To come" },
  again: { word: "Again, on v2" },
};

const FILE = {
  title: "The file for the EPA",
  due: "Goes in Mon Feb 1, in 104 days",
  keeper: "Hannah Price",
};

const GROUPS: {
  label: string;
  studies: { name: string; state: StudyState; note?: string }[];
}[] = [
  {
    label: "What it is",
    studies: [
      { name: "What it is, and how pure", state: "done" },
      { name: "How it is made", state: "done" },
    ],
  },
  {
    label: "People",
    studies: [
      { name: "Swallowed, in rats", state: "done" },
      { name: "Breathed in, in rats", state: "done" },
      { name: "On skin and in eyes", state: "done" },
    ],
  },
  {
    label: "Insects that must live",
    studies: [
      { name: "Honeybee adults", state: "done" },
      { name: "Honeybee larvae", state: "booked", note: "Booked for v2" },
      { name: "Bumblebee", state: "done" },
      { name: "Ladybug", state: "done" },
      { name: "Green lacewing", state: "done" },
      { name: "Hoverfly", state: "done" },
      {
        name: "The moth's wasp",
        state: "again",
        note: "Failed on v1; running on v2",
      },
    ],
  },
  {
    label: "Water and soil",
    studies: [
      { name: "Water fleas", state: "done" },
      { name: "Earthworms", state: "done" },
      {
        name: "How fast it breaks down in soil",
        state: "done",
        note: "Half gone in a day and a half",
      },
    ],
  },
  {
    label: "In the field",
    studies: [
      {
        name: "Holtville trial",
        state: "done",
        note: "Three sprays, four weeks of counts",
      },
      {
        name: "Yuma trials, three farms",
        state: "booked",
        note: "First spray Thursday, booked with v1",
      },
      { name: "Salinas trial", state: "booked", note: "Mon Nov 2" },
    ],
  },
];

function StudyGroup({ group }: { group: (typeof GROUPS)[number] }) {
  const labelId = React.useId();

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-2">
      <h3 id={labelId} className="text-xs text-muted-foreground">
        {group.label}
      </h3>
      <ItemGroup>
        {group.studies.map((study) => {
          const state = STATES[study.state];

          return (
            <Item key={study.name} size="xs" role="listitem" className="p-0">
              <ItemMedia aria-hidden="true">
                <span className="flex h-4 items-center">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      study.state === "done" && "bg-muted-foreground",
                      study.state === "booked" && "bg-border",
                      study.state === "again" && "bg-destructive",
                    )}
                  />
                </span>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{study.name}</ItemTitle>
                {study.note && <ItemDescription>{study.note}</ItemDescription>}
              </ItemContent>
              <ItemActions>
                <span
                  className={cn(
                    "text-xs whitespace-nowrap",
                    study.state === "again"
                      ? "text-destructive"
                      : "text-muted-foreground",
                  )}
                >
                  {state.word}
                </span>
              </ItemActions>
            </Item>
          );
        })}
      </ItemGroup>
    </div>
  );
}

// Each study's state is a dot beside a word, so the colour never carries it alone;
// the footer counts the done rows instead of stating a number of its own.
function GroupedStatusChecklist() {
  const studies = GROUPS.flatMap((group) => group.studies);
  const done = studies.filter((study) => study.state === "done").length;

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{FILE.title}</CardTitle>
        <CardDescription>{FILE.due}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {GROUPS.map((group) => (
            <StudyGroup key={group.label} group={group} />
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <p className="flex w-full justify-between gap-2 text-xs text-muted-foreground">
          <span>
            {done} of {studies.length}{" "}
            {studies.length === 1 ? "study" : "studies"} done
          </span>
          <span>Kept by {FILE.keeper}</span>
        </p>
      </CardFooter>
    </Card>
  );
}

export { GroupedStatusChecklist };
