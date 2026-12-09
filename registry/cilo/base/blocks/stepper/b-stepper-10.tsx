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
  detail: string;
};

const STAGES: Stage[] = [
  {
    value: "requested",
    title: "Return requested",
    detail:
      "We emailed you a prepaid label on Nov 4; you dropped the parcel off on Nov 5.",
  },
  {
    value: "inspected",
    title: "Item inspected",
    detail:
      "Our warehouse checks the item within two business days of receiving it.",
  },
  {
    value: "issued",
    title: "Refund issued",
    detail:
      "The money goes back to your original payment method, usually in 5–10 days.",
  },
];

const CURRENT = "inspected";

// The rail runs from under each marker to the stage's bottom edge, beside its text.
function RefundStatusStepper() {
  const currentIndex = STAGES.findIndex((stage) => stage.value === CURRENT);

  return (
    <Stepper
      defaultValue={CURRENT}
      navigation="none"
      orientation="vertical"
      className="max-w-md"
    >
      <StepperList aria-label="Refund status">
        {STAGES.map((stage, i) => (
          <StepperItem
            key={stage.value}
            value={stage.value}
            completed={i < currentIndex}
            className="relative pb-6 last:pb-0"
          >
            <StepperTrigger className="items-start gap-4">
              <StepperIndicator variant="soft" />
              <span className="flex flex-col gap-1">
                <span className="flex min-h-7 items-center">
                  <StepperTitle>{stage.title}</StepperTitle>
                </span>
                <span className="text-sm text-muted-foreground">
                  {stage.detail}
                </span>
              </span>
            </StepperTrigger>
            {i < STAGES.length - 1 ? (
              <StepperSeparator className="data-vertical:absolute data-vertical:top-9 data-vertical:bottom-0 data-vertical:start-0" />
            ) : null}
          </StepperItem>
        ))}
      </StepperList>
    </Stepper>
  );
}

export { RefundStatusStepper };
