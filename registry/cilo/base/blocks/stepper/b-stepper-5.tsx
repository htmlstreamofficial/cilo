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

type Stage = {
  value: string;
  title: string;
  date: string;
};

const STAGES: Stage[] = [
  { value: "ordered", title: "Ordered", date: "Nov 3" },
  { value: "packed", title: "Packed", date: "Nov 4" },
  { value: "shipped", title: "Shipped", date: "Nov 5" },
  { value: "delivered", title: "Delivered", date: "Expected Nov 7" },
];

const CURRENT = "shipped";

function OrderProgressStepper() {
  const isMobile = useIsMobile();
  const currentIndex = STAGES.findIndex((stage) => stage.value === CURRENT);

  return (
    <Stepper
      defaultValue={CURRENT}
      navigation="none"
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
    >
      <StepperList aria-label="Order progress">
        {STAGES.map((stage, i) => (
          <StepperItem
            key={stage.value}
            value={stage.value}
            completed={i < currentIndex}
          >
            <StepperTrigger>
              <StepperIndicator />
              <span className="flex flex-col">
                <StepperTitle>{stage.title}</StepperTitle>
                <StepperDescription>{stage.date}</StepperDescription>
              </span>
            </StepperTrigger>
            {i < STAGES.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
    </Stepper>
  );
}

export { OrderProgressStepper };
