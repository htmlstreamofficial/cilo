"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

const MAX_ROWS = 5;

type Row = { id: number; value: string };

// Rows keep stable ids, never their index. Add focuses the new row; Remove takes its own
// button away, so focus moves to the row in its place. A status announces each change.
function RepeatableFieldRows() {
  const id = React.useId();
  const [rows, setRows] = React.useState<Row[]>([
    { id: 0, value: "orders@northwind.shop" },
    { id: 1, value: "" },
  ]);
  const nextId = React.useRef(2);
  const inputs = React.useRef(new Map<number, HTMLInputElement>());
  const pendingFocus = React.useRef<number | null>(null);
  const [announcement, setAnnouncement] = React.useState("");
  const full = rows.length >= MAX_ROWS;

  React.useEffect(() => {
    if (pendingFocus.current === null) return;
    inputs.current.get(pendingFocus.current)?.focus();
    pendingFocus.current = null;
  }, [rows]);

  function add() {
    const row = { id: nextId.current++, value: "" };
    pendingFocus.current = row.id;
    setRows((current) => [...current, row]);
    setAnnouncement(
      `Recipient ${rows.length + 1} added · ${rows.length + 1} of ${MAX_ROWS}`,
    );
  }

  function remove(index: number) {
    const next = rows.filter((_, i) => i !== index);
    pendingFocus.current = (next[index] ?? next[next.length - 1])?.id ?? null;
    setRows(next);
    setAnnouncement(`Recipient removed · ${next.length} of ${MAX_ROWS}`);
  }

  function update(rowId: number, value: string) {
    setRows((current) =>
      current.map((row) => (row.id === rowId ? { ...row, value } : row)),
    );
  }

  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend variant="label">Order alert recipients</FieldLegend>
      <FieldDescription id={`${id}-limit`}>
        {full
          ? `${MAX_ROWS} of ${MAX_ROWS} recipients. Remove one to add another.`
          : `Add up to ${MAX_ROWS} addresses that get order alerts.`}
      </FieldDescription>
      <FieldGroup className="gap-4">
        {rows.map((row, index) => (
          <Field key={row.id} orientation="horizontal">
            <FieldLabel htmlFor={`${id}-${row.id}`} className="sr-only">
              Recipient {index + 1}
            </FieldLabel>
            <FieldContent>
              <InputGroup>
                <InputGroupInput
                  id={`${id}-${row.id}`}
                  ref={(input) => {
                    if (input) inputs.current.set(row.id, input);
                    else inputs.current.delete(row.id);
                  }}
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={row.value}
                  onChange={(event) => update(row.id, event.target.value)}
                />
                {rows.length > 1 && (
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      variant="ghost"
                      size="icon-xs"
                      aria-label={`Remove recipient ${index + 1}`}
                      onClick={() => remove(index)}
                    >
                      <IconPlaceholder
                        lucide="XIcon"
                        hugeicons="Cancel01Icon"
                        phosphor="XIcon"
                        tabler="IconX"
                        remixicon="RiCloseLine"
                      />
                    </InputGroupButton>
                  </InputGroupAddon>
                )}
              </InputGroup>
            </FieldContent>
          </Field>
        ))}
      </FieldGroup>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        disabled={full}
        aria-describedby={`${id}-limit`}
        onClick={add}
      >
        Add recipient
      </Button>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </FieldSet>
  );
}

export { RepeatableFieldRows };
