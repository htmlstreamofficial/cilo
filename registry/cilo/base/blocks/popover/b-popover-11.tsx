"use client";

import type * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

// Sorted by x, so Tab walks the dots left to right across the photo.
const PRODUCTS = [
  { name: "Dracaena plant", detail: "$64 · In stock", x: "22%", y: "32%" },
  { name: "Bar stool", detail: "$129 · 3 left", x: "43%", y: "86%" },
  { name: "Bar counter", detail: "$1,240 · Made to order", x: "70%", y: "66%" },
];

// The frame holds the photo's own 3:2 ratio, so object-cover crops nothing and
// each dot's percentages stay on its product at every width.
function ImageHotspotsPopover() {
  return (
    <div className="w-full max-w-md">
      <AspectRatio
        ratio={3 / 2}
        className="overflow-hidden rounded-lg bg-muted"
      >
        <img
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&auto=format&fit=crop&q=80"
          alt="An office counter with a plant, a laptop and bar stools"
          className="absolute inset-0 size-full object-cover"
        />
        {PRODUCTS.map((product) => (
          <span
            key={product.name}
            className="absolute top-(--y) left-(--x) -translate-x-1/2 -translate-y-1/2"
            style={
              { "--x": product.x, "--y": product.y } as React.CSSProperties
            }
          >
            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant="secondary"
                    size="icon-sm"
                    className="rounded-full"
                    aria-label={product.name}
                  />
                }
              >
                <IconPlaceholder
                  lucide="PlusIcon"
                  hugeicons="PlusSignIcon"
                  phosphor="PlusIcon"
                  tabler="IconPlus"
                  remixicon="RiAddLine"
                />
              </PopoverTrigger>
              <PopoverContent side="top" className="w-56">
                <PopoverHeader>
                  <PopoverTitle>{product.name}</PopoverTitle>
                  <PopoverDescription>{product.detail}</PopoverDescription>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          </span>
        ))}
      </AspectRatio>
    </div>
  );
}

export { ImageHotspotsPopover };
