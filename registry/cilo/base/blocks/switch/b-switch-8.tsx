"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

const SETTINGS = [
  {
    id: "receipts",
    name: "Order receipts",
    description: "Email the customer a receipt for every order.",
    on: false,
  },
  {
    id: "low-stock",
    name: "Low-stock alerts",
    description: "Email me when an item drops below its reorder point.",
    on: false,
  },
];

type Row = {
  confirmed: boolean;
  pending: boolean | null;
  failed: boolean | null;
};

// A stand-in request: low-stock alerts fail their first save, so the retry path shows.
function saveSetting(id: string, attempt: number) {
  return new Promise<void>((resolve, reject) =>
    setTimeout(
      () =>
        id === "low-stock" && attempt === 1
          ? reject(new Error("The connection dropped."))
          : resolve(),
      700,
    ),
  );
}

function verb(value: boolean) {
  return value ? "on" : "off";
}

// The switch shows the value asked for while it saves; a failure puts back the
// confirmed value, and Retry sends the asked-for value, not whatever is visible.
function SavedSettingRetry() {
  const id = React.useId();
  const [rows, setRows] = React.useState<Record<string, Row>>(() =>
    Object.fromEntries(
      SETTINGS.map((s) => [
        s.id,
        { confirmed: s.on, pending: null, failed: null },
      ]),
    ),
  );
  const attempts = React.useRef<Record<string, number>>({});
  const versions = React.useRef<Record<string, number>>({});
  const switches = React.useRef<Record<string, HTMLElement | null>>({});

  const update = (key: string, change: Partial<Row>) =>
    setRows((current) => ({
      ...current,
      [key]: { ...current[key]!, ...change },
    }));

  const save = async (key: string, value: boolean) => {
    const version = (versions.current[key] ?? 0) + 1;
    versions.current[key] = version;
    attempts.current[key] = (attempts.current[key] ?? 0) + 1;
    update(key, { pending: value, failed: null });
    try {
      await saveSetting(key, attempts.current[key]);
      // A reply to an older change never overwrites a newer one.
      if (versions.current[key] === version)
        update(key, { confirmed: value, pending: null });
    } catch {
      if (versions.current[key] === version)
        update(key, { pending: null, failed: value });
    }
  };

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Store notifications</FieldLegend>
      <FieldGroup>
        {SETTINGS.map((setting) => {
          const row = rows[setting.id]!;
          const switchId = `${id}-${setting.id}`;
          return (
            <Field key={setting.id} orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor={switchId}>{setting.name}</FieldLabel>
                <FieldDescription id={`${switchId}-status`} role="status">
                  {row.pending !== null
                    ? `Saving… turning ${verb(row.pending)}`
                    : setting.description}
                </FieldDescription>
                {row.failed !== null && (
                  <>
                    <FieldError id={`${switchId}-error`}>
                      Couldn&apos;t turn this {verb(row.failed)}, so it&apos;s
                      still {verb(row.confirmed)}. The connection dropped.
                    </FieldError>
                    <Button
                      variant="outline"
                      size="sm"
                      className="self-start"
                      aria-describedby={`${switchId}-error`}
                      onClick={() => {
                        switches.current[setting.id]?.focus();
                        void save(setting.id, row.failed!);
                      }}
                    >
                      Retry turning {verb(row.failed)}
                    </Button>
                  </>
                )}
              </FieldContent>
              <Switch
                id={switchId}
                ref={(element) => {
                  switches.current[setting.id] = element;
                }}
                aria-describedby={
                  row.failed !== null
                    ? `${switchId}-status ${switchId}-error`
                    : `${switchId}-status`
                }
                checked={row.pending ?? row.confirmed}
                onCheckedChange={(checked) => void save(setting.id, checked)}
              />
            </Field>
          );
        })}
      </FieldGroup>
    </FieldSet>
  );
}

export { SavedSettingRetry };
