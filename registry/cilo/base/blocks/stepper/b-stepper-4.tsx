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
} from "@/components/ui/cilo/stepper/stepper";

type Section = {
  value: string;
  title: string;
  summary: string;
};

const SECTIONS: Section[] = [
  {
    value: "details",
    title: "Details",
    summary: "Name the listing and describe what is included.",
  },
  {
    value: "pricing",
    title: "Pricing",
    summary: "Set the price, currency and any discounts.",
  },
  {
    value: "media",
    title: "Media",
    summary: "Add the photos and a short video buyers will see first.",
  },
];

function FreeOrderStepper() {
  const isMobile = useIsMobile();
  const [completed, setCompleted] = React.useState<Record<string, boolean>>({});

  return (
    <Stepper
      defaultValue={SECTIONS[0]!.value}
      navigation="any"
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
    >
      <StepperList>
        {SECTIONS.map((section, i) => (
          <StepperItem
            key={section.value}
            value={section.value}
            completed={completed[section.value]}
          >
            <StepperTrigger>
              <StepperIndicator />
              <StepperTitle>{section.title}</StepperTitle>
            </StepperTrigger>
            {i < SECTIONS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      {SECTIONS.map((section) => (
        <StepperContent
          key={section.value}
          value={section.value}
          className="flex flex-col items-start gap-3"
        >
          <div className="flex flex-col gap-1">
            <StepperHeading className="font-medium">
              {section.title}
            </StepperHeading>
            <p className="text-sm text-muted-foreground">{section.summary}</p>
          </div>
          <Button
            variant="outline"
            onClick={() =>
              setCompleted((flags) => ({
                ...flags,
                [section.value]: !flags[section.value],
              }))
            }
          >
            {completed[section.value] ? "Mark incomplete" : "Mark complete"}
          </Button>
        </StepperContent>
      ))}
    </Stepper>
  );
}

export { FreeOrderStepper };
