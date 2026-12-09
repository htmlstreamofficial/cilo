import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Stepper,
  StepperContent,
  StepperDescription,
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

type Flags = Record<string, boolean>;

interface Step {
  value: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  { value: "account", title: "Account", description: "Email and password" },
  { value: "company", title: "Company", description: "Name and size" },
  { value: "billing", title: "Billing", description: "Plan and card" },
  { value: "team", title: "Team", description: "Invite who you work with" },
  { value: "review", title: "Review", description: "Check and finish" },
];

function CurrentTitle() {
  const { value } = useStepper();

  return STEPS.find((step) => step.value === value)?.title ?? null;
}

function StepItems({
  completed,
  separators = false,
  reasons = false,
}: {
  completed: Flags;
  separators?: boolean;
  reasons?: boolean;
}) {
  return STEPS.map((step, i) => (
    <StepperItem
      key={step.value}
      value={step.value}
      completed={completed[step.value]}
    >
      <StepperTrigger>
        <StepperIndicator />
        <span className="flex flex-col">
          <StepperTitle>{step.title}</StepperTitle>
          {reasons && i > 0 && !completed[STEPS[i - 1]!.value] ? (
            <StepperDescription>
              Finish {STEPS[i - 1]!.title} first
            </StepperDescription>
          ) : null}
        </span>
      </StepperTrigger>
      {separators && i < STEPS.length - 1 ? <StepperSeparator /> : null}
    </StepperItem>
  ));
}

function StepPanels() {
  return STEPS.map((step) => (
    <StepperContent key={step.value} value={step.value}>
      <div className="flex flex-col gap-1 rounded-lg border p-4">
        <StepperHeading className="text-base font-medium">
          {step.title}
        </StepperHeading>
        <p className="text-sm text-muted-foreground">{step.description}</p>
      </div>
    </StepperContent>
  ));
}

function FlowFooter({ onComplete }: { onComplete: (value: string) => void }) {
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

function Signup({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [completed, setCompleted] = React.useState<Flags>({});

  return (
    <Stepper
      defaultValue="account"
      orientation="vertical"
      className="data-vertical:flex-col"
    >
      <div className="rounded-lg border px-2">
        <StepperOverview defaultOpen={defaultOpen}>
          <StepperOverviewTrigger>
            <CurrentTitle />
          </StepperOverviewTrigger>
          <StepperOverviewContent>
            <StepperList className="pb-2">
              <StepItems completed={completed} reasons={defaultOpen} />
            </StepperList>
          </StepperOverviewContent>
        </StepperOverview>
      </div>
      <div className="flex flex-col gap-4">
        <StepPanels />
        <FlowFooter
          onComplete={(value) =>
            setCompleted((flags) => ({ ...flags, [value]: true }))
          }
        />
      </div>
    </Stepper>
  );
}

function ResponsiveSignup() {
  const [completed, setCompleted] = React.useState<Flags>({});
  const [open, setOpen] = React.useState(false);
  // Tailwind's base rule hides [hidden] with !important, so md:block cannot show a closed panel:
  // wide screens hold it open instead. The server renders the wide layout first.
  const isMobile = useIsMobile();

  return (
    <Stepper
      defaultValue="account"
      orientation={isMobile ? "vertical" : "horizontal"}
      className="data-vertical:flex-col"
    >
      <div className="max-md:rounded-lg max-md:border max-md:px-2">
        <StepperOverview open={isMobile ? open : true} onOpenChange={setOpen}>
          <StepperOverviewTrigger className="md:hidden">
            <CurrentTitle />
          </StepperOverviewTrigger>
          <StepperOverviewContent>
            <StepperList className="max-md:pb-2">
              <StepItems completed={completed} separators={!isMobile} />
            </StepperList>
          </StepperOverviewContent>
        </StepperOverview>
      </div>
      <div className="flex flex-col gap-4">
        <StepPanels />
        <FlowFooter
          onComplete={(value) =>
            setCompleted((flags) => ({ ...flags, [value]: true }))
          }
        />
      </div>
    </Stepper>
  );
}

const meta: Meta = {
  title: "Components/Stepper/Overview",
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

export const Default: Story = { render: () => <Signup /> };

export const Responsive: Story = { render: () => <ResponsiveSignup /> };

export const Open: Story = { render: () => <Signup defaultOpen /> };
