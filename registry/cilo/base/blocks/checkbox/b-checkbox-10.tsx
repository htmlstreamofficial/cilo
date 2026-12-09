"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

const BRANDS = [
  { name: "Northpeak", products: 42 },
  { name: "Fieldline", products: 31 },
  { name: "Stride & Co", products: 28 },
  { name: "Alder", products: 19 },
  { name: "Kestrel", products: 17 },
  { name: "Tidewater", products: 12 },
  { name: "Morrow", products: 9 },
  { name: "Ashby", products: 8 },
  { name: "Lumen", products: 6 },
  { name: "Harlow", products: 5 },
  { name: "Quill", products: 3 },
  { name: "Ember", products: 2 },
];
const SHOWN = 5;

// Folding hides brands, never unchecks them: the checked list lives above the
// panel, and the trigger counts the checked brands it is hiding.
function ShowMoreCheckboxGroup() {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [brands, setBrands] = React.useState(["Northpeak", "Tidewater"]);
  const rest = BRANDS.slice(SHOWN);
  const hidden = rest.filter((b) => brands.includes(b.name)).length;

  function toggle(name: string, checked: boolean) {
    setBrands((current) =>
      BRANDS.map((b) => b.name).filter((n) =>
        n === name ? checked : current.includes(n),
      ),
    );
  }

  function option(brand: (typeof BRANDS)[number], index: number) {
    return (
      <Field key={brand.name} orientation="horizontal">
        <Checkbox
          id={`${id}-${index}`}
          checked={brands.includes(brand.name)}
          onCheckedChange={(checked) => toggle(brand.name, checked === true)}
        />
        <FieldLabel htmlFor={`${id}-${index}`} className="w-full font-normal">
          {brand.name}{" "}
          <span className="ms-auto text-muted-foreground tabular-nums">
            {brand.products}
            <span className="sr-only"> products</span>
          </span>
        </FieldLabel>
      </Field>
    );
  }

  return (
    <FieldSet className="w-full max-w-xs">
      <FieldLegend variant="label">Brand</FieldLegend>
      <FieldDescription>Show running shoes from these brands.</FieldDescription>
      <Collapsible open={open} onOpenChange={setOpen} className="flex flex-col">
        <FieldGroup className="gap-3">
          {BRANDS.slice(0, SHOWN).map(option)}
        </FieldGroup>
        <CollapsibleContent>
          <FieldGroup className="mt-3 gap-3">
            {rest.map((brand, i) => option(brand, SHOWN + i))}
          </FieldGroup>
        </CollapsibleContent>
        <CollapsibleTrigger
          render={
            <Button variant="link" size="sm" className="mt-3 self-start p-0" />
          }
        >
          {open
            ? "Show fewer"
            : `Show ${rest.length} more${hidden ? ` · ${hidden} selected` : ""}`}
        </CollapsibleTrigger>
      </Collapsible>
    </FieldSet>
  );
}

export { ShowMoreCheckboxGroup };
