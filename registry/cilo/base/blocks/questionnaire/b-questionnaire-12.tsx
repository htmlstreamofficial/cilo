"use client";

import * as React from "react";

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

const items = [
  { name: "task", required: true },
  { name: "review", required: true },
  { name: "delivery", required: true },
] as const;

// An inactive item is hidden, so each item's answers replay their entrance when it shows;
// the title and description stay direct children, as the item's layout expects.
function QuestionnaireAnimated() {
  const [submitted, setSubmitted] = React.useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setSubmitted(
      `Task: ${formData.get("task") ?? "None"} · Review: ${formData.get("review") ?? "None"} · Delivery: ${formData.get("delivery") ?? "None"}`,
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire defaultItem="task" items={items} onSubmit={handleSubmit}>
        <QuestionnaireProgress />
        <QuestionnaireItem name="task" required>
          <QuestionnaireTitle>What should the agent do?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Choose the task for this run.
          </QuestionnaireDescription>
          <div className="flex flex-col gap-4 animate-in duration-300 fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none">
            <QuestionnaireChoices>
              <QuestionnaireChoice value="implement">
                Implement the requested change
              </QuestionnaireChoice>
              <QuestionnaireChoice value="debug">
                Debug the current behavior
              </QuestionnaireChoice>
              <QuestionnaireChoice value="review">
                Review the implementation
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </div>
        </QuestionnaireItem>
        <QuestionnaireItem name="review" required>
          <QuestionnaireTitle>
            How should the work be reviewed?
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            Select the verification depth.
          </QuestionnaireDescription>
          <div className="flex flex-col gap-4 animate-in duration-300 fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none">
            <QuestionnaireChoices>
              <QuestionnaireChoice value="targeted">
                Targeted checks
              </QuestionnaireChoice>
              <QuestionnaireChoice value="complete">
                Complete test suite
              </QuestionnaireChoice>
              <QuestionnaireChoice value="manual">
                Tests and manual QA
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </div>
        </QuestionnaireItem>
        <QuestionnaireItem name="delivery" required>
          <QuestionnaireTitle>
            How should the result be delivered?
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            Choose the final handoff format.
          </QuestionnaireDescription>
          <div className="flex flex-col gap-4 animate-in duration-300 fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none">
            <QuestionnaireChoices>
              <QuestionnaireChoice value="summary">
                Concise summary
              </QuestionnaireChoice>
              <QuestionnaireChoice value="diff">
                Summary and changed files
              </QuestionnaireChoice>
              <QuestionnaireChoice value="handoff">
                Detailed review handoff
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </div>
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Save workflow</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <p className="text-sm text-muted-foreground" role="status">
        {submitted}
      </p>
    </div>
  );
}

export { QuestionnaireAnimated };
