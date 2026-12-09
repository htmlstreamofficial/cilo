"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

type Person = { id: string; name: string; team: string };

const PEOPLE: Person[] = [
  { id: "maya", name: "Maya Chen", team: "Design" },
  { id: "marco", name: "Marco Silva", team: "Platform" },
  { id: "omar", name: "Omar Haddad", team: "Billing" },
  { id: "lena", name: "Lena Fischer", team: "Design" },
  { id: "jonas", name: "Jonas Berg", team: "Platform" },
  { id: "aiko", name: "Aiko Tanaka", team: "Support" },
  { id: "ruth", name: "Ruth Adeyemi", team: "Billing" },
];

type Search =
  | { state: "idle" }
  | { state: "loading"; query: string }
  | { state: "failed"; query: string }
  | { state: "done"; query: string; results: Person[] };

// A stand-in for a people API. It fails the first request for a query starting
// with "m", so Retry can be tried.
function searchPeople(query: string, attempt: number) {
  return new Promise<Person[]>((resolve, reject) => {
    setTimeout(() => {
      if (attempt === 0 && query.toLowerCase().startsWith("m")) {
        reject(new Error("Network error"));
        return;
      }
      const q = query.toLowerCase();
      resolve(PEOPLE.filter((p) => p.name.toLowerCase().includes(q)));
    }, 400);
  });
}

// Each request carries its number: a response for an older query is dropped,
// so stale results never show or get picked. The chosen reviewer survives all of it.
function AsyncSearchCombobox() {
  const id = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const latest = React.useRef(0);
  const [value, setValue] = React.useState<Person | null>(PEOPLE[0]!);
  const [search, setSearch] = React.useState<Search>({ state: "idle" });

  function run(query: string, attempt: number) {
    const request = ++latest.current;
    if (query.trim() === "") {
      setSearch({ state: "idle" });
      return;
    }
    setSearch({ state: "loading", query });
    searchPeople(query, attempt).then(
      (results) => {
        if (request === latest.current)
          setSearch({ state: "done", query, results });
      },
      () => {
        if (request === latest.current) setSearch({ state: "failed", query });
      },
    );
  }

  function retry(query: string) {
    run(query, 1);
    inputRef.current?.focus();
  }

  const items = search.state === "done" ? search.results : [];

  return (
    <Field className="w-72">
      <FieldLabel htmlFor={id}>Reviewer</FieldLabel>
      <Combobox<Person>
        items={items}
        filter={null}
        value={value}
        onValueChange={setValue}
        itemToStringLabel={(person) => person.name}
        isItemEqualToValue={(a, b) => a.id === b.id}
        onInputValueChange={(query, details) => {
          if (details.reason === "input-change") run(query, 0);
        }}
        onOpenChange={(open) => {
          if (open) return;
          latest.current++;
          setSearch({ state: "idle" });
        }}
      >
        <ComboboxInput id={id} ref={inputRef} placeholder="Search people" />
        <ComboboxContent>
          <div
            role="status"
            className="px-2 py-1.5 text-sm wrap-break-word text-muted-foreground"
          >
            {search.state === "idle" && "Type a name to search people."}
            {search.state === "loading" &&
              `Searching people for “${search.query}”…`}
            {search.state === "failed" &&
              `Couldn't load people for “${search.query}”.`}
            {search.state === "done" &&
              (search.results.length === 0
                ? `No people match “${search.query}”.`
                : `${search.results.length} found for “${search.query}”.`)}
          </div>
          {search.state === "failed" && (
            <div className="px-2 pb-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => retry(search.query)}
              >
                Retry
              </Button>
            </div>
          )}
          <ComboboxList>
            {(person: Person) => (
              <ComboboxItem key={person.id} value={person}>
                <span className="flex-1">{person.name}</span>
                <span className="text-xs text-muted-foreground">
                  {person.team}
                </span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <FieldDescription>
        Current reviewer: {value?.name ?? "None"}
      </FieldDescription>
    </Field>
  );
}

export { AsyncSearchCombobox };
