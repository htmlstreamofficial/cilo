"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

const LIMIT = 120;

// Counts characters as people see them: an emoji family or an accented
// letter is one, where string length would count several.
const graphemes =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

function countCharacters(text: string) {
  if (!graphemes) return Array.from(text).length;

  return Array.from(graphemes.segment(text)).length;
}

// Going over keeps the text and says by how much; only crossing a threshold
// is announced, never each keystroke.
function CharacterCountInputGroup() {
  const [draft, setDraft] = React.useState(
    "Ceramicist in Lisbon. I make stoneware for restaurants and teach wheel classes on weekends 👩‍👩‍👧",
  );
  const id = React.useId();
  const countId = React.useId();
  const left = LIMIT - countCharacters(draft);
  const over = left < 0;
  const threshold = over
    ? `Over the ${LIMIT}-character limit.`
    : left <= 20
      ? "20 characters left or fewer."
      : "";

  return (
    <Field data-invalid={over || undefined} className="w-full max-w-sm">
      <FieldLabel htmlFor={id}>Bio</FieldLabel>
      <InputGroup>
        <InputGroupTextarea
          id={id}
          value={draft}
          aria-invalid={over || undefined}
          aria-describedby={countId}
          onChange={(event) => setDraft(event.target.value)}
        />
        <InputGroupAddon align="block-end">
          <InputGroupText id={countId} className="text-xs">
            <span className={cn(over && "text-destructive")}>
              {over
                ? `${-left} over the ${LIMIT}-character limit`
                : `${left} of ${LIMIT} characters left`}
            </span>
          </InputGroupText>
          <InputGroupButton
            variant="default"
            size="sm"
            className="ms-auto"
            disabled={over || !draft.trim()}
          >
            Post
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p role="status" className="sr-only">
        {threshold}
      </p>
    </Field>
  );
}

export { CharacterCountInputGroup };
