"use client";

import { toast, type ToasterProps } from "sonner";

import { Button } from "@/components/ui/button";

const POSITIONS: { position: ToasterProps["position"]; label: string }[] = [
  { position: "top-left", label: "Top Left" },
  { position: "top-center", label: "Top Center" },
  { position: "top-right", label: "Top Right" },
  { position: "bottom-left", label: "Bottom Left" },
  { position: "bottom-center", label: "Bottom Center" },
  { position: "bottom-right", label: "Bottom Right" },
];

// A per-toast position opens its own stack; the Toaster's position stays the default.
function SonnerPosition() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {POSITIONS.map(({ position, label }) => (
        <Button
          key={position}
          variant="outline"
          onClick={() => toast("Event has been created", { position })}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}

export { SonnerPosition };
