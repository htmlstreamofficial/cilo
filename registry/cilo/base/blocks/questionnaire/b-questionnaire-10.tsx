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

type ItemStatus = Parameters<
  NonNullable<React.ComponentProps<typeof QuestionnaireItem>["onStatusChange"]>
>[0];

const items = [
  { name: "permission", required: true },
  { name: "verification", required: true },
] as const;

type ItemName = (typeof items)[number]["name"];

// Each item reports its status; Next and Submit stay disabled while the current one is unanswered.
function QuestionnaireNavigationState() {
  const [item, setItem] = React.useState<ItemName>("permission");
  const [statuses, setStatuses] = React.useState<Record<ItemName, ItemStatus>>({
    permission: "unanswered",
    verification: "unanswered",
  });
  const [submitted, setSubmitted] = React.useState<string | null>(null);
  const unanswered = statuses[item] === "unanswered";

  function setStatus(name: ItemName, status: ItemStatus) {
    setStatuses((current) => ({ ...current, [name]: status }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setSubmitted(
      `Permission: ${formData.get("permission") ?? "None"} · Verification: ${formData.get("verification") ?? "None"}`,
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire
        item={item}
        items={items}
        onItemChange={(nextItem) => setItem(nextItem as ItemName)}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />
        <QuestionnaireItem
          name="permission"
          required
          onStatusChange={(status) => setStatus("permission", status)}
        >
          <QuestionnaireTitle>What may the agent modify?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Next is intentionally disabled until an answer is selected.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="files">
              Project files
            </QuestionnaireChoice>
            <QuestionnaireChoice value="tests">
              Project files and tests
            </QuestionnaireChoice>
            <QuestionnaireChoice value="config">
              Files, tests, and configuration
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireItem
          name="verification"
          required
          onStatusChange={(status) => setStatus("verification", status)}
        >
          <QuestionnaireTitle>
            What must pass before completion?
          </QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="tests">Tests</QuestionnaireChoice>
            <QuestionnaireChoice value="types">
              Tests and types
            </QuestionnaireChoice>
            <QuestionnaireChoice value="all">
              Tests, types, and visual QA
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext disabled={unanswered} variant="secondary">
            Next
          </QuestionnaireNext>
          <QuestionnaireSubmit disabled={unanswered}>
            Save permissions
          </QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <p className="text-sm text-muted-foreground" role="status">
        {submitted}
      </p>
    </div>
  );
}

export { QuestionnaireNavigationState };
