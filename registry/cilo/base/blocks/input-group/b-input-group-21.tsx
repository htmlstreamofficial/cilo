"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

const SHELF = [
  { sku: "mug-01", name: "Stoneware mug", expected: 42 },
  { sku: "bwl-03", name: "Ramen bowl", expected: 12 },
  { sku: "plt-02", name: "Dinner plate", expected: 64 },
];

// The difference from what the books expect sits inside the field, updating
// as the count is typed, so a miscount is seen before it is saved.
function CountDifferenceInputGroup() {
  const uid = React.useId();
  const [counts, setCounts] = React.useState<Record<string, string>>({
    "mug-01": "39",
  });
  const counted = SHELF.filter((p) => (counts[p.sku] ?? "") !== "");
  const differing = counted.filter(
    (p) => Number(counts[p.sku]) !== p.expected,
  ).length;

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {SHELF.map((product) => {
        const value = counts[product.sku] ?? "";
        const diff = value === "" ? null : Number(value) - product.expected;
        const id = `${uid}-${product.sku}`;
        return (
          <div key={product.sku} className="flex items-center gap-3">
            <Label htmlFor={id} className="flex-1 flex-col items-start">
              {product.name}
              <span className="text-xs font-normal text-muted-foreground">
                {product.expected} expected
              </span>
            </Label>
            <InputGroup className="w-36">
              <InputGroupInput
                id={id}
                inputMode="numeric"
                value={value}
                placeholder="Count"
                aria-describedby={`${id}-diff`}
                onChange={(e) =>
                  setCounts((current) => ({
                    ...current,
                    [product.sku]: e.target.value.replace(/\D/g, ""),
                  }))
                }
              />
              <InputGroupAddon align="inline-end">
                <InputGroupText id={`${id}-diff`}>
                  {diff === null ? null : diff === 0 ? (
                    "Matches"
                  ) : (
                    <span
                      className={cn(
                        diff < 0 ? "text-destructive" : "text-foreground",
                      )}
                    >
                      {diff > 0 ? "+" : "−"}
                      {Math.abs(diff)}
                    </span>
                  )}
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </div>
        );
      })}
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {counted.length === 0
          ? "Nothing counted yet."
          : differing === 0
            ? "Every counted line matches."
            : `${differing} ${differing === 1 ? "line differs" : "lines differ"} from the books.`}
      </p>
    </div>
  );
}

export { CountDifferenceInputGroup };
