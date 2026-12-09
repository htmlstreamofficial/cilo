import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";

// A toggle and a button of the same size share one height.
function ToggleWithButtonText() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          Button
        </Button>
        <Toggle variant="outline" size="sm">
          Toggle
        </Toggle>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">Button</Button>
        <Toggle variant="outline">Toggle</Toggle>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="lg">
          Button
        </Button>
        <Toggle variant="outline" size="lg">
          Toggle
        </Toggle>
      </div>
    </div>
  );
}

export { ToggleWithButtonText };
