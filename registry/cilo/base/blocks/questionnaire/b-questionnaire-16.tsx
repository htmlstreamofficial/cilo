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
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

type ItemStatus = Parameters<
  NonNullable<React.ComponentProps<typeof QuestionnaireItem>["onStatusChange"]>
>[0];

const questions = [
  {
    name: "size",
    title: "Team size",
    prompt: "How many people will use the workspace?",
    required: true,
    choices: [
      { value: "small", label: "1–5 people" },
      { value: "medium", label: "6–20 people" },
      { value: "large", label: "More than 20" },
    ],
  },
  {
    name: "tools",
    title: "Tools you use",
    prompt: "Which tools should we connect first?",
    required: false,
    choices: [
      { value: "calendar", label: "Calendar" },
      { value: "chat", label: "Team chat" },
      { value: "storage", label: "File storage" },
    ],
  },
  {
    name: "start",
    title: "Start date",
    prompt: "When do you want to start?",
    required: true,
    choices: [
      { value: "now", label: "This week" },
      { value: "month", label: "This month" },
      { value: "later", label: "Next quarter" },
    ],
  },
] as const;

type Name = (typeof questions)[number]["name"];

function answerOf(name: Name, formData: FormData, status: ItemStatus) {
  if (status === "skipped") return "Skipped";
  const question = questions.find((entry) => entry.name === name);
  const values = formData.getAll(name);

  return question?.choices
    .filter((choice) => values.includes(choice.value))
    .map((choice) => choice.label)
    .join(", ");
}

// Submitting the last question opens the review; Change edits one answer and
// Back to review submits again, so every required answer is checked on the way.
function QuestionnaireReview() {
  const formRef = React.useRef<HTMLFormElement>(null);
  const headingRef = React.useRef<HTMLHeadingElement>(null);
  const [item, setItem] = React.useState<string>("size");
  const [statuses, setStatuses] = React.useState<Record<string, ItemStatus>>(
    {},
  );
  const [review, setReview] = React.useState<Record<string, string> | null>(
    null,
  );
  const [editing, setEditing] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setReview(
      Object.fromEntries(
        questions.map(({ name }) => [
          name,
          answerOf(name, formData, statuses[name] ?? "unanswered") ?? "",
        ]),
      ),
    );
    setEditing(false);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  // The item may already be the active one, so focus it here rather than rely on navigation.
  function change(name: Name) {
    setReview(null);
    setEditing(true);
    setItem(name);
    requestAnimationFrame(() =>
      formRef.current
        ?.querySelector<HTMLElement>("fieldset[data-active]")
        ?.focus(),
    );
  }

  function send() {
    setSent(true);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <div hidden={review !== null} className="flex flex-col gap-4">
        <Questionnaire
          ref={formRef}
          item={item}
          items={questions}
          onItemChange={setItem}
          onSubmit={handleSubmit}
        >
          <QuestionnaireProgress />
          {questions.map((question) => (
            <QuestionnaireItem
              key={question.name}
              multiple={question.name === "tools"}
              name={question.name}
              required={question.required}
              onStatusChange={(status) =>
                setStatuses((current) => ({
                  ...current,
                  [question.name]: status,
                }))
              }
            >
              <QuestionnaireTitle>{question.prompt}</QuestionnaireTitle>
              {question.required ? null : (
                <QuestionnaireDescription>
                  Optional. Select all that apply, or skip.
                </QuestionnaireDescription>
              )}
              <QuestionnaireChoices>
                {question.choices.map((choice) => (
                  <QuestionnaireChoice key={choice.value} value={choice.value}>
                    {choice.label}
                  </QuestionnaireChoice>
                ))}
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>
          ))}
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip />
            <QuestionnaireNext>Next</QuestionnaireNext>
            <QuestionnaireSubmit>Review answers</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
        {editing && (
          <Button
            type="button"
            variant="outline"
            className="self-end"
            onClick={() => formRef.current?.requestSubmit()}
          >
            Back to review
          </Button>
        )}
      </div>
      {review && (
        <section className="flex flex-col gap-4">
          <h3 ref={headingRef} tabIndex={-1} className="text-base font-medium">
            {sent ? "Answers sent" : "Check your answers"}
          </h3>
          <dl className="flex flex-col divide-y text-sm">
            {questions.map((question) => (
              <div
                key={question.name}
                className="flex items-center justify-between gap-4 py-2"
              >
                <div className="flex min-w-0 flex-col">
                  <dt className="text-muted-foreground">{question.title}</dt>
                  <dd>{review[question.name]}</dd>
                </div>
                {sent ? null : (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={`Change ${question.title}`}
                    onClick={() => change(question.name)}
                  >
                    Change
                  </Button>
                )}
              </div>
            ))}
          </dl>
          {sent ? null : (
            <Button type="button" className="self-end" onClick={send}>
              Send answers
            </Button>
          )}
        </section>
      )}
    </div>
  );
}

export { QuestionnaireReview };
