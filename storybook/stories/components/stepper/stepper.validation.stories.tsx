import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperDone,
  StepperHeading,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  useStepper,
} from "@/components/ui/cilo/stepper/stepper";

type Flags = Record<string, boolean>;

interface Step {
  value: string;
  title: string;
  field: string;
  error: string;
}

const STEPS: Step[] = [
  {
    value: "account",
    title: "Account",
    field: "Work email",
    error: "This email is already taken",
  },
  {
    value: "profile",
    title: "Profile",
    field: "Display name",
    error: "Use at least three characters",
  },
  {
    value: "confirm",
    title: "Confirm",
    field: "Invite code",
    error: "The code has expired",
  },
];

const CHECK_DELAY = 1200;

// The summary mounts with the first failure, so a focus asked for before it waits for its node.
function useSummaryFocus() {
  const node = React.useRef<HTMLDivElement | null>(null);
  const wanted = React.useRef(false);
  const ref = React.useCallback((element: HTMLDivElement | null) => {
    node.current = element;
    if (element && wanted.current) {
      wanted.current = false;
      element.focus();
    }
  }, []);
  const focus = React.useCallback(() => {
    if (node.current) node.current.focus();
    else wanted.current = true;
  }, []);

  return { ref, focus };
}

function wait() {
  return new Promise((resolve) => setTimeout(resolve, CHECK_DELAY));
}

function stepTitle(value: string) {
  return STEPS.find((step) => step.value === value)?.title ?? value;
}

function StepItems({
  completed,
  invalid,
  pendingStep = null,
}: {
  completed: Flags;
  invalid: Flags;
  pendingStep?: string | null;
}) {
  return STEPS.map((step, i) => (
    <StepperItem
      key={step.value}
      value={step.value}
      completed={completed[step.value]}
      invalid={invalid[step.value]}
    >
      <StepperTrigger>
        <StepperIndicator>
          {pendingStep === step.value ? <Spinner /> : undefined}
        </StepperIndicator>
        <span className="flex flex-col">
          <StepperTitle>{step.title}</StepperTitle>
          {invalid[step.value] ? (
            <StepperDescription variant="status">
              {step.error}
            </StepperDescription>
          ) : null}
        </span>
      </StepperTrigger>
      {i < STEPS.length - 1 ? <StepperSeparator /> : null}
    </StepperItem>
  ));
}

function StepPanels({
  draft,
  onDraft,
}: {
  draft: Record<string, string>;
  onDraft: (value: string, text: string) => void;
}) {
  return STEPS.map((step) => (
    <StepperContent key={step.value} value={step.value} keepMounted>
      <div className="flex flex-col gap-3 rounded-lg border p-4">
        <StepperHeading className="text-base font-medium">
          {step.title}
        </StepperHeading>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`check-${step.value}`}>{step.field}</Label>
          <Input
            id={`check-${step.value}`}
            value={draft[step.value] ?? ""}
            onChange={(event) => onDraft(step.value, event.target.value)}
          />
        </div>
      </div>
    </StepperContent>
  ));
}

