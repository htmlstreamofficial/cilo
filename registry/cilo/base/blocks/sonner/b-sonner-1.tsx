"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

function SonnerBasic() {
  return (
    <Button
      variant="outline"
      className="w-fit"
      onClick={() => toast("Event has been created")}
    >
      Show Toast
    </Button>
  );
}

export { SonnerBasic };
