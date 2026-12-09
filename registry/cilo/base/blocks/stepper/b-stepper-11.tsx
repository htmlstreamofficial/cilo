"use client";

import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/cilo/stepper/stepper";

type Stage = {
  value: string;
  title: string;
};

const STAGES: Stage[] = [
  { value: "submitted", title: "Submitted" },
  { value: "review", title: "In review" },
  { value: "verified", title: "Verified" },
];

const CURRENT = "review";

const NOTE =
  "We'll email you when your account is verified, usually within 2 business days.";

function CenteredStepper() {
  const currentIndex = STAGES.findIndex((stage) => stage.value === CURRENT);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <Stepper
        defaultValue={CURRENT}
        navigation="none"
        orientation="horizontal"
      >
        <StepperList
          aria-label="Payout account verification"
          className="mx-auto w-full max-w-xs gap-0 data-horizontal:items-start"
        >
          {STAGES.map((stage, i) => (
            <StepperItem
              key={stage.value}
              value={stage.value}
              completed={i < currentIndex}
              className="relative flex-1"
            >
              <StepperTrigger className="w-full flex-col items-center text-center">
                <StepperIndicator variant="soft" />
                <StepperTitle>{stage.title}</StepperTitle>
              </StepperTrigger>
              {/* From this marker's centre to the next one's, stopping short of both markers. */}
              {i < STAGES.length - 1 ? (
                <StepperSeparator className="data-horizontal:absolute data-horizontal:start-1/2 data-horizontal:-end-1/2 data-horizontal:top-3.5 data-horizontal:mx-5.5" />
              ) : null}
            </StepperItem>
          ))}
        </StepperList>
      </Stepper>
      <p className="text-center text-sm text-muted-foreground">{NOTE}</p>
    </div>
  );
}

export { CenteredStepper };
