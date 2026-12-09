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

const RUN_MS = 4000;

// One button at the end: Send while idle, Stop while the run is going. The
// textarea stays editable throughout; only the button changes.
function InputGroupComposerStop() {
  const [draft, setDraft] = React.useState("");
  const [running, setRunning] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const boxRef = React.useRef<HTMLTextAreaElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const hintId = React.useId();

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function send() {
    if (running || !draft.trim()) return;

    setDraft("");
    setRunning(true);
    setStatus("Run started");
    timer.current = setTimeout(() => {
      setRunning(false);
      setStatus("Run finished");
      // Stop is about to become a disabled Send; keep focus in the composer.
      if (document.activeElement === buttonRef.current) boxRef.current?.focus();
    }, RUN_MS);
  }

  // The button turns into a disabled Send, so focus goes back to the draft.
  function stop() {
    clearTimeout(timer.current);
    setRunning(false);
    setStatus("Run stopped");
    boxRef.current?.focus();
  }

  return (
    <div className="w-full max-w-sm">
      <InputGroup>
        <InputGroupTextarea
          ref={boxRef}
          aria-label="Message"
          aria-describedby={hintId}
          placeholder="Ask the agent…"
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
          <InputGroupText id={hintId} className="text-xs">
            Enter to send, Shift+Enter for a new line
          </InputGroupText>
          {running ? (
            <InputGroupButton
              ref={buttonRef}
              variant="default"
              size="icon-sm"
              className="ms-auto"
              aria-label="Stop"
              onClick={stop}
            >
              <IconPlaceholder
                lucide="SquareIcon"
                hugeicons="StopIcon"
                phosphor="StopIcon"
                tabler="IconPlayerStop"
                remixicon="RiStopLine"
              />
            </InputGroupButton>
          ) : (
            <InputGroupButton
              ref={buttonRef}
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
          )}
        </InputGroupAddon>
      </InputGroup>
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}

export { InputGroupComposerStop };
