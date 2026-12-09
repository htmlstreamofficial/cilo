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

const questions = [
  {
    name: "deploys",
    required: true,
    prompt: "How often do you deploy?",
    choices: [
      { value: "daily", label: "Several times a day" },
      { value: "weekly", label: "Weekly" },
      { value: "monthly", label: "Monthly or less" },
    ],
  },
  {
    name: "rollback",
    required: true,
    prompt: "How do you undo a bad release?",
    choices: [
      { value: "revert", label: "Revert and redeploy" },
      { value: "flags", label: "Turn off a feature flag" },
      { value: "manual", label: "Fix it by hand" },
    ],
  },
  {
    name: "alerts",
    required: true,
    prompt: "Where should alerts go?",
    choices: [
      { value: "chat", label: "Team chat" },
      { value: "email", label: "Email" },
      { value: "pager", label: "On-call pager" },
    ],
  },
] as const;

// Picking with a click, a tap, Space or a shortcut moves on; arrow keys only
// browse, so a person can look at every answer before choosing one.
function QuestionnaireAutoAdvance() {
  const [item, setItem] = React.useState<string>("deploys");
  const [submitted, setSubmitted] = React.useState<string | null>(null);
  const browsing = React.useRef(false);

  function advanceFrom(index: number) {
    const next = questions[index + 1];
    if (!browsing.current && next) setItem(next.name);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setSubmitted(
      questions.map(({ name }) => `${name}: ${formData.get(name)}`).join(" · "),
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire
        item={item}
        items={questions}
        shortcuts="letters"
        onItemChange={setItem}
        onKeyDownCapture={(event) => {
          browsing.current = event.key.startsWith("Arrow");
        }}
        onPointerDownCapture={() => {
          browsing.current = false;
        }}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />
        {questions.map((question, index) => (
          <QuestionnaireItem
            key={question.name}
            name={question.name}
            required={question.required}
          >
            <QuestionnaireTitle>{question.prompt}</QuestionnaireTitle>
            <QuestionnaireDescription>
              {index < questions.length - 1
                ? "Picking an answer moves to the next question."
                : "Last question: pick an answer, then submit."}
            </QuestionnaireDescription>
            <QuestionnaireChoices>
              {question.choices.map((choice) => (
                <QuestionnaireChoice
                  key={choice.value}
                  value={choice.value}
                  onChange={() => advanceFrom(index)}
                >
                  {choice.label}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
        ))}
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Submit</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <p className="text-sm text-muted-foreground" role="status">
        {submitted}
      </p>
    </div>
  );
}

export { QuestionnaireAutoAdvance };
