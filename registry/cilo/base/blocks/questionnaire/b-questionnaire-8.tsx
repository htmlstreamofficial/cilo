"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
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
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

const items = [
  { name: "change", required: true },
  { name: "verification", required: true },
  { name: "notes" },
] as const;

// A saved draft: default answers restore it, `defaultItem` resumes where it stopped,
// and a reset button brings the saved answers back.
function QuestionnaireResume() {
  const [submitted, setSubmitted] = React.useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const verification = formData.getAll("verification").join(", ") || "None";

    setSubmitted(
      `Migration: ${formData.get("change") ?? "None"} · Verification: ${verification} · Notes: ${formData.get("notes") || "None"}`,
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire
        defaultItem="verification"
        items={items}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />
        <QuestionnaireItem name="change" required>
          <QuestionnaireTitle>
            What kind of migration is this?
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            This answer was saved during the previous session.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="incremental" defaultChecked>
              Incremental migration
            </QuestionnaireChoice>
            <QuestionnaireChoice value="cutover">
              Single cutover
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem name="verification" multiple required>
          <QuestionnaireTitle>
            How should the migration be verified?
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            These checks were selected during the previous session.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tests" defaultChecked>
              Run migration tests
            </QuestionnaireChoice>
            <QuestionnaireChoice value="typecheck" defaultChecked>
              Run the typecheck
            </QuestionnaireChoice>
            <QuestionnaireChoice value="manual">
              Perform a manual smoke test
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem name="notes">
          <QuestionnaireTitle>
            Anything else the agent should remember?
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            This note was saved with the draft.
          </QuestionnaireDescription>
          <QuestionnaireInput
            aria-label="Saved migration note"
            defaultValue="Keep the existing public API stable."
          />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <Button type="reset" variant="outline">
            Reset changes
          </Button>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Update draft</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <p className="text-sm text-muted-foreground" role="status">
        {submitted}
      </p>
    </div>
  );
}

export { QuestionnaireResume };
