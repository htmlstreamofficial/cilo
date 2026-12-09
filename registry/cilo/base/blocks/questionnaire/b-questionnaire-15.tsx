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
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

const steps = [
  {
    name: "supplier",
    title: "Supplier",
    description: "Both suppliers have every line in stock.",
    choices: [
      { value: "northwind", label: "Northwind" },
      { value: "contoso", label: "Contoso" },
    ],
  },
  {
    name: "window",
    title: "Delivery window",
    description: "The goods are needed on site before Thursday.",
    choices: [
      { value: "tue", label: "Tuesday morning" },
      { value: "wed", label: "Wednesday morning" },
    ],
  },
] as const;

const items = [
  { name: "supplier", required: true },
  { name: "window", required: true },
  { name: "send", required: true },
] as const;

type StepName = (typeof items)[number]["name"];

function labelOf(name: string, value: FormDataEntryValue | undefined | null) {
  return steps
    .find((step) => step.name === name)
    ?.choices.find((choice) => choice.value === value)?.label;
}

// Answered steps collapse to lines around the live one; each line jumps to its step.
function QuestionnaireApprovalSteps() {
  const [item, setItem] = React.useState<StepName>("supplier");
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [sent, setSent] = React.useState<{
    supplier?: string;
    window?: string;
  } | null>(null);
  const sentRef = React.useRef<HTMLHeadingElement>(null);
  const live = items.findIndex((entry) => entry.name === item);

  // Every answered step but the live one stays a line, above or below it in step order.
  function stepLines(lines: readonly (typeof steps)[number][]) {
    if (lines.length === 0) return null;

    return (
      <ol className="flex flex-col">
        {lines.map((step) => {
          const answer =
            labelOf(step.name, answers[step.name]) ?? "Not answered";

          return (
            <li key={step.name}>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="-ms-2.5"
                aria-label={`Change ${step.title}: ${answer}`}
                onClick={() => setItem(step.name)}
              >
                <span className="text-muted-foreground">{step.title}</span>
                <span aria-hidden="true" className="text-muted-foreground">
                  ·
                </span>
                {answer}
              </Button>
            </li>
          );
        })}
      </ol>
    );
  }

  // The order is irreversible, so approving ends the flow: the questions give
  // way to what was sent and focus moves to its heading.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setSent({
      supplier: labelOf("supplier", formData.get("supplier")),
      window: labelOf("window", formData.get("window")),
    });
    requestAnimationFrame(() => sentRef.current?.focus());
  }

  if (sent) {
    return (
      <div className="mx-auto flex w-full max-w-md flex-col gap-2 text-sm">
        <h3 ref={sentRef} tabIndex={-1} className="text-base font-medium">
          Purchase order sent
        </h3>
        <p>
          <span className="text-muted-foreground">Supplier · </span>
          {sent.supplier}
        </p>
        <p>
          <span className="text-muted-foreground">Delivery window · </span>
          {sent.window}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire
        item={item}
        items={items}
        onItemChange={(next) => setItem(next as StepName)}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />
        {stepLines(steps.slice(0, live))}
        {steps.map((step) => (
          <QuestionnaireItem key={step.name} name={step.name} required>
            <QuestionnaireTitle>{step.title}</QuestionnaireTitle>
            <QuestionnaireDescription>
              {step.description}
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              {step.choices.map((choice) => (
                <QuestionnaireChoice
                  key={choice.value}
                  value={choice.value}
                  onChange={() =>
                    setAnswers((current) => ({
                      ...current,
                      [step.name]: choice.value,
                    }))
                  }
                >
                  {choice.label}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
        ))}
        <QuestionnaireItem name="send" multiple required>
          <QuestionnaireTitle>Send the purchase order</QuestionnaireTitle>
          <QuestionnaireDescription>
            <span className="font-medium text-destructive">
              Cannot be undone:
            </span>{" "}
            the order goes to the supplier as soon as you approve.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="confirmed">
              I have checked the order
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        {stepLines(steps.slice(live + 1).filter((step) => answers[step.name]))}
        <QuestionnaireActions>
          <QuestionnaireNext>Continue</QuestionnaireNext>
          <QuestionnaireSubmit>Approve</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </div>
  );
}

export { QuestionnaireApprovalSteps };
