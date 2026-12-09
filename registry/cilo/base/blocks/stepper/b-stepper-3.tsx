"use client";

import * as React from "react";

import { useIsMobile } from "@/hooks/use-mobile";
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
  summary: string;
  optional?: boolean;
};

type Flags = Record<string, boolean>;

const STEPS: Step[] = [
  {
    value: "profile",
    title: "Profile",
    summary: "Add your name and role so teammates know who you are.",
  },
  {
    value: "photo",
    title: "Photo",
    summary: "Upload a photo to show beside your name. You can add it later.",
    optional: true,
  },
  {
    value: "team",
    title: "Team",
    summary: "Invite the people you work with.",
  },
];

// Skip resolves the optional step as skipped; Next or Complete resolves the current one as completed.
function OptionalStepFooter({
  completed,
  onComplete,
  onSkip,
}: {
  completed: Flags;
  onComplete: (value: string) => void;
  onSkip: (value: string) => void;
}) {
  const { value, steps, index, isFirst, isLast, prev, next } = useStepper();

  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" disabled={isFirst} onClick={() => prev()}>
        Back
      </Button>
      {steps[index]?.optional ? (
        <Button
          variant="ghost"
          onClick={() => {
            onSkip(value);
            next();
          }}
        >
          Skip
        </Button>
      ) : null}
      <Button
        disabled={isLast && completed[value]}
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

function OptionalStepStepper() {
  const isMobile = useIsMobile();
  const [completed, setCompleted] = React.useState<Flags>({});
  const [skipped, setSkipped] = React.useState<Flags>({});

  return (
    <Stepper
      defaultValue={STEPS[0]!.value}
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
    >
      <StepperList>
        {STEPS.map((step, i) => (
          <StepperItem
            key={step.value}
            value={step.value}
            completed={completed[step.value]}
            skipped={skipped[step.value]}
            optional={step.optional}
          >
            <StepperTrigger>
              <StepperIndicator />
              <span className="flex flex-col">
                <StepperTitle>{step.title}</StepperTitle>
                {step.optional ? (
                  <StepperDescription>Optional</StepperDescription>
                ) : null}
              </span>
            </StepperTrigger>
            {i < STEPS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      <div className="flex flex-col gap-4">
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
        <OptionalStepFooter
          completed={completed}
          onComplete={(value) => {
            setCompleted((flags) => ({ ...flags, [value]: true }));
            setSkipped((flags) => ({ ...flags, [value]: false }));
          }}
          onSkip={(value) => {
            setSkipped((flags) => ({ ...flags, [value]: true }));
            setCompleted((flags) => ({ ...flags, [value]: false }));
          }}
        />
      </div>
    </Stepper>
  );
}

export { OptionalStepStepper };
