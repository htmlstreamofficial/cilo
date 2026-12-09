import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

// Each Label wraps its Checkbox, so the pair is tied by nesting with no id and
// the whole row toggles the box.
function LabelWrapping() {
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox defaultChecked />
        Email me a weekly summary
      </Label>
      <Label>
        <Checkbox />
        Include archived projects
      </Label>
    </div>
  );
}

export { LabelWrapping };
