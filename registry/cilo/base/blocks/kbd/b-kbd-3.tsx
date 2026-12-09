import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";

function KbdButton() {
  return (
    <Button variant="outline">
      Accept{" "}
      <Kbd data-icon="inline-end" className="translate-x-0.5">
        ⏎
      </Kbd>
    </Button>
  );
}

export { KbdButton };
