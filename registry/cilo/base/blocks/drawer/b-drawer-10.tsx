import { cn } from "@/lib/utils";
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

const PARAGRAPHS = [
  "Your changes are saved automatically as you type.",
  "Delivery usually takes three to five business days, depending on your location and the shipping method you selected at checkout.",
  "We use your email address for account notifications and order updates. You can change it anytime from your profile settings.",
  "Two-factor authentication adds an extra layer of security. When it is on, you enter a code from your authenticator app in addition to your password.",
  "Refunds are processed within five to ten business days after we receive your return. Items must be unused and in their original packaging.",
];

const DRAWERS = [
  { side: "down", label: "Down" },
  { side: "up", label: "Up" },
  { side: "left", label: "Left" },
  { side: "right", label: "Right" },
] as const;

// A height on the up and down edges and a width on the side edges, each a class
// scoped to its swipe direction; the wide one stops at the screen's width.
function CustomSizeDrawer() {
  return (
    <div className="flex flex-wrap gap-2">
      {DRAWERS.map((drawer) => (
        <Drawer key={drawer.side} swipeDirection={drawer.side}>
          <DrawerTrigger render={<Button variant="outline" />}>
            {drawer.label}
          </DrawerTrigger>
          <DrawerContent
            className={cn(
              drawer.side === "down" && "data-[swipe-direction=down]:h-64",
              drawer.side === "up" && "data-[swipe-direction=up]:h-1/2",
              drawer.side === "left" &&
                "data-[swipe-direction=left]:w-xl data-[swipe-direction=left]:max-w-[calc(100%-2*var(--drawer-inset,0px))]",
              drawer.side === "right" && "data-[swipe-direction=right]:w-xs",
            )}
          >
            <DrawerHeader>
              <DrawerTitle>{drawer.label} drawer</DrawerTitle>
              <DrawerDescription>
                The body scrolls when the text outgrows the surface.
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
              {PARAGRAPHS.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                Close
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}

export { CustomSizeDrawer };
