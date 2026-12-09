import * as React from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

// The visible label sits inside the start addon and names the input.
function InputGroupWithLabel() {
  const id = React.useId();

  return (
    <InputGroup className="max-w-sm">
      <InputGroupInput id={`${id}-username`} placeholder="shadcn" />
      <InputGroupAddon>
        <Label htmlFor={`${id}-username`}>Username</Label>
      </InputGroupAddon>
    </InputGroup>
  );
}

export { InputGroupWithLabel };
