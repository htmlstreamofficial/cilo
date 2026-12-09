"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperHeading,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  useStepper,
} from "@/components/ui/cilo/stepper/stepper";

type Step = {
  value: string;
  title: string;
  description: string;
  summary: string;
};

const STEPS: Step[] = [
  {
    value: "account",
    title: "Account",
    description: "Email and password",
    summary: "Sign in details for your new account.",
  },
  {
    value: "workspace",
    title: "Workspace",
    description: "Name and address",
    summary: "What your workspace is called and where it lives.",
  },
  {
    value: "team",
    title: "Team",
    description: "Who you work with",
    summary: "Invite the people you work with.",
  },
];

// Next resolves the step first, so the linear policy opens the one after it;
// Complete idles once the last step is resolved.
function VerticalFooter({
  completed,
  onComplete,
}: {
  completed: Record<string, boolean>;
  onComplete: (value: string) => void;
}) {
  const { value, isFirst, isLast, prev, next } = useStepper();

  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" disabled={isFirst} onClick={() => prev()}>
        Back
      </Button>
      <Button
        disabled={isLast && completed[value] === true}
        onClick={() => {
          onComplete(value);
          next();
        }}
      >
        {isLast ? "Complete" : "Next"}
      </Button>
    </div>
  );
}

function VerticalStepper() {
  const [completed, setCompleted] = React.useState<Record<string, boolean>>({});

  return (
    <Stepper
      defaultValue={STEPS[0]!.value}
      orientation="vertical"
      className="flex-col md:flex-row"
    >
      <StepperList className="shrink-0 md:w-56">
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
                <StepperDescription>{step.description}</StepperDescription>
              </span>
            </StepperTrigger>
            {i < STEPS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {STEPS.map((step) => (
          <StepperContent
            key={step.value}
            value={step.value}
            className="flex flex-col gap-1"
          >
            <StepperHeading className="font-medium">
              {step.title}
            </StepperHeading>
            <p className="text-sm text-muted-foreground">{step.summary}</p>
          </StepperContent>
        ))}
        <VerticalFooter
          completed={completed}
          onComplete={(value) =>
            setCompleted((flags) => ({ ...flags, [value]: true }))
          }
        />
      </div>
    </Stepper>
  );
}

export { VerticalStepper };
