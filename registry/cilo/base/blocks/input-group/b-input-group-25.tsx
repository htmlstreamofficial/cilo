"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

const ORDERS = [
  "Blue mug",
  "Blue bowl",
  "Blue vase",
  "Green mug",
  "Ramen bowl",
  "Dinner plate",
];

// Search runs on submit only. Clear empties the draft and keeps focus in the
// field; the results stay tied to the query that was submitted.
function SearchWithClearInputGroup() {
  const [draft, setDraft] = React.useState("");
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const id = React.useId();
  const results = query
    ? ORDERS.filter((order) =>
        order.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  return (
    <form
      role="search"
      aria-label="Orders"
      className="flex w-full max-w-sm flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setQuery(draft.trim());
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>Search orders</FieldLabel>
        <InputGroup>
          <InputGroupInput
            ref={inputRef}
            id={id}
            enterKeyHint="search"
            autoComplete="off"
            placeholder="e.g. blue"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <InputGroupAddon>
            <IconPlaceholder
              lucide="SearchIcon"
              hugeicons="SearchIcon"
              phosphor="MagnifyingGlassIcon"
              tabler="IconSearch"
              remixicon="RiSearchLine"
            />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            {draft && (
              <InputGroupButton
                size="icon-xs"
                aria-label="Clear search"
                onClick={() => {
                  setDraft("");
                  inputRef.current?.focus();
                }}
              >
                <IconPlaceholder
                  lucide="XIcon"
                  hugeicons="Cancel01Icon"
                  phosphor="XIcon"
                  tabler="IconX"
                  remixicon="RiCloseLine"
                />
              </InputGroupButton>
            )}
            <InputGroupButton type="submit" variant="secondary">
              Search
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <p role="status" className="text-sm text-muted-foreground">
        {query
          ? `${results.length} ${results.length === 1 ? "order" : "orders"} for “${query}”`
          : "Type a word and press Search."}
      </p>
      {results.length > 0 && (
        <ul className="flex flex-col gap-1 text-sm">
          {results.map((order) => (
            <li key={order}>{order}</li>
          ))}
        </ul>
      )}
    </form>
  );
}

export { SearchWithClearInputGroup };
