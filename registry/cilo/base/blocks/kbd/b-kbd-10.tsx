"use client";

import * as React from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

// Enter sends and Shift+Enter breaks the line; an Enter that confirms an IME
// composition stays with the IME (Safari reports it as keyCode 229).
function KbdComposer() {
  const [draft, setDraft] = React.useState("");
  const [sent, setSent] = React.useState<string | null>(null);
  const hintId = React.useId();
  const boxRef = React.useRef<HTMLTextAreaElement>(null);

  function send() {
    const message = draft.trim();
    if (!message) return;

    setSent(message);
    setDraft("");
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <InputGroup>
        <InputGroupTextarea
          ref={boxRef}
          aria-label="Message"
          aria-describedby={hintId}
          placeholder="Write a message…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey) return;
            if (event.nativeEvent.isComposing || event.keyCode === 229) return;

            event.preventDefault();
            send();
          }}
        />
        <InputGroupAddon align="block-end">
          <InputGroupText id={hintId} className="flex-wrap">
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <Kbd>
                <span aria-hidden="true">⏎</span>
                <span className="sr-only">Enter</span>
              </Kbd>{" "}
              to send,
            </span>{" "}
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <KbdGroup>
                <Kbd>
                  <span aria-hidden="true">⇧</span>
                  <span className="sr-only">Shift</span>
                </Kbd>
                <Kbd>
                  <span aria-hidden="true">⏎</span>
                  <span className="sr-only">Enter</span>
                </Kbd>
              </KbdGroup>{" "}
              for a new line
            </span>
          </InputGroupText>
          <InputGroupButton
            variant="default"
            size="sm"
            className="ml-auto"
            disabled={!draft.trim()}
            onClick={() => {
              send();
              boxRef.current?.focus();
            }}
          >
            Send
            <Kbd aria-hidden="true" data-icon="inline-end">
              ⏎
            </Kbd>
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p role="status" className="text-sm text-muted-foreground">
        {sent && `Sent: ${sent}`}
      </p>
    </div>
  );
}

export { KbdComposer };
