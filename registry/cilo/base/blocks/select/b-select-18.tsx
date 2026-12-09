"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Region = { value: string; label: string };

const SAVED: Region = { value: "eu-central-1", label: "Frankfurt" };
const REGIONS: Region[] = [
  { value: "us-east-1", label: "N. Virginia" },
  { value: "eu-west-1", label: "Ireland" },
  SAVED,
  { value: "ap-northeast-1", label: "Tokyo" },
];

// Stand-in for the catalog request, one per mount: its first load fails, a retry succeeds.
function createLoadRegions() {
  let attempts = 0;

  return () => {
    attempts += 1;
    const fails = attempts === 1;

    return new Promise<Region[]>((resolve, reject) =>
      setTimeout(() => (fails ? reject(new Error()) : resolve(REGIONS)), 600),
    );
  };
}

// The saved answer's label is known before the list arrives, so it stays on
// the trigger while loading or after a failure; a stale reply is ignored.
function SelectWithLoadedOptions() {
  const id = React.useId();
  const [loadRegions] = React.useState(createLoadRegions);
  const request = React.useRef(0);
  const [value, setValue] = React.useState(SAVED.value);
  const [regions, setRegions] = React.useState<Region[] | null>(null);
  const [failed, setFailed] = React.useState(false);

  const load = React.useCallback(() => {
    const current = ++request.current;
    loadRegions().then(
      (loaded) => {
        if (current === request.current) setRegions(loaded);
      },
      () => {
        if (current === request.current) setFailed(true);
      },
    );
  }, [loadRegions]);

  React.useEffect(() => {
    load();
  }, [load]);

  const retry = () => {
    setFailed(false);
    load();
  };

  const options = regions ?? [SAVED];

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor={`${id}-region`}>Region</FieldLabel>
      <Select
        items={options}
        value={value}
        onValueChange={(next) => next && setValue(next)}
      >
        <SelectTrigger
          id={`${id}-region`}
          aria-describedby={failed ? `${id}-error` : undefined}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((region) => (
              <SelectItem key={region.value} value={region.value}>
                {region.label}
              </SelectItem>
            ))}
          </SelectGroup>
          {!regions && (
            <p className="px-2 py-1.5 text-sm text-muted-foreground">
              {failed ? "Other regions couldn't load." : "Loading regions…"}
            </p>
          )}
        </SelectContent>
      </Select>
      {failed && (
        <div className="flex items-center justify-between gap-2">
          <FieldError id={`${id}-error`}>
            Couldn&apos;t load regions. Your saved region is unchanged.
          </FieldError>
          <Button variant="outline" size="sm" onClick={retry}>
            Retry
          </Button>
        </div>
      )}
    </Field>
  );
}

export { SelectWithLoadedOptions };
