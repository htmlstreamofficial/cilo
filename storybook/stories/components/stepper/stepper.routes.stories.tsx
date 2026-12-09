import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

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

type Flags = Record<string, boolean>;

const STEPS = [
  { value: "shipping", title: "Shipping" },
  { value: "payment", title: "Payment" },
  { value: "review", title: "Review" },
];

const HASH_PREFIX = "#step-";

function stepFromHash() {
  const hash = window.location.hash;
  if (!hash.startsWith(HASH_PREFIX)) return STEPS[0]!.value;

  return hash.slice(HASH_PREFIX.length);
}

// The route's own guard, the same linear policy the stepper applies to its triggers.
function isAllowed(value: string, completed: Flags) {
  const index = STEPS.findIndex((step) => step.value === value);
  if (index < 0) return false;

  return STEPS.slice(0, index).every((step) => completed[step.value]);
}

function RouteFooter({ onComplete }: { onComplete: (value: string) => void }) {
  const { value, isFirst, isLast, prev, next } = useStepper();

  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" onClick={() => prev()} disabled={isFirst}>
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

function LinkedSteps() {
  const [completed, setCompleted] = React.useState<Flags>({});
  const [value, setValue] = React.useState(STEPS[0]!.value);
  const latest = React.useRef({ value, completed });

  React.useEffect(() => {
    latest.current = { value, completed };
  });

  // The URL drives the value; a hash the guard refuses is put back to the current step.
  React.useEffect(() => {
    function sync() {
      const target = stepFromHash();
      if (isAllowed(target, latest.current.completed)) setValue(target);
      else
        window.history.replaceState(
          null,
          "",
          `${HASH_PREFIX}${latest.current.value}`,
        );
    }

    sync();
    window.addEventListener("hashchange", sync);

    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <Stepper
      value={value}
      onValueChange={(next) => {
        latest.current.value = next;
        window.location.hash = `${HASH_PREFIX}${next}`;
      }}
    >
      <nav aria-label="Checkout">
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
      {STEPS.map((step) => (
        <StepperContent key={step.value} value={step.value}>
          <div className="flex flex-col gap-1 rounded-lg border p-4">
            <StepperHeading className="text-base font-medium">
              {step.title}
            </StepperHeading>
            <p className="text-sm text-muted-foreground">
              This step lives at {HASH_PREFIX}
              {step.value}; a locked step renders no link.
            </p>
          </div>
        </StepperContent>
      ))}
      <RouteFooter
        onComplete={(step) => {
          const next = { ...latest.current.completed, [step]: true };
          latest.current.completed = next;
          setCompleted(next);
        }}
      />
    </Stepper>
  );
}

const meta: Meta = {
  title: "Components/Stepper/Routes",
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
  name: "Linked Steps",
  render: () => <LinkedSteps />,
};
