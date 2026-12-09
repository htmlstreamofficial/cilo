"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const PHOTO =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop&q=80";

// Content that meets the surface edges: no padded regions, a visually hidden
// header that still names the drawer and a close button over the photo.
function EdgeToEdgeDrawer() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Edge to edge
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="sr-only">
          <DrawerTitle>Mountain ridge</DrawerTitle>
          <DrawerDescription>Photo, 1600 × 900</DrawerDescription>
        </DrawerHeader>
        <div className="relative">
          <img
            src={PHOTO}
            alt="Snow-capped peaks above a sea of clouds at sunset"
            className="h-80 w-full object-cover"
          />
          <DrawerClose
            render={
              <Button
                variant="secondary"
                size="icon-sm"
                className="absolute end-2 top-2"
              />
            }
          >
            <IconPlaceholder
              lucide="XIcon"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              tabler="IconX"
              remixicon="RiCloseLine"
            />
            <span className="sr-only">Close</span>
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export { EdgeToEdgeDrawer };
