"use client";

import * as React from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

// A pasted "k7f-2qx" loses its dash and space before the length cut, so all six
// characters land; typing goes through the same uppercase and letters-or-digits rule.
function normalize(text: string) {
  return text.replace(/[\s-]/g, "").toUpperCase();
}

function PasteFormattedCode() {
  const id = React.useId();
  const [value, setValue] = React.useState("");
  const [rejected, setRejected] = React.useState(false);

  function change(next: string) {
    const clean = next.toUpperCase().replace(/[^A-Z0-9]/g, "");
    setRejected(clean !== next.toUpperCase());
    setValue(clean);
  }

  return (
    <Field className="w-fit">
      <FieldLabel htmlFor={id}>Pairing code</FieldLabel>
      <InputOTP
        id={id}
        maxLength={6}
        inputMode="text"
        autoCapitalize="characters"
        pasteTransformer={normalize}
        value={value}
        onChange={change}
        aria-describedby={`${id}-help ${id}-status`}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldError id={`${id}-status`}>
        {rejected && "Codes use only letters and digits."}
      </FieldError>
      <FieldDescription id={`${id}-help`}>
        6 letters or digits. Spaces and dashes are ignored when you paste.
      </FieldDescription>
    </Field>
  );
}

export { PasteFormattedCode };
