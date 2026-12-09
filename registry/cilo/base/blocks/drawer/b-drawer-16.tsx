"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

const filters = [
  { id: "in-stock", label: "In stock" },
  { id: "free-shipping", label: "Free shipping" },
  { id: "on-sale", label: "On sale" },
];

const products = [
  { name: "Canvas tote", tags: ["in-stock", "free-shipping"] },
  { name: "Wool scarf", tags: ["in-stock", "on-sale"] },
  { name: "Leather wallet", tags: ["free-shipping"] },
  { name: "Linen shirt", tags: ["in-stock", "free-shipping", "on-sale"] },
  { name: "Rain jacket", tags: ["on-sale"] },
  { name: "Desk lamp", tags: ["in-stock"] },
];

function matching(selected: string[]) {
  return products.filter((product) =>
    selected.every((tag) => product.tags.includes(tag)),
  );
}

// The choices are a draft until Apply; Cancel, Escape or a swipe drop the
// draft, and Reset clears only the draft, never the applied filters.
function FiltersDrawer() {
  const [open, setOpen] = React.useState(false);
  const [applied, setApplied] = React.useState(["in-stock", "free-shipping"]);
  const [draft, setDraft] = React.useState(applied);
  const results = matching(applied);

  return (
    <div className="flex flex-col items-start gap-3">
      <Drawer
        open={open}
        onOpenChange={(next) => {
          if (next) {
            setDraft(applied);
          }
          setOpen(next);
        }}
      >
        <DrawerTrigger render={<Button variant="outline" />}>
          Filters · {applied.length}
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
            <DrawerDescription>
              {matching(draft).length} of {products.length}{" "}
              {products.length === 1 ? "product" : "products"} match.
            </DrawerDescription>
          </DrawerHeader>
          <div className="flex-1 overflow-y-auto p-4">
            <FieldSet>
              <FieldLegend variant="label">Show only</FieldLegend>
              <FieldGroup className="gap-3">
                {filters.map((filter) => (
                  <Field key={filter.id} orientation="horizontal">
                    <Checkbox
                      id={`b-drawer-16-${filter.id}`}
                      checked={draft.includes(filter.id)}
                      onCheckedChange={(checked) =>
                        setDraft(
                          checked
                            ? [...draft, filter.id]
                            : draft.filter((id) => id !== filter.id),
                        )
                      }
                    />
                    <FieldLabel
                      htmlFor={`b-drawer-16-${filter.id}`}
                      className="font-normal"
                    >
                      {filter.label}
                    </FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
            </FieldSet>
          </div>
          <DrawerFooter>
            <Button
              onClick={() => {
                setApplied(draft);
                setOpen(false);
              }}
            >
              Apply
            </Button>
            <DrawerClose render={<Button variant="outline" />}>
              Cancel
            </DrawerClose>
            <Button variant="ghost" onClick={() => setDraft([])}>
              Reset
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <p role="status" className="text-sm text-muted-foreground">
        Showing {results.length} of {products.length}{" "}
        {products.length === 1 ? "product" : "products"}
      </p>
      <ul className="flex flex-col gap-1 text-sm">
        {results.map((product) => (
          <li key={product.name}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}

export { FiltersDrawer };
