"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { useIsMobile } from "@/hooks/use-mobile";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/cilo/stepper/stepper";

// Titles name each step's action; the marker is hidden from assistive technology, so the
// description says the state in words, short enough for four steps on one row from md up.
type Step = {
  value: string;
  title: string;
  description: string;
  marker: React.ReactNode;
};

const STEPS: Step[] = [
  {
    value: "request",
    title: "Request",
    description: "Requested by Maya Kim",
    marker: (
      <Avatar size="sm">
        <AvatarImage src="https://github.com/shadcn.png" alt="" />
        <AvatarFallback>MK</AvatarFallback>
      </Avatar>
    ),
  },
  {
    value: "approve",
    title: "Approve",
    description: "Approved by Jon Lee",
    marker: (
      <Avatar size="sm">
        <AvatarFallback>JL</AvatarFallback>
      </Avatar>
    ),
  },
  {
    value: "merge",
    title: "Merge",
    description: "Merging into main",
    marker: (
      <IconPlaceholder
        lucide="GitMergeIcon"
        tabler="IconGitMerge"
        hugeicons="GitMergeIcon"
        phosphor="GitMergeIcon"
        remixicon="RiGitMergeLine"
      />
    ),
  },
  {
    value: "release",
    title: "Release",
    description: "Ships with v2.4",
    marker: (
      <IconPlaceholder
        lucide="RocketIcon"
        tabler="IconRocket"
        hugeicons="Rocket01Icon"
        phosphor="RocketIcon"
        remixicon="RiRocketLine"
      />
    ),
  },
];

const CURRENT = "merge";

function AvatarAndIconStepper() {
  const isMobile = useIsMobile();
  const currentIndex = STEPS.findIndex((step) => step.value === CURRENT);

  return (
    <Stepper
      defaultValue={CURRENT}
      navigation="none"
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
    >
      <StepperList aria-label="Release progress">
        {STEPS.map((step, i) => (
          <StepperItem
            key={step.value}
            value={step.value}
            completed={i < currentIndex}
          >
            <StepperTrigger>
              <StepperIndicator>{step.marker}</StepperIndicator>
              <span className="flex flex-col">
                <StepperTitle>{step.title}</StepperTitle>
                <StepperDescription>{step.description}</StepperDescription>
              </span>
            </StepperTrigger>
            {i < STEPS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
    </Stepper>
  );
}

export { AvatarAndIconStepper };
