"use client";

import { useIsMobile } from "@/hooks/use-mobile";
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

type Module = {
  value: string;
  title: string;
  detail: string;
};

const MODULES: Module[] = [
  { value: "getting-started", title: "Getting started", detail: "3 lessons" },
  { value: "core-concepts", title: "Core concepts", detail: "5 lessons" },
  { value: "practice-project", title: "Practice project", detail: "1 brief" },
  {
    value: "certificate",
    title: "Certificate",
    detail: "After the project review",
  },
];

const CURRENT = "core-concepts";

function LabelsBelowStepper() {
  const isMobile = useIsMobile();
  const currentIndex = MODULES.findIndex((module) => module.value === CURRENT);

  return (
    <Stepper
      defaultValue={CURRENT}
      navigation="none"
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
    >
      {/* Columns of different heights keep their markers on one row. */}
      <StepperList
        aria-label="Course progress"
        className="data-horizontal:items-start"
      >
        {MODULES.map((module, i) => (
          <StepperItem
            key={module.value}
            value={module.value}
            completed={i < currentIndex}
            className="data-horizontal:relative data-horizontal:flex-1 data-horizontal:items-start"
          >
            <StepperTrigger className="group-data-horizontal/stepper-item:flex-col group-data-horizontal/stepper-item:items-start">
              <StepperIndicator variant="soft" />
              <span className="flex flex-col">
                <StepperTitle>{module.title}</StepperTitle>
                <StepperDescription>{module.detail}</StepperDescription>
              </span>
            </StepperTrigger>
            {/* On the marker's centre row, from just after it to the next column. */}
            {i < MODULES.length - 1 ? (
              <StepperSeparator className="data-horizontal:absolute data-horizontal:start-9 data-horizontal:end-0 data-horizontal:top-3.5" />
            ) : null}
          </StepperItem>
        ))}
      </StepperList>
    </Stepper>
  );
}

export { LabelsBelowStepper };
