"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

function SonnerWithDescription() {
  return (
    <Button
      variant="outline"
      className="w-fit"
      onClick={() =>
        toast("Event has been created", {
          description: "Monday, January 3rd at 6:00pm",
        })
      }
    >
      Show Toast
    </Button>
  );
}

export { SonnerWithDescription };
