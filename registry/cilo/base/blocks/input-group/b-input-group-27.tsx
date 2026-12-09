"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

const SCHEME = /^\s*(https?:\/\/)/i;

// https:// is part of the saved address, not editable text: a pasted full URL
// loses its own scheme, and the description says so and shows what is saved.
function SchemePrefixInputGroup() {
  const [address, setAddress] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const id = React.useId();
  const hintId = React.useId();

  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor={id}>Website</FieldLabel>
      <InputGroup>
        <InputGroupInput
          id={id}
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          placeholder="example.com"
          aria-describedby={hintId}
          value={address}
          onChange={(event) => {
            const value = event.target.value;
            const scheme = SCHEME.exec(value)?.[1];
            if (!scheme) {
              setAddress(value);
              setNotice("");
              return;
            }

            setAddress(value.replace(SCHEME, ""));
            setNotice(
              scheme.toLowerCase() === "http://"
                ? "Removed the http:// you pasted; the address now uses https://."
                : "Removed the https:// you pasted.",
            );
          }}
        />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription id={hintId} className="wrap-break-word">
        {address
          ? `Full address: https://${address}`
          : "We add https:// for you."}
        <span role="status">{notice && ` ${notice}`}</span>
      </FieldDescription>
    </Field>
  );
}

export { SchemePrefixInputGroup };
