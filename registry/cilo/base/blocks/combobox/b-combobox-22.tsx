"use client";

import * as React from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";

type Person = { value: string; label: string; initials: string; src?: string };

const NONE: Person = { value: "none", label: "No assignee", initials: "" };

const PEOPLE: Person[] = [
  {
    value: "mia",
    label: "Mia Chen",
    initials: "MC",
    src: "https://github.com/shadcn.png",
  },
  {
    value: "leo",
    label: "Leo Park",
    initials: "LP",
    src: "https://github.com/maxleiter.png",
  },
  {
    value: "ana",
    label: "Ana Ruiz",
    initials: "AR",
    src: "https://github.com/evilrabbit.png",
  },
  { value: "sam", label: "Sam Okafor", initials: "SO" },
  { value: "priya", label: "Priya Nair", initials: "PN" },
  { value: "tom", label: "Tom Lowry", initials: "TL" },
];

const ITEMS = [NONE, ...PEOPLE];

function isNone(person: Person | undefined) {
  return person?.value === NONE.value;
}

// No assignee is exclusive and never empty: picking it clears the people, picking
// a person clears it, and removing the last person brings it back.
function nextAssignees(prev: Person[], next: Person[]) {
  const added = next.find((p) => !prev.some((q) => q.value === p.value));
  if (isNone(added) || next.length === 0) return [NONE];

  return next.filter((p) => !isNone(p));
}

function Face({ person }: { person: Person }) {
  return (
    <Avatar size="sm" aria-hidden="true">
      {person.src && <AvatarImage src={person.src} alt="" />}
      <AvatarFallback>{person.initials}</AvatarFallback>
    </Avatar>
  );
}

// The label names the trigger and outranks its contents, so the trigger is
// described by the value text to read out who is assigned.
function AssigneeCombobox() {
  const [assignees, setAssignees] = React.useState<Person[]>(
    PEOPLE.slice(0, 2),
  );
  const id = React.useId();
  const valueId = React.useId();

  return (
    <Field className="w-fit">
      <FieldLabel htmlFor={id}>Assignees</FieldLabel>
      <Combobox
        multiple
        items={ITEMS}
        value={assignees}
        onValueChange={(next: Person[]) =>
          setAssignees((prev) => nextAssignees(prev, next))
        }
        isItemEqualToValue={(a, b) => a.value === b.value}
      >
        <ComboboxTrigger
          id={id}
          aria-describedby={valueId}
          render={
            <Button variant="outline" className="justify-start font-normal" />
          }
        >
          <ComboboxValue>
            {(value: Person[]) =>
              isNone(value[0]) ? (
                <span id={valueId}>{NONE.label}</span>
              ) : (
                <>
                  <AvatarGroup>
                    {value.map((person) => (
                      <Face key={person.value} person={person} />
                    ))}
                  </AvatarGroup>
                  <span id={valueId} className="sr-only">
                    {value.map((person) => person.label).join(", ")}
                  </span>
                </>
              )
            }
          </ComboboxValue>
        </ComboboxTrigger>
        <ComboboxContent className="w-64">
          <ComboboxInput
            showTrigger={false}
            placeholder="Search people"
            aria-label="Search people"
          />
          <ComboboxEmpty>No people found.</ComboboxEmpty>
          <ComboboxList>
            {(person: Person) => (
              <ComboboxItem key={person.value} value={person}>
                {!isNone(person) && <Face person={person} />}
                {person.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}

export { AssigneeCombobox };
