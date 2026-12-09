"use client";

import * as React from "react";

import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import {
  Stepper,
  StepperContent,
  StepperHeading,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  useStepper,
} from "@/components/ui/cilo/stepper/stepper";
import {
  StepperOverview,
  StepperOverviewContent,
  StepperOverviewTrigger,
} from "@/components/ui/cilo/stepper/stepper-overview";

type Step = {
  value: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    value: "shipping",
    title: "Shipping",
    description: "Where the order goes and how fast.",
  },
  {
    value: "payment",
    title: "Payment",
    description: "The card or account that pays for it.",
  },
  {
    value: "gift-note",
    title: "Gift note",
    description: "A short message printed on the packing slip.",
  },
  {
    value: "review",
    title: "Review",
    description: "Everything above, checked before you place the order.",
  },
];

function CurrentTitle() {
  const { value } = useStepper();

  return STEPS.find((step) => step.value === value)?.title ?? null;
}

function StepFooter({ onComplete }: { onComplete: (value: string) => void }) {
  const { value, isFirst, isLast, prev, next } = useStepper();

  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" disabled={isFirst} onClick={() => prev()}>
        Back
      </Button>
      <Button
        disabled={isLast}
        onClick={() => {
          onComplete(value);
          next();
        }}
      >
        Next
      </Button>
    </div>
  );
}

function CompactStepper() {
  const [completed, setCompleted] = React.useState<Record<string, boolean>>({});
  const [open, setOpen] = React.useState(false);
  // A closed panel stays [hidden], which md:block cannot override: wide screens hold it open.
  const isMobile = useIsMobile();

  return (
    <Stepper
      defaultValue={STEPS[0]!.value}
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
    >
      <StepperOverview open={isMobile ? open : true} onOpenChange={setOpen}>
        <StepperOverviewTrigger className="md:hidden">
          <CurrentTitle />
        </StepperOverviewTrigger>
        <StepperOverviewContent>
          <StepperList>
            {STEPS.map((step, i) => (
              <StepperItem
                key={step.value}
                value={step.value}
                completed={completed[step.value]}
              >
                <StepperTrigger>
                  <StepperIndicator />
                  <StepperTitle>{step.title}</StepperTitle>
                </StepperTrigger>
                {!isMobile && i < STEPS.length - 1 ? (
                  <StepperSeparator />
                ) : null}
              </StepperItem>
            ))}
          </StepperList>
        </StepperOverviewContent>
      </StepperOverview>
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
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </StepperContent>
        ))}
        <StepFooter
          onComplete={(value) =>
            setCompleted((flags) => ({ ...flags, [value]: true }))
          }
        />
      </div>
    </Stepper>
  );
}

export { CompactStepper };
