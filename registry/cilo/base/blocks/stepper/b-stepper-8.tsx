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

type Step = {
  value: string;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    value: "details",
    title: "Details",
    description: "The campaign's name, audience and start date.",
  },
  {
    value: "settings",
    title: "Settings",
    description: "Budget, schedule and who gets notified.",
  },
  {
    value: "launch",
    title: "Launch",
    description: "A last look before the campaign goes live.",
  },
];

const HASH_PREFIX = "#step-";

// A missing or unknown hash means the first step.
function stepFromHash() {
  const value = window.location.hash.slice(HASH_PREFIX.length);
  const known = window.location.hash.startsWith(HASH_PREFIX);

  return known && STEPS.some((step) => step.value === value)
    ? value
    : STEPS[0]!.value;
}

// Lives inside Stepper for isReachable: a hash for a locked step is put back to the current one.
function HashSync() {
  const { value, count, isReachable, setValue } = useStepper();
  const latest = React.useRef({ value, isReachable, setValue });
  const ready = count > 0;

  React.useLayoutEffect(() => {
    latest.current = { value, isReachable, setValue };
  });

  React.useEffect(() => {
    if (!ready) return;

    function sync() {
      const target = stepFromHash();
      const now = latest.current;
      if (target === now.value) return;
      if (now.isReachable(target)) now.setValue(target, { focus: false });
      else window.history.replaceState(null, "", `${HASH_PREFIX}${now.value}`);
    }

    sync();
    window.addEventListener("hashchange", sync);

    return () => window.removeEventListener("hashchange", sync);
  }, [ready]);

  return null;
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

function LinkedStepper() {
  const [completed, setCompleted] = React.useState<Record<string, boolean>>({});
  const isMobile = useIsMobile();

  return (
    <Stepper
      defaultValue={STEPS[0]!.value}
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
      onValueChange={(value) => {
        if (stepFromHash() !== value)
          window.location.hash = `${HASH_PREFIX}${value}`;
      }}
    >
      <HashSync />
      <nav aria-label="Campaign">
        <StepperList>
          {STEPS.map((step, i) => (
            <StepperItem
              key={step.value}
              value={step.value}
              completed={completed[step.value]}
            >
              <StepperTrigger
                render={<a href={`${HASH_PREFIX}${step.value}`} />}
              >
                <StepperIndicator />
                <StepperTitle>{step.title}</StepperTitle>
              </StepperTrigger>
              {i < STEPS.length - 1 ? <StepperSeparator /> : null}
            </StepperItem>
          ))}
        </StepperList>
      </nav>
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

export { LinkedStepper };
