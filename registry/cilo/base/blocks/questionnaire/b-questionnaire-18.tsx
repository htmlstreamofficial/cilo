"use client";

import * as React from "react";

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

type Outcome = "idle" | "sending" | "failed" | "sent";

const items = [
  { name: "topic", required: true },
  { name: "slot", required: true },
  { name: "notes" },
] as const;

const SUBMIT_LABEL: Record<Outcome, string> = {
  idle: "Book the call",
  sending: "Submitting…",
  failed: "Retry",
  sent: "Call booked",
};

// Stands in for the request: the first attempt fails, a retry goes through.
function sendAnswers(attempt: number) {
  return new Promise<void>((resolve, reject) => {
    setTimeout(
      () =>
        attempt === 1 ? reject(new Error("Connection dropped")) : resolve(),
      600,
    );
  });
}

// Sending keeps every answer editable; a failure keeps them all and turns Submit
// into Retry, without moving the person away from the step they are on.
function QuestionnaireSubmitRetry() {
  const attempts = React.useRef(0);
  const [outcome, setOutcome] = React.useState<Outcome>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (outcome === "sending" || outcome === "sent") return;
    attempts.current += 1;
    setOutcome("sending");

    try {
      await sendAnswers(attempts.current);
      setOutcome("sent");
    } catch {
      setOutcome("failed");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire defaultItem="topic" items={items} onSubmit={handleSubmit}>
        <QuestionnaireProgress />
        <QuestionnaireItem name="topic" required>
          <QuestionnaireTitle>What should the call cover?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="setup">
              Setting up the workspace
            </QuestionnaireChoice>
            <QuestionnaireChoice value="billing">
              Billing and seats
            </QuestionnaireChoice>
            <QuestionnaireChoice value="migration">
              Moving data from another tool
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem name="slot" required>
          <QuestionnaireTitle>Which time suits you?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tue-10">
              Tuesday, 10:00
            </QuestionnaireChoice>
            <QuestionnaireChoice value="thu-15">
              Thursday, 15:00
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem name="notes">
          <QuestionnaireTitle>
            Anything we should know before the call?
          </QuestionnaireTitle>
          <QuestionnaireDescription>Optional.</QuestionnaireDescription>
          <QuestionnaireInput
            aria-label="Notes for the call"
            placeholder="Add a note…"
          />
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>{SUBMIT_LABEL[outcome]}</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      {outcome === "failed" && (
        <p className="text-sm text-destructive" role="alert">
          Your answers weren&apos;t sent: the connection dropped. They&apos;re
          all still here.
        </p>
      )}
      <p className="text-sm text-muted-foreground" role="status">
        {outcome === "sending" ? "Sending your answers…" : null}
        {outcome === "sent"
          ? "Call booked. We sent the details by email."
          : null}
      </p>
    </div>
  );
}

export { QuestionnaireSubmitRetry };
