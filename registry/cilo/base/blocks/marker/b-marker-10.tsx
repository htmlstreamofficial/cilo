"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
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
import { Marker } from "@/components/ui/marker";

const FILES = [
  "src/billing/invoice.ts",
  "src/billing/tax.ts",
  "src/billing/invoice.test.ts",
  "docs/billing.md",
];

// A separator whose label is a button: the note opens the files it counts in a
// side drawer.
function MarkerDrawer() {
  return (
    <Drawer swipeDirection="right">
      <Marker variant="separator" className="w-full max-w-sm">
        <DrawerTrigger render={<Button variant="outline" />}>
          <IconPlaceholder
            lucide="SearchIcon"
            tabler="IconSearch"
            hugeicons="Search01Icon"
            phosphor="MagnifyingGlassIcon"
            remixicon="RiSearchLine"
            data-icon="inline-start"
          />
          Explored {FILES.length} {FILES.length === 1 ? "file" : "files"}
        </DrawerTrigger>
      </Marker>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>File activity</DrawerTitle>
          <DrawerDescription>
            Files read while preparing the response.
          </DrawerDescription>
        </DrawerHeader>
        <ul className="flex flex-col gap-2 overflow-y-auto p-4 font-mono">
          {FILES.map((file) => (
            <li key={file} className="break-all">
              {file}
            </li>
          ))}
        </ul>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export { MarkerDrawer };