function ErrorSummary({
  ref,
  invalid,
}: {
  ref: React.Ref<HTMLDivElement>;
  invalid: Flags;
}) {
  const { setValue } = useStepper();
  const failed = STEPS.filter((step) => invalid[step.value]);
  if (failed.length === 0) return null;

  return (
    <Alert ref={ref} tabIndex={-1} variant="destructive">
      <IconPlaceholder
        lucide="CircleAlertIcon"
        tabler="IconAlertCircle"
        hugeicons="AlertCircleIcon"
        phosphor="WarningCircleIcon"
        remixicon="RiErrorWarningLine"
      />
      <AlertTitle>Some steps need attention</AlertTitle>
      <AlertDescription>
        <ul>
          {failed.map((step) => (
            <li key={step.value}>
              <Button
                variant="link"
                className="h-auto p-0"
                onClick={() => setValue(step.value)}
              >
                {step.title}: {step.error}
              </Button>
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
}

// The block's Next: checks the step, keeps the outcome even when stale, and advances
// only when nothing moved or changed meanwhile.
function CheckedFooter({
  completed,
  invalid,
  draftRevision,
  moveRevision,
  focusSummary,
  onPending,
  onResult,
}: {
  completed: Flags;
  invalid: Flags;
  draftRevision: React.RefObject<number>;
  moveRevision: React.RefObject<number>;
  focusSummary: () => void;
  onPending: (value: string | null) => void;
  onResult: (value: string, ok: boolean) => void;
}) {
  const [isPending, startTransition] = React.useTransition();
  const attempts = React.useRef(0);
  const { value, index, count, isFirst, isLast, prev, next } = useStepper();

  function onNext() {
    if (isPending) return;
    const step = value;
    const draftTicket = draftRevision.current;
    const moveTicket = moveRevision.current;
    onPending(step);
    startTransition(async () => {
      await wait();
      // Alternates: the first check of each run fails, the next one passes.
      const ok = attempts.current++ % 2 === 1;
      startTransition(() => {
        onPending(null);
        if (draftTicket !== draftRevision.current) return;
        onResult(step, ok);
        if (moveTicket !== moveRevision.current) return;
        if (!ok) return focusSummary();
        if (!isLast) next();
      });
    });
  }

  return (
    <div className="flex items-center justify-between gap-2">
      <p role="status" className="text-sm text-muted-foreground">
        {isPending
          ? "Checking…"
          : count > 0 && index >= 0
            ? `Step ${index + 1} of ${count}${
                completed[value] && !invalid[value] ? ", checked" : ""
              }`
            : null}
      </p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => prev()} disabled={isFirst}>
          Back
        </Button>
        <Button onClick={onNext} disabled={isPending}>
          {isPending ? "Checking…" : isLast ? "Check" : "Continue"}
        </Button>
      </div>
    </div>
  );
}

function AsyncValidation() {
  const [completed, setCompleted] = React.useState<Flags>({ account: true });
  const [invalid, setInvalid] = React.useState<Flags>({ profile: true });
  const [pendingStep, setPendingStep] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState<Record<string, string>>({
    account: "ada@example.com",
    profile: "A",
  });
  const draftRevision = React.useRef(0);
  const moveRevision = React.useRef(0);
  const summary = useSummaryFocus();

  return (
    <Stepper
      defaultValue="profile"
      onValueChange={() => {
        moveRevision.current++;
      }}
    >
      <StepperList>
        <StepItems
          completed={completed}
          invalid={invalid}
          pendingStep={pendingStep}
        />
      </StepperList>
      <ErrorSummary ref={summary.ref} invalid={invalid} />
      <StepPanels
        draft={draft}
        onDraft={(value, text) => {
          draftRevision.current++;
          setDraft((d) => ({ ...d, [value]: text }));
        }}
      />
      <CheckedFooter
        completed={completed}
        invalid={invalid}
        draftRevision={draftRevision}
        moveRevision={moveRevision}
        focusSummary={summary.focus}
        onPending={setPendingStep}
        onResult={(value, ok) => {
          setInvalid((flags) => ({ ...flags, [value]: !ok }));
          if (ok) setCompleted((flags) => ({ ...flags, [value]: true }));
        }}
      />
    </Stepper>
  );
}

function FinishFooter({
  focusSummary,
  onFailure,
  onDone,
  onComplete,
}: {
  focusSummary: () => void;
  onFailure: (invalid: Flags) => void;
  onDone: () => void;
  onComplete: (value: string) => void;
}) {
  const [isPending, startTransition] = React.useTransition();
  const attempts = React.useRef(0);
  const { value, isFirst, isLast, prev, next, setValue } = useStepper();

  function onFinish() {
    if (isPending) return;
    startTransition(async () => {
      await wait();
      // The first submit is refused for the account step, the next one goes through.
      const ok = attempts.current++ > 0;
      startTransition(() => {
        if (!ok) {
          onFailure({ account: true });
          setValue("account", { focus: false });
          focusSummary();
          return;
        }
        onFailure({});
        onDone();
      });
    });
  }

  return (
    <div className="flex justify-end gap-2">
      <p role="status" className="sr-only">
        {isPending ? "Submitting…" : ""}
      </p>
      <Button variant="outline" onClick={() => prev()} disabled={isFirst}>
        Back
      </Button>
      {isLast ? (
        <Button onClick={onFinish} disabled={isPending}>
          {isPending ? "Submitting…" : "Finish"}
        </Button>
      ) : (
        <Button
          onClick={() => {
            onComplete(value);
            next();
          }}
        >
          Continue
        </Button>
      )}
    </div>
  );
}

function FinishFailure() {
  const [completed, setCompleted] = React.useState<Flags>({
    account: true,
    profile: true,
  });
  const [invalid, setInvalid] = React.useState<Flags>({});
  const [done, setDone] = React.useState(false);
  const [draft, setDraft] = React.useState<Record<string, string>>({
    account: "ada@example.com",
    profile: "Ada",
    confirm: "WELCOME",
  });
  const summary = useSummaryFocus();

  return (
    <Stepper defaultValue="confirm" done={done}>
      <StepperList>
        <StepItems completed={completed} invalid={invalid} />
      </StepperList>
      {done ? null : (
        <>
          <ErrorSummary ref={summary.ref} invalid={invalid} />
          <StepPanels
            draft={draft}
            onDraft={(value, text) =>
              setDraft((d) => ({ ...d, [value]: text }))
            }
          />
          <FinishFooter
            focusSummary={summary.focus}
            onFailure={setInvalid}
            onDone={() => setDone(true)}
            onComplete={(value) =>
              setCompleted((flags) => ({ ...flags, [value]: true }))
            }
          />
        </>
      )}
      <StepperDone>
        <div className="rounded-lg border p-4">
          <StepperHeading className="text-base font-medium">
            Welcome aboard, {draft.profile || stepTitle("profile")}
          </StepperHeading>
        </div>
      </StepperDone>
    </Stepper>
  );
}

const meta: Meta = {
  title: "Components/Stepper/Validation",
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  name: "Async Validation",
  render: () => <AsyncValidation />,
};

export const FinishFailureSteps: Story = {
  name: "Finish Failure",
  render: () => <FinishFailure />,
};
