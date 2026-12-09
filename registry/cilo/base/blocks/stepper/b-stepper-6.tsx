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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Step = {
  value: string;
  title: string;
  label: string;
  type: string;
  error: string;
};

type Flags = Record<string, boolean>;

const STEPS: Step[] = [
  {
    value: "account",
    title: "Account",
    label: "Email",
    type: "email",
    error: "Enter your email.",
  },
  {
    value: "company",
    title: "Company",
    label: "Company name",
    type: "text",
    error: "Enter your company name.",
  },
  {
    value: "billing",
    title: "Billing",
    label: "Billing email",
    type: "email",
    error: "Enter an email for invoices.",
  },
];

// Next reads the current step's input: empty marks it invalid and focuses it, filled completes it.
function ValidatedFooter({
  inputs,
  completed,
  onInvalid,
  onComplete,
}: {
  inputs: React.RefObject<Record<string, HTMLInputElement | null>>;
  completed: Flags;
  onInvalid: (value: string) => void;
  onComplete: (value: string) => void;
}) {
  const { value, isFirst, isLast, prev, next } = useStepper();

  function onNext() {
    const input = inputs.current[value];
    if (!input?.value.trim()) {
      onInvalid(value);
      input?.focus();
      return;
    }
    onComplete(value);
    if (!isLast) next();
  }

  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" disabled={isFirst} onClick={() => prev()}>
        Back
      </Button>
      <Button disabled={isLast && completed[value]} onClick={onNext}>
        {isLast ? "Complete" : "Next"}
      </Button>
    </div>
  );
}

function ValidatedStepper() {
  const isMobile = useIsMobile();
  const id = React.useId();
  const [completed, setCompleted] = React.useState<Flags>({});
  const [invalid, setInvalid] = React.useState<Flags>({});
  const inputs = React.useRef<Record<string, HTMLInputElement | null>>({});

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
            invalid={invalid[step.value]}
          >
            <StepperTrigger>
              <StepperIndicator />
              <StepperTitle>{step.title}</StepperTitle>
            </StepperTrigger>
            {i < STEPS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      <div className="flex flex-col gap-4">
        {STEPS.map((step) => {
          const inputId = `${id}-${step.value}`;
          const isInvalid = invalid[step.value] ?? false;

          return (
            // keepMounted keeps each hidden panel's input, and with it the typed draft.
            <StepperContent
              key={step.value}
              value={step.value}
              keepMounted
              className="flex flex-col gap-4"
            >
              <StepperHeading className="font-medium">
                {step.title}
              </StepperHeading>
              <Field data-invalid={isInvalid || undefined}>
                <FieldLabel htmlFor={inputId}>{step.label}</FieldLabel>
                <Input
                  ref={(node) => {
                    inputs.current[step.value] = node;
                  }}
                  id={inputId}
                  type={step.type}
                  required
                  aria-invalid={isInvalid || undefined}
                  aria-describedby={isInvalid ? `${inputId}-error` : undefined}
                  onChange={() => {
                    if (isInvalid)
                      setInvalid((flags) => ({
                        ...flags,
                        [step.value]: false,
                      }));
                  }}
                />
                {isInvalid ? (
                  <FieldError id={`${inputId}-error`}>{step.error}</FieldError>
                ) : null}
              </Field>
            </StepperContent>
          );
        })}
        <ValidatedFooter
          inputs={inputs}
          completed={completed}
          onInvalid={(value) =>
            setInvalid((flags) => ({ ...flags, [value]: true }))
          }
          onComplete={(value) =>
            setCompleted((flags) => ({ ...flags, [value]: true }))
          }
        />
      </div>
    </Stepper>
  );
}

export { ValidatedStepper };
