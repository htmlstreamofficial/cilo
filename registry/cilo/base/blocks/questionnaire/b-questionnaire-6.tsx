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
  { name: "detail", required: true },
  { name: "audience", required: true },
] as const;

type ItemName = (typeof items)[number]["name"];
type Errors = Partial<Record<ItemName, string>>;

// A rule across answers: the item gets `invalid`, the message goes into its Error,
// and the controlled `item` jumps back to the answer that has to change.
function QuestionnaireValidation() {
  const [item, setItem] = React.useState<string>("detail");
  const [errors, setErrors] = React.useState<Errors>({});
  const [submitted, setSubmitted] = React.useState<string | null>(null);

  function clearError(name: ItemName) {
    setErrors(({ [name]: _cleared, ...rest }) => rest);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const detail = formData.get("detail");
    const audience = formData.get("audience");

    if (audience === "public" && detail === "summary") {
      setErrors({
        detail: "Public answers need enough context. Choose a complete answer.",
      });
      setItem("detail");
      setSubmitted(null);
      return;
    }

    setErrors({});
    setSubmitted(`Detail: ${detail} · Audience: ${audience}`);
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire
        item={item}
        items={items}
        onItemChange={setItem}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />
        <QuestionnaireItem
          invalid={Boolean(errors.detail)}
          name="detail"
          required
        >
          <QuestionnaireTitle>
            How much detail should the answer include?
          </QuestionnaireTitle>
          <QuestionnaireDescription>
            Choose the response depth.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice
              value="summary"
              onChange={() => clearError("detail")}
            >
              Concise summary
            </QuestionnaireChoice>
            <QuestionnaireChoice
              value="complete"
              onChange={() => clearError("detail")}
            >
              Complete answer
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>{errors.detail}</QuestionnaireError>
        </QuestionnaireItem>
        <QuestionnaireItem
          invalid={Boolean(errors.audience)}
          name="audience"
          required
        >
          <QuestionnaireTitle>Who will read the answer?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Public answers require complete context.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice
              value="team"
              onChange={() => clearError("audience")}
            >
              My team
            </QuestionnaireChoice>
            <QuestionnaireChoice
              value="public"
              onChange={() => clearError("audience")}
            >
              Public audience
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError>{errors.audience}</QuestionnaireError>
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Validate answers</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <p className="text-sm text-muted-foreground" role="status">
        {submitted}
      </p>
    </div>
  );
}

export { QuestionnaireValidation };
