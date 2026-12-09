"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// A text member names what its neighbors apply to; rendered as a Label it
// also names the joined input.
function GroupSubjectText() {
  const id = React.useId();

  return (
    <div className="flex flex-col gap-4">
      <ButtonGroup aria-label="Selection">
        <ButtonGroupText>3 selected</ButtonGroupText>
        <Button variant="outline">Clear</Button>
        <Button variant="outline">Delete</Button>
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText render={<Label htmlFor={id} />}>
          GPU Size
        </ButtonGroupText>
        <Input id={id} placeholder="Type something here..." />
      </ButtonGroup>
    </div>
  );
}

export { GroupSubjectText };
