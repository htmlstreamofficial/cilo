import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function LabelDisabled() {
  return (
    <Field data-disabled={true}>
      <Label htmlFor="label-demo-disabled">Disabled</Label>
      <Input id="label-demo-disabled" placeholder="Disabled" disabled />
    </Field>
  );
}

export { LabelDisabled };
