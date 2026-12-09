"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

const BRANDS = [
  { name: "Visa", pattern: /^4/, groups: [4, 4, 4, 4] },
  {
    name: "Mastercard",
    pattern: /^(5[1-5]|2(22[1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720))/,
    groups: [4, 4, 4, 4],
  },
  { name: "American Express", pattern: /^3[47]/, groups: [4, 6, 5] },
];
const UNKNOWN = { name: "", groups: [4, 4, 4, 4, 3] };

function brandOf(digits: string) {
  return BRANDS.find((brand) => brand.pattern.test(digits)) ?? UNKNOWN;
}

function format(digits: string, groups: number[]) {
  const parts: string[] = [];
  let start = 0;
  for (const size of groups) {
    if (start >= digits.length) break;
    parts.push(digits.slice(start, start + size));
    start += size;
  }

  return parts.join(" ");
}

// The caret goes right after the n-th digit, whatever spaces sit before it.
function caretAfter(value: string, n: number) {
  if (n <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < value.length; i++) {
    if (/\d/.test(value[i]!) && ++seen === n) return i + 1;
  }

  return value.length;
}

function digitsIn(text: string) {
  return text.replace(/\D/g, "");
}

// Spaces are added as the number is typed or pasted and the caret is kept by
// digit count; the brand decides the grouping and is named once it is known.
function CardNumberInputGroup() {
  const [field, setField] = React.useState({
    value: "",
    caret: null as number | null,
  });
  const [notice, setNotice] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const id = React.useId();
  const brandId = React.useId();
  const hintId = React.useId();
  const brand = brandOf(digitsIn(field.value)).name;

  // Runs on every change, even when the formatted value came out the same.
  React.useLayoutEffect(() => {
    if (field.caret === null) return;
    inputRef.current?.setSelectionRange(field.caret, field.caret);
  }, [field]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value, selectionStart } = event.target;
    const native = event.nativeEvent as InputEvent;
    if (native.isComposing) {
      setField({ value, caret: null });
      return;
    }

    const previous = digitsIn(field.value);
    let digits = digitsIn(value);
    let before = digitsIn(
      value.slice(0, selectionStart ?? value.length),
    ).length;
    // Deleting only a space removes the digit beside it instead.
    if (native.inputType?.startsWith("delete") && digits === previous) {
      const at = native.inputType.endsWith("Forward") ? before : before - 1;
      if (at >= 0 && at < digits.length) {
        digits = digits.slice(0, at) + digits.slice(at + 1);
        before = at;
      }
    }

    const max = brandOf(digits).groups.reduce((sum, size) => sum + size, 0);
    // Several digits arriving at once is a paste or autofill; cutting one is said aloud.
    const pasted = digits.length - previous.length > 1;
    let notice = "";
    if (digits.length > max) {
      if (previous.length >= max) {
        if (pasted)
          notice = "The number is complete, so the paste was left out.";
        before -= digits.length - previous.length;
        digits = previous;
      } else {
        if (pasted) notice = `Only the first ${max} digits were kept.`;
        digits = digits.slice(0, max);
      }
    }

    const formatted = format(digits, brandOf(digits).groups);
    setField({
      value: formatted,
      caret: caretAfter(formatted, Math.min(before, digits.length)),
    });
    setNotice(notice);
  }

  return (
    <Field className="w-full max-w-xs">
      <FieldLabel htmlFor={id}>Card number</FieldLabel>
      <InputGroup>
        {/* The value keeps its spaces; the payment processor strips them. */}
        <InputGroupInput
          ref={inputRef}
          id={id}
          name="cardnumber"
          type="text"
          inputMode="numeric"
          autoComplete="cc-number"
          spellCheck={false}
          placeholder="1234 1234 1234 1234"
          value={field.value}
          onChange={handleChange}
          aria-describedby={brand ? `${brandId} ${hintId}` : hintId}
        />
        <InputGroupAddon>
          <IconPlaceholder
            lucide="CreditCardIcon"
            hugeicons="CreditCardIcon"
            phosphor="CreditCardIcon"
            tabler="IconCreditCard"
            remixicon="RiBankCardLine"
          />
        </InputGroupAddon>
        {brand && (
          <InputGroupAddon align="inline-end">
            <InputGroupText id={brandId}>{brand}</InputGroupText>
          </InputGroupAddon>
        )}
      </InputGroup>
      <FieldDescription id={hintId}>
        Spaces are added for you.
        <span role="status">{notice && ` ${notice}`}</span>
      </FieldDescription>
    </Field>
  );
}

export { CardNumberInputGroup };
