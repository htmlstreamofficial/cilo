"use client";

import * as React from "react";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

const PROVIDERS = [
  { value: "aws", label: "AWS" },
  { value: "gcp", label: "Google Cloud" },
  { value: "azure", label: "Azure" },
];

const REGIONS: Record<string, { value: string; label: string }[]> = {
  aws: [
    { value: "virginia", label: "N. Virginia" },
    { value: "frankfurt", label: "Frankfurt" },
    { value: "tokyo", label: "Tokyo" },
  ],
  gcp: [
    { value: "iowa", label: "Iowa" },
    { value: "frankfurt", label: "Frankfurt" },
    { value: "tokyo", label: "Tokyo" },
  ],
  azure: [
    { value: "virginia", label: "Virginia" },
    { value: "amsterdam", label: "Amsterdam" },
    { value: "singapore", label: "Singapore" },
  ],
};

function labelOf(list: { value: string; label: string }[], value: string) {
  return list.find((option) => option.value === value)?.label ?? value;
}

// A region the new provider also offers is kept; one it doesn't goes back to
// unanswered and the note names it, so it is never silently replaced.
function NativeSelectDependent() {
  const id = React.useId();
  const [provider, setProvider] = React.useState("");
  const [region, setRegion] = React.useState("");
  const [dropped, setDropped] = React.useState("");
  const regions = REGIONS[provider] ?? [];

  function changeProvider(next: string) {
    const kept = (REGIONS[next] ?? []).some(
      (option) => option.value === region,
    );
    setDropped(
      region && !kept
        ? `${labelOf(REGIONS[provider] ?? [], region)} isn't offered on ${labelOf(PROVIDERS, next)}, so choose another region.`
        : "",
    );
    if (!kept) setRegion("");
    setProvider(next);
  }

  return (
    <FieldGroup className="max-w-xs">
      <Field>
        <FieldLabel htmlFor={`${id}-provider`}>Provider</FieldLabel>
        <NativeSelect
          id={`${id}-provider`}
          value={provider}
          onChange={(event) => changeProvider(event.target.value)}
        >
          <NativeSelectOption value="" disabled>
            Select a provider
          </NativeSelectOption>
          {PROVIDERS.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
      <Field data-disabled={!provider || undefined}>
        <FieldLabel htmlFor={`${id}-region`}>Region</FieldLabel>
        <NativeSelect
          id={`${id}-region`}
          value={region}
          disabled={!provider}
          onChange={(event) => {
            setRegion(event.target.value);
            setDropped("");
          }}
          aria-describedby={`${id}-note`}
        >
          <NativeSelectOption value="" disabled>
            Select a region
          </NativeSelectOption>
          {regions.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {option.label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <FieldDescription id={`${id}-note`} aria-live="polite">
          {provider
            ? dropped || "Regions depend on the provider."
            : "Choose a provider first."}
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
}

export { NativeSelectDependent };
