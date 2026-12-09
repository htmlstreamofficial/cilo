"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";

// From narrowest to widest: the chip's × widens one step instead of clearing,
// and Back to … narrows it one step again.
const SCOPES = ["Aug 25", "the week of Aug 24", "the whole range"];

function ScopeChipInputGroup() {
  const [level, setLevel] = React.useState(0);
  const boxRef = React.useRef<HTMLTextAreaElement>(null);
  const widenRef = React.useRef<HTMLButtonElement>(null);
  const scope = SCOPES[level];
  const wider = SCOPES[level + 1];
  const narrower = SCOPES[level - 1];

  return (
    <div className="w-full max-w-sm">
      <InputGroup>
        <InputGroupTextarea
          ref={boxRef}
          aria-label="Question"
          placeholder={`Ask about ${scope}`}
        />
        <InputGroupAddon align="block-start">
          <Badge variant="secondary">
            About {scope}
            {wider && (
              <button
                ref={widenRef}
                type="button"
                aria-label={`Ask about ${wider} instead`}
                data-icon="inline-end"
                className="flex size-4 items-center justify-center rounded-full hover:bg-foreground/10"
                onClick={() => {
                  setLevel(level + 1);
                  // The widest scope has no ×, so focus moves on to the question.
                  if (level + 2 === SCOPES.length) boxRef.current?.focus();
                }}
              >
                <IconPlaceholder
                  lucide="XIcon"
                  hugeicons="Cancel01Icon"
                  phosphor="XIcon"
                  tabler="IconX"
                  remixicon="RiCloseLine"
                  className="size-3"
                />
              </button>
            )}
          </Badge>
          {narrower && (
            <InputGroupButton
              className="ms-auto"
              onClick={() => {
                setLevel(level - 1);
                // At the narrowest scope Back goes away; the chip's × keeps focus nearby.
                if (level === 1) widenRef.current?.focus();
              }}
            >
              Back to {narrower}
            </InputGroupButton>
          )}
        </InputGroupAddon>
        <InputGroupAddon align="block-end">
          <InputGroupButton variant="default" className="ms-auto" size="sm">
            Ask
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export { ScopeChipInputGroup };
