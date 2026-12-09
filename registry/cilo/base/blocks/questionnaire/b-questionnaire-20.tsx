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

const items = [
  { name: "plan", required: true },
  { name: "source", required: true },
  { name: "doubt" },
] as const;

// Plain Enter stays in the field as a new line; Ctrl/⌘+Enter still reaches the
// questionnaire, which moves on. Composition never reaches it (the root checks).
function keepNewLine(event: React.KeyboardEvent<HTMLTextAreaElement>) {
  if (event.key === "Enter" && !event.metaKey && !event.ctrlKey) {
    event.stopPropagation();
  }
}

function QuestionnaireOpenEnded() {
  const hintId = React.useId();
  const [submitted, setSubmitted] = React.useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const doubt = String(formData.get("doubt") ?? "").trim();

    setSubmitted(
      `Plan: ${formData.get("plan") ?? "None"} · Heard from: ${formData.get("source") ?? "None"} · Almost stopped by: ${doubt || "Skipped"}`,
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire defaultItem="plan" items={items} onSubmit={handleSubmit}>
        <QuestionnaireProgress />
        <QuestionnaireItem name="plan" required>
          <QuestionnaireTitle>Which plan did you choose?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="starter">Starter</QuestionnaireChoice>
            <QuestionnaireChoice value="team">Team</QuestionnaireChoice>
            <QuestionnaireChoice value="business">Business</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem name="source" required>
          <QuestionnaireTitle>How did you hear about us?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="colleague">
              A colleague
            </QuestionnaireChoice>
            <QuestionnaireChoice value="search">Search</QuestionnaireChoice>
            <QuestionnaireChoice value="event">An event</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem name="doubt" aria-describedby={hintId}>
          <QuestionnaireTitle>
            What almost stopped you from signing up?
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            Optional. Several lines are fine.
          </QuestionnaireDescription>
          <QuestionnaireInput
            aria-label="What almost stopped you"
            className="h-auto min-h-24"
            render={<textarea rows={4} onKeyDown={keepNewLine} />}
          />
          <p id={hintId} className="text-sm text-muted-foreground">
            Enter adds a line · Ctrl or ⌘ + Enter to finish
          </p>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Send feedback</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <p className="text-sm text-muted-foreground" role="status">
        {submitted}
      </p>
    </div>
  );
}

export { QuestionnaireOpenEnded };
