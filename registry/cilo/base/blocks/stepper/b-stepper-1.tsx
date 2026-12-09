"use client";

import * as React from "react";

import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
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
  useStepperItem,
} from "@/components/ui/cilo/stepper/stepper";

type Step = {
  value: string;
  title: string;
  summary: string;
};

const STEPS: Step[] = [
  {
    value: "shipping",
    title: "Shipping",
    summary: "Where the order is delivered.",
  },
  { value: "payment", title: "Payment", summary: "How you pay for it." },
  {
    value: "review",
    title: "Review",
    summary: "Check the order and place it.",
  },
];

// Shown only while the step is locked and the order is open; the core
// links it to the trigger as its description.
function LockReason({ previous }: { previous: string }) {
  const { done } = useStepper();
  const { reachable } = useStepperItem();
  if (done || reachable !== false) return null;

  return <StepperDescription>Complete {previous} first</StepperDescription>;
}

function CheckoutFooter({
  onComplete,
  onFinish,
}: {
  onComplete: (value: string) => void;
  onFinish: () => void;
}) {
  const { value, isFirst, isLast, prev, next } = useStepper();

  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" disabled={isFirst} onClick={() => prev()}>
        Back
      </Button>
      <Button
        onClick={() => {
          onComplete(value);
          if (isLast) onFinish();
          else next();
        }}
      >
        {isLast ? "Finish" : "Next"}
      </Button>
    </div>
  );
}

function StartOver({ onReset }: { onReset: () => void }) {
  const { setValue } = useStepper();

  return (
    <Button
      variant="outline"
      onClick={() => {
        onReset();
        setValue(STEPS[0]!.value);
      }}
    >
      Start over
    </Button>
  );
}

function CheckoutStepper() {
  const isMobile = useIsMobile();
  const [completed, setCompleted] = React.useState<Record<string, boolean>>({});
  const [done, setDone] = React.useState(false);

  return (
    <Stepper
      defaultValue={STEPS[0]!.value}
      orientation={isMobile ? "vertical" : "horizontal"}
      done={done}
      className="flex-col"
    >
      <StepperList>
        {STEPS.map((step, i) => (
          <StepperItem
            key={step.value}
            value={step.value}
            completed={completed[step.value]}
          >
            <StepperTrigger>
              <StepperIndicator />
              <span className="flex flex-col">
                <StepperTitle>{step.title}</StepperTitle>
                {i > 0 ? <LockReason previous={STEPS[i - 1]!.title} /> : null}
              </span>
            </StepperTrigger>
            {i < STEPS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      {STEPS.map((step) => (
        <StepperContent
          key={step.value}
          value={step.value}
          className="flex flex-col gap-1"
        >
          <StepperHeading className="font-medium">{step.title}</StepperHeading>
          <p className="text-sm text-muted-foreground">{step.summary}</p>
        </StepperContent>
      ))}
      {done ? null : (
        <CheckoutFooter
          onComplete={(value) =>
            setCompleted((flags) => ({ ...flags, [value]: true }))
          }
          onFinish={() => setDone(true)}
        />
      )}
      <StepperDone className="flex flex-col items-start gap-3">
        <StepperHeading className="font-medium">Order placed</StepperHeading>
        <p className="text-sm text-muted-foreground">
          A confirmation is on its way to your inbox.
        </p>
        <StartOver
          onReset={() => {
            setCompleted({});
            setDone(false);
          }}
        />
      </StepperDone>
    </Stepper>
  );
}

export { CheckoutStepper };
