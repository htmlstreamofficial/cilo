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

type Account = "personal" | "company";

const paths = {
  personal: [
    {
      name: "goal",
      title: "Main goal",
      prompt: "What will you use it for first?",
      choices: [
        { value: "notes", label: "Personal notes" },
        { value: "projects", label: "Side projects" },
      ],
    },
  ],
  company: [
    {
      name: "size",
      title: "Team size",
      prompt: "How large is your team?",
      choices: [
        { value: "small", label: "Up to 10 people" },
        { value: "large", label: "More than 10 people" },
      ],
    },
    {
      name: "billing",
      title: "Billing contact",
      prompt: "Who receives the invoices?",
      choices: [
        { value: "me", label: "I do" },
        { value: "finance", label: "Our finance team" },
      ],
    },
  ],
} as const;

function titlesOf(account: Account) {
  return paths[account].map((question) => question.title).join(" and ");
}

// The first answer switches between two follow-up paths: the total changes, the
// status line names what was added or removed, and dropped answers are cleared.
function QuestionnaireBranchingPath() {
  const [account, setAccount] = React.useState<Account | null>(null);
  const [answered, setAnswered] = React.useState<Record<string, boolean>>({});
  const [generation, setGeneration] = React.useState(0);
  const [status, setStatus] = React.useState("");
  const items = React.useMemo(
    () => [
      { name: "account", required: true },
      ...(["personal", "company"] as const).flatMap((path) =>
        paths[path].map(({ name }) => ({
          disabled: account !== path,
          name,
          required: true,
        })),
      ),
      { name: "start", required: true },
    ],
    [account],
  );

  function choose(next: Account) {
    if (next === account) return;
    const dropped = account ? paths[account] : [];
    const cleared = dropped.filter(({ name }) => answered[name]);

    // A new key remounts the dropped path's items, so their drafts are gone.
    setGeneration((current) => current + 1);
    setAnswered({});
    setAccount(next);
    setStatus(
      [
        `Added: ${titlesOf(next)}.`,
        account ? `Removed: ${titlesOf(account)}.` : "",
        cleared.length ? "Its answers were cleared." : "",
      ]
        .filter(Boolean)
        .join(" "),
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const followUps = account
      ? paths[account]
          .map(({ name, title }) => `${title}: ${formData.get(name)}`)
          .join(" · ")
      : "";

    setStatus(
      `Saved. Account: ${account} · ${followUps} · Start: ${formData.get("start")}`,
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      <Questionnaire
        defaultItem="account"
        items={items}
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />
        <QuestionnaireItem name="account" required>
          <QuestionnaireTitle>Who is this account for?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Your answer decides the next questions.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice
              checked={account === "personal"}
              value="personal"
              onChange={() => choose("personal")}
            >
              Just me
            </QuestionnaireChoice>
            <QuestionnaireChoice
              checked={account === "company"}
              value="company"
              onChange={() => choose("company")}
            >
              My company
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        {(["personal", "company"] as const).flatMap((path) =>
          paths[path].map((question) => (
            <QuestionnaireItem
              key={`${question.name}-${generation}`}
              disabled={account !== path}
              name={question.name}
              required
              onStatusChange={(next) =>
                setAnswered((current) => ({
                  ...current,
                  [question.name]: next === "answered",
                }))
              }
            >
              <QuestionnaireTitle>{question.prompt}</QuestionnaireTitle>
              <QuestionnaireChoices>
                {question.choices.map((choice) => (
                  <QuestionnaireChoice key={choice.value} value={choice.value}>
                    {choice.label}
                  </QuestionnaireChoice>
                ))}
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>
          )),
        )}
        <QuestionnaireItem name="start" required>
          <QuestionnaireTitle>When do you want to start?</QuestionnaireTitle>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="today">Today</QuestionnaireChoice>
            <QuestionnaireChoice value="later">
              Later this month
            </QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireNext>Next</QuestionnaireNext>
          <QuestionnaireSubmit>Create account</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
      <p className="text-sm text-muted-foreground" role="status">
        {status}
      </p>
    </div>
  );
}

export { QuestionnaireBranchingPath };
