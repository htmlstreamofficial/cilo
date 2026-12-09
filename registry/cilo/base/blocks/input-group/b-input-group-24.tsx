"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";

const SUGGESTION =
  "Hi Lena, your room 607 will be ready at 2:30 PM. We can hold your bags at the desk until then.";

// The header says whether the text is still the suggestion (derived, so typing it
// back flips it too); Use suggestion and Use your edit swap between the two texts.
function InputGroupSuggestedDraft() {
  const [draft, setDraft] = React.useState(SUGGESTION);
  const [suggested, setSuggested] = React.useState(true);
  const [lastEdit, setLastEdit] = React.useState<string | null>(null);
  const [restored, setRestored] = React.useState(0);
  const [status, setStatus] = React.useState("");
  const boxRef = React.useRef<HTMLTextAreaElement>(null);
  const stateId = React.useId();
  const basisId = React.useId();
  const edited = suggested && draft !== SUGGESTION;

  // The button that was clicked disappears, so editing resumes at the end of the text.
  React.useEffect(() => {
    const node = boxRef.current;

    if (restored && node) {
      node.focus();
      node.setSelectionRange(node.value.length, node.value.length);
    }
  }, [restored]);

  // Setting the value replaces the browser's undo history; Use your edit keeps the edit.
  function restoreSuggestion() {
    setLastEdit(draft);
    setDraft(SUGGESTION);
    setStatus("Suggestion restored");
    setRestored((count) => count + 1);
  }

  function restoreEdit() {
    if (lastEdit === null) return;

    setDraft(lastEdit);
    setStatus("Your edit restored");
    setRestored((count) => count + 1);
  }

  // Local only: a real app clears the draft once the server accepts the reply.
  function send() {
    if (!draft.trim()) return;

    setDraft("");
    setSuggested(false);
    setLastEdit(null);
    setStatus("Reply sent");
    boxRef.current?.focus();
  }

  return (
    <div className="w-full max-w-md">
      <InputGroup>
        <InputGroupTextarea
          ref={boxRef}
          aria-label="Reply to Lena"
          aria-describedby={suggested ? `${stateId} ${basisId}` : undefined}
          placeholder="Write to Lena"
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setStatus("");
          }}
        />
        {suggested && (
          <InputGroupAddon align="block-start" className="border-b">
            <InputGroupText id={stateId} className="shrink-0 font-medium">
              {edited ? "Your edit" : "Suggested reply"}
            </InputGroupText>
            <InputGroupText id={basisId} className="text-muted-foreground">
              Rests on: room 607 ready at 2:30 PM
            </InputGroupText>
            {edited ? (
              <InputGroupButton className="ms-auto" onClick={restoreSuggestion}>
                Use suggestion
              </InputGroupButton>
            ) : (
              lastEdit !== null && (
                <InputGroupButton className="ms-auto" onClick={restoreEdit}>
                  Use your edit
                </InputGroupButton>
              )
            )}
          </InputGroupAddon>
        )}
        <InputGroupAddon align="block-end">
          <InputGroupButton
            variant="default"
            size="icon-sm"
            className="ms-auto"
            aria-label="Send"
            disabled={!draft.trim()}
            onClick={send}
          >
            <IconPlaceholder
              lucide="ArrowUpIcon"
              hugeicons="ArrowUp01Icon"
              phosphor="ArrowUpIcon"
              tabler="IconArrowUp"
              remixicon="RiArrowUpLine"
            />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}

export { InputGroupSuggestedDraft };
