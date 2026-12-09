import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

// The group reads its control's state: disabled dims it and its addons, invalid turns its border red.
function InputGroupStates() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <InputGroup>
        <InputGroupInput placeholder="Placeholder" aria-label="Default" />
      </InputGroup>
      <InputGroup data-disabled="true">
        <InputGroupInput
          placeholder="This field is disabled"
          aria-label="Disabled"
          disabled
        />
        <InputGroupAddon align="inline-end">Disabled</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput
          placeholder="This field is invalid"
          aria-label="Invalid"
          aria-invalid="true"
        />
      </InputGroup>
    </div>
  );
}

export { InputGroupStates };
