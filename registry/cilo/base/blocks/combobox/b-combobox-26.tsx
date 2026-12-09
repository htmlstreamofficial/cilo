"use client";

import * as React from "react";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxInput,
  ComboboxValue,
} from "@/components/ui/combobox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

const OWNERS = ["Maya Chen", "Leo Park", "Ana Ruiz"];
const TAGS = ["Billing", "Q4", "Enterprise", "Renewal"];

// `readOnly` keeps the values focusable and readable but blocks search, picks
// and removal; `open={false}` and no popup mean nothing offers a change.
function ReadOnlyCombobox() {
  const ownerId = React.useId();
  const tagsId = React.useId();

  return (
    <FieldGroup className="w-72">
      <Field>
        <FieldLabel htmlFor={ownerId}>Owner</FieldLabel>
        <Combobox items={OWNERS} defaultValue={OWNERS[0]} readOnly open={false}>
          <ComboboxInput id={ownerId} showTrigger={false} />
        </Combobox>
      </Field>
      <Field>
        <FieldLabel htmlFor={tagsId}>Tags</FieldLabel>
        <Combobox
          multiple
          items={TAGS}
          defaultValue={TAGS.slice(0, 2)}
          readOnly
          open={false}
        >
          <ComboboxChips>
            <ComboboxValue>
              {(values: string[]) => (
                <React.Fragment>
                  {values.map((value) => (
                    <ComboboxChip key={value} showRemove={false}>
                      {value}
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput id={tagsId} />
                </React.Fragment>
              )}
            </ComboboxValue>
          </ComboboxChips>
        </Combobox>
        <FieldDescription>Locked after the invoice was sent.</FieldDescription>
      </Field>
    </FieldGroup>
  );
}

export { ReadOnlyCombobox };
