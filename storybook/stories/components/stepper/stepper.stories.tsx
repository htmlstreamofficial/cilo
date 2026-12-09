import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperDone,
  StepperHeading,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  useStepper,
  useStepperItem,
} from "@/components/ui/cilo/stepper/stepper";
import type {
  StepperLabels,
  StepperOrientation,
} from "@/components/ui/cilo/stepper/stepper";

type Flags = Record<string, boolean>;

interface Step {
  value: string;
  title: string;
  description: string;
  optional?: boolean;
}

const CHECKOUT: Step[] = [
  { value: "shipping", title: "Shipping", description: "Where it goes" },
  { value: "payment", title: "Payment", description: "How you pay" },
  { value: "review", title: "Review", description: "Check and place" },
];

const PROFILE: Step[] = [
  { value: "account", title: "Account", description: "Email and password" },
  {
    value: "photo",
    title: "Photo",
    description: "Shown to your team",
    optional: true,
  },
  { value: "team", title: "Team", description: "Who you work with" },
];

const GERMAN_LABELS: Partial<StepperLabels> = {
  list: "Schritte",
  current: "Aktueller Schritt",
  completed: "Abgeschlossen",
  skipped: "Übersprungen",
  invalid: "Prüfung nötig",
};

const GERMAN_STEPS: Step[] = [
  {
    value: "contact",
    title: "Kontaktdaten und Ansprechpartner im Unternehmen",
    description: "Name, E-Mail-Adresse und Telefonnummer",
  },
  {
    value: "address",
    title: "Rechnungsanschrift und abweichende Lieferanschrift",
    description: "Straße, Postleitzahl und Ort",
  },
  {
    value: "tax",
    title: "Umsatzsteuer-Identifikationsnummer",
    description: "Für Rechnungen innerhalb der EU",
  },
  {
    value: "payment",
    title: "Zahlungsart und Zahlungsbedingungen",
    description: "Lastschrift, Rechnung oder Kreditkarte",
  },
  {
    value: "delivery",
    title: "Lieferzeitfenster und Zustellhinweise",
    description: "Wann und wo abgegeben wird",
  },
  {
    value: "consent",
    title: "Einwilligungen und Datenschutzerklärung",
    description: "Pflichtangaben vor der Bestellung",
  },
  {
    value: "review",
    title: "Zusammenfassung und verbindliche Bestellung",
    description: "Alles prüfen und abschicken",
  },
];

function StepItems({
  steps,
  completed = {},
  skipped = {},
  visited = {},
  showDescription = false,
}: {
  steps: Step[];
  completed?: Flags;
  skipped?: Flags;
  visited?: Flags;
  showDescription?: boolean;
}) {
  return steps.map((step, i) => (
    <StepperItem
      key={step.value}
      value={step.value}
      completed={completed[step.value]}
      skipped={skipped[step.value]}
      visited={visited[step.value]}
      optional={step.optional}
    >
      <StepperTrigger>
        <StepperIndicator />
        <span className="flex flex-col">
          <StepperTitle>{step.title}</StepperTitle>
          {showDescription ? (
            <StepperDescription>{step.description}</StepperDescription>
          ) : null}
          {step.optional ? (
            <span className="text-xs text-muted-foreground">Optional</span>
          ) : null}
        </span>
      </StepperTrigger>
      {i < steps.length - 1 ? <StepperSeparator /> : null}
    </StepperItem>
  ));
}

function StepPanels({ steps }: { steps: Step[] }) {
  return steps.map((step) => (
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

// Back, Next and Finish of a linear flow: Next resolves the step first, so the next one opens.
function FlowFooter({
  onComplete,
  onFinish,
}: {
  onComplete: (value: string) => void;
  onFinish: () => void;
}) {
  const { value, index, count, isFirst, isLast, prev, next } = useStepper();

  return (
    <div className="flex items-center justify-between gap-2">
      <p className="text-sm text-muted-foreground">
        {count > 0 && index >= 0 ? `Step ${index + 1} of ${count}` : null}
      </p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => prev()} disabled={isFirst}>
          Back
        </Button>
        {isLast ? (
          <Button onClick={onFinish}>Finish</Button>
        ) : (
          <Button
            onClick={() => {
              onComplete(value);
              next();
            }}
          >
            Next
          </Button>
        )}
      </div>
    </div>
  );
}

function StartOver({ onReset }: { onReset: () => void }) {
  const { setValue } = useStepper();

  return (
    <Button
      variant="outline"
      onClick={() => {
        onReset();
        setValue(CHECKOUT[0]!.value);
      }}
    >
      Start over
    </Button>
  );
}

function Checkout({
  orientation = "horizontal",
  showDescription = false,
}: {
  orientation?: StepperOrientation;
  showDescription?: boolean;
}) {
  const [completed, setCompleted] = React.useState<Flags>({});
  const [done, setDone] = React.useState(false);

  return (
    <Stepper
      defaultValue="shipping"
      orientation={orientation}
      done={done}
      className="data-vertical:flex-col sm:data-vertical:flex-row"
    >
      <StepperList className="shrink-0 sm:group-data-vertical/stepper:w-64">
        <StepItems
          steps={CHECKOUT}
          completed={completed}
          showDescription={showDescription}
        />
      </StepperList>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <StepPanels steps={CHECKOUT} />
        {done ? null : (
          <FlowFooter
            onComplete={(value) =>
              setCompleted((flags) => ({ ...flags, [value]: true }))
            }
            onFinish={() => setDone(true)}
          />
        )}
        <StepperDone>
          <div className="flex flex-col items-start gap-3 rounded-lg border p-4">
            <StepperHeading className="text-base font-medium">
              Order placed
            </StepperHeading>
            <p className="text-sm text-muted-foreground">
              A confirmation is on its way to your inbox.
            </p>
            <StartOver
              onReset={() => {
                setDone(false);
                setCompleted({});
              }}
            />
          </div>
        </StepperDone>
      </div>
    </Stepper>
  );
}

function ResponsiveCheckout() {
  // The server renders the horizontal default; the hook switches after hydration.
  const isMobile = useIsMobile();

  return (
    <Checkout
      orientation={isMobile ? "vertical" : "horizontal"}
      showDescription
    />
  );
}

function Informational() {
  const [value, setValue] = React.useState("payment");
  const index = CHECKOUT.findIndex((step) => step.value === value);
  const completed = Object.fromEntries(
    CHECKOUT.map((step, i) => [step.value, i < index]),
  );

  return (
    <Stepper value={value} onValueChange={setValue} navigation="none">
      <StepperList aria-label="Order progress">
        <StepItems steps={CHECKOUT} completed={completed} />
      </StepperList>
      <p className="text-sm text-muted-foreground">
        The list only reports progress; the buttons below move the order.
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={index <= 0}
          onClick={() => setValue(CHECKOUT[index - 1]!.value)}
        >
          Back
        </Button>
        <Button
          disabled={index >= CHECKOUT.length - 1}
          onClick={() => setValue(CHECKOUT[index + 1]!.value)}
        >
          Continue
        </Button>
      </div>
    </Stepper>
  );
}

function MarkComplete({
  completed,
  onToggle,
}: {
  completed: Flags;
  onToggle: (value: string, title: string) => void;
}) {
  const { value } = useStepper();
  const step = PROFILE.find((s) => s.value === value);
  if (!step) return null;

  return (
    <Button variant="outline" onClick={() => onToggle(step.value, step.title)}>
      {completed[step.value] ? "Mark incomplete" : "Mark complete"}
    </Button>
  );
}

function AnyOrder() {
  const [completed, setCompleted] = React.useState<Flags>({});
  const [status, setStatus] = React.useState("");

  return (
    <Stepper defaultValue="account" navigation="any">
      <StepperList>
        <StepItems steps={PROFILE} completed={completed} />
      </StepperList>
      <StepPanels steps={PROFILE} />
      <MarkComplete
        completed={completed}
        onToggle={(value, title) => {
          const now = !completed[value];
          setCompleted((flags) => ({ ...flags, [value]: now }));
          setStatus(`${title} marked ${now ? "complete" : "incomplete"}.`);
        }}
      />
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </Stepper>
  );
}

function SkipFooter({
  onComplete,
  onSkip,
}: {
  onComplete: (value: string) => void;
  onSkip: (value: string) => void;
}) {
  const { value, steps, index, isFirst, isLast, prev, next } = useStepper();

  return (
    <div className="flex justify-end gap-2">
      <Button variant="outline" onClick={() => prev()} disabled={isFirst}>
        Back
      </Button>
      {steps[index]?.optional ? (
        <Button
          variant="ghost"
          onClick={() => {
            onSkip(value);
            next();
          }}
        >
          Skip
        </Button>
      ) : null}
      <Button
        onClick={() => {
          onComplete(value);
          if (!isLast) next();
        }}
      >
        {isLast ? "Finish" : "Next"}
      </Button>
    </div>
  );
}

function OptionalSkip() {
  const [completed, setCompleted] = React.useState<Flags>({});
  const [skipped, setSkipped] = React.useState<Flags>({});

  return (
    <Stepper defaultValue="account">
      <StepperList>
        {PROFILE.map((step, i) => (
          <StepperItem
            key={step.value}
            value={step.value}
            completed={completed[step.value]}
            skipped={skipped[step.value]}
            optional={step.optional}
          >
            <StepperTrigger>
              <StepperIndicator />
              <span className="flex flex-col">
                <StepperTitle>{step.title}</StepperTitle>
                {step.optional ? (
                  <span className="text-xs text-muted-foreground">
                    Optional
                  </span>
                ) : null}
              </span>
            </StepperTrigger>
            {i < PROFILE.length - 1 ? (
              <StepperSeparator
                variant={
                  skipped[step.value] && !completed[step.value]
                    ? "dashed"
                    : "solid"
                }
              />
            ) : null}
          </StepperItem>
        ))}
      </StepperList>
      {PROFILE.map((step) => (
        // keepMounted: going back to a skipped step finds its draft as it was left.
        <StepperContent key={step.value} value={step.value} keepMounted>
          <div className="flex flex-col gap-3 rounded-lg border p-4">
            <StepperHeading className="text-base font-medium">
              {step.title}
            </StepperHeading>
            <div className="flex flex-col gap-2">
              <Label htmlFor={`skip-${step.value}`}>{step.description}</Label>
              <Input id={`skip-${step.value}`} />
            </div>
          </div>
        </StepperContent>
      ))}
      <SkipFooter
        onComplete={(value) => {
          setCompleted((flags) => ({ ...flags, [value]: true }));
          setSkipped((flags) => ({ ...flags, [value]: false }));
        }}
        onSkip={(value) => setSkipped((flags) => ({ ...flags, [value]: true }))}
      />
    </Stepper>
  );
}

function StartsMidFlow() {
  const [completed, setCompleted] = React.useState<Flags>({ shipping: true });
  const [done, setDone] = React.useState(false);

  return (
    <Stepper defaultValue="payment" done={done}>
      <StepperList>
        <StepItems
          steps={CHECKOUT}
          completed={completed}
          visited={{ shipping: true, payment: true }}
        />
      </StepperList>
      <StepPanels steps={CHECKOUT} />
      {done ? null : (
        <FlowFooter
          onComplete={(value) =>
            setCompleted((flags) => ({ ...flags, [value]: true }))
          }
          onFinish={() => setDone(true)}
        />
      )}
      <StepperDone>
        <div className="rounded-lg border p-4">
          <StepperHeading className="text-base font-medium">
            Order placed
          </StepperHeading>
        </div>
      </StepperDone>
    </Stepper>
  );
}

function CustomIndicators() {
  return (
    <Stepper defaultValue="build" navigation="any">
      <StepperList>
        <StepperItem value="assign" completed>
          <StepperTrigger>
            <StepperIndicator>
              <Avatar size="sm">
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
            </StepperIndicator>
            <StepperTitle>Assigned to Maya</StepperTitle>
          </StepperTrigger>
          <StepperSeparator />
        </StepperItem>
        <StepperItem value="build">
          <StepperTrigger>
            <StepperIndicator>
              <Spinner />
            </StepperIndicator>
            <StepperTitle>Building</StepperTitle>
          </StepperTrigger>
          <StepperSeparator />
        </StepperItem>
        <StepperItem value="ship">
          <StepperTrigger>
            <StepperIndicator>
              <IconPlaceholder
                lucide="RocketIcon"
                tabler="IconRocket"
                hugeicons="Rocket01Icon"
                phosphor="RocketIcon"
                remixicon="RiRocketLine"
              />
            </StepperIndicator>
            <StepperTitle>Ship</StepperTitle>
          </StepperTrigger>
        </StepperItem>
      </StepperList>
    </Stepper>
  );
}

const INDICATOR_STATES = [
  { value: "account", title: "Account", completed: true },
  { value: "photo", title: "Photo", skipped: true },
  { value: "billing", title: "Billing", invalid: true },
  { value: "team", title: "Team" },
  { value: "invite", title: "Invite" },
];

const INDICATOR_VARIANTS = ["outline", "soft", "ghost"] as const;

// Each variant across completed, skipped, invalid, current and upcoming, as a report-only list.
// Five states do not fit a phone row, so each variant stacks below md.
function IndicatorVariantRows() {
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-col gap-6">
      {INDICATOR_VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">{variant}</p>
          <Stepper
            defaultValue="team"
            navigation="none"
            orientation={isMobile ? "vertical" : "horizontal"}
          >
            <StepperList aria-label={`Steps, ${variant} markers`}>
              {INDICATOR_STATES.map((step, i) => (
                <StepperItem
                  key={step.value}
                  value={step.value}
                  completed={step.completed}
                  skipped={step.skipped}
                  invalid={step.invalid}
                >
                  <StepperTrigger>
                    <StepperIndicator variant={variant} />
                    <StepperTitle>{step.title}</StepperTitle>
                  </StepperTrigger>
                  {i < INDICATOR_STATES.length - 1 ? (
                    <StepperSeparator />
                  ) : null}
                </StepperItem>
              ))}
            </StepperList>
          </Stepper>
        </div>
      ))}
    </div>
  );
}

const SEPARATOR_STATES = [
  { value: "account", title: "Account", completed: true },
  { value: "photo", title: "Photo", skipped: true },
  { value: "team", title: "Team" },
  { value: "invite", title: "Invite" },
];

// solid and dashed across resolved (completed, skipped) and open connectors; ghost holds a line
// the block draws itself, here in muted-foreground whatever the step's state.
function SeparatorVariantRows() {
  return (
    <div className="flex flex-col gap-6">
      {(["solid", "dashed", "ghost"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">{variant}</p>
          <Stepper defaultValue="team" navigation="none">
            <StepperList aria-label={`Steps, ${variant} connectors`}>
              {SEPARATOR_STATES.map((step, i) => (
                <StepperItem
                  key={step.value}
                  value={step.value}
                  completed={step.completed}
                  skipped={step.skipped}
                >
                  <StepperTrigger>
                    <StepperIndicator />
                    <StepperTitle>{step.title}</StepperTitle>
                  </StepperTrigger>
                  {i < SEPARATOR_STATES.length - 1 ? (
                    <StepperSeparator variant={variant}>
                      {variant === "ghost" ? (
                        <span className="block size-full bg-muted-foreground" />
                      ) : null}
                    </StepperSeparator>
                  ) : null}
                </StepperItem>
              ))}
            </StepperList>
          </Stepper>
        </div>
      ))}
    </div>
  );
}

const STATUS_STEPS = [
  { value: "upload", title: "Upload", note: "3 files", completed: true },
  { value: "scan", title: "Scan", note: "One file failed", invalid: true },
  { value: "review", title: "Review", note: "Checks the results" },
  { value: "publish", title: "Publish", note: "Goes live" },
];

// The text parts' status variant beside the default: upcoming titles muted, invalid ones red.
function StatusTextRows() {
  return (
    <div className="flex flex-col gap-6 sm:flex-row">
      {(["default", "status"] as const).map((variant) => (
        <div key={variant} className="flex flex-1 flex-col gap-2">
          <p className="text-sm text-muted-foreground">{variant}</p>
          <Stepper
            defaultValue="review"
            navigation="none"
            orientation="vertical"
          >
            <StepperList aria-label={`Steps, ${variant} text`}>
              {STATUS_STEPS.map((step, i) => (
                <StepperItem
                  key={step.value}
                  value={step.value}
                  completed={step.completed}
                  invalid={step.invalid}
                >
                  <StepperTrigger>
                    <StepperIndicator />
                    <span className="flex flex-col">
                      <StepperTitle variant={variant}>
                        {step.title}
                      </StepperTitle>
                      <StepperDescription variant={variant}>
                        {step.note}
                      </StepperDescription>
                    </span>
                  </StepperTrigger>
                  {i < STATUS_STEPS.length - 1 ? <StepperSeparator /> : null}
                </StepperItem>
              ))}
            </StepperList>
          </Stepper>
        </div>
      ))}
    </div>
  );
}

// Says why a step is locked: the core links every StepperDescription to the trigger.
function LockReason({ previous }: { previous: string }) {
  const { reachable } = useStepperItem();
  if (reachable !== false) return null;

  return <StepperDescription>Complete {previous} first</StepperDescription>;
}

function LockedReason() {
  return (
    <Stepper defaultValue="shipping" orientation="vertical">
      <StepperList>
        {CHECKOUT.map((step, i) => (
          <StepperItem key={step.value} value={step.value}>
            <StepperTrigger>
              <StepperIndicator />
              <span className="flex flex-col">
                <StepperTitle>{step.title}</StepperTitle>
                {i > 0 ? (
                  <LockReason previous={CHECKOUT[i - 1]!.title} />
                ) : null}
              </span>
            </StepperTrigger>
            {i < CHECKOUT.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
    </Stepper>
  );
}

function Visited() {
  const [visited, setVisited] = React.useState<Flags>({ account: true });

  return (
    <Stepper
      defaultValue="account"
      navigation="any"
      onValueChange={(value) =>
        setVisited((flags) => ({ ...flags, [value]: true }))
      }
    >
      <StepperList>
        {PROFILE.map((step, i) => (
          <StepperItem
            key={step.value}
            value={step.value}
            visited={visited[step.value]}
          >
            <StepperTrigger>
              {/* The visited fill is the story's own disc inside the marker. */}
              <StepperIndicator>
                <span className="flex size-full items-center justify-center rounded-full group-data-visited/stepper-item:bg-muted">
                  {i + 1}
                </span>
              </StepperIndicator>
              <StepperTitle className="group-data-visited/stepper-item:underline">
                {step.title}
              </StepperTitle>
            </StepperTrigger>
            {i < PROFILE.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      <StepPanels steps={PROFILE} />
    </Stepper>
  );
}

function LongLabels() {
  const [completed, setCompleted] = React.useState<Flags>({});
  const [done, setDone] = React.useState(false);

  return (
    <div className="w-72">
      <Stepper
        defaultValue="contact"
        orientation="vertical"
        labels={GERMAN_LABELS}
        done={done}
        className="flex-col"
      >
        <StepperList>
          <StepItems steps={GERMAN_STEPS} completed={completed} />
        </StepperList>
        <StepPanels steps={GERMAN_STEPS} />
        {done ? null : (
          <FlowFooter
            onComplete={(value) =>
              setCompleted((flags) => ({ ...flags, [value]: true }))
            }
            onFinish={() => setDone(true)}
          />
        )}
        <StepperDone>
          <div className="rounded-lg border p-4">
            <StepperHeading className="text-base font-medium">
              Bestellung abgeschickt
            </StepperHeading>
          </div>
        </StepperDone>
      </Stepper>
    </div>
  );
}

// The core's words through labels: the list's name and the triggers' status text.
function Translated() {
  return (
    <Stepper defaultValue="tax" labels={GERMAN_LABELS} navigation="any">
      <StepperList>
        <StepItems
          steps={GERMAN_STEPS.slice(0, 4).map((step, i) => ({
            ...step,
            title: ["Kontakt", "Anschrift", "Steuer", "Zahlung"][i]!,
          }))}
          completed={{ contact: true }}
          skipped={{ address: true }}
        />
      </StepperList>
      <p className="text-sm text-muted-foreground">
        Screen readers hear “Kontakt Abgeschlossen” and “Anschrift
        Übersprungen”; the list is named “Schritte”.
      </p>
    </Stepper>
  );
}

function BranchRemoval() {
  const [gift, setGift] = React.useState(true);
  const [status, setStatus] = React.useState("");
  const steps: Step[] = [
    CHECKOUT[0]!,
    { value: "gift", title: "Gift wrap", description: "Paper and a note" },
    ...CHECKOUT.slice(1),
  ];

  return (
    <Stepper
      defaultValue="gift"
      navigation="any"
      onValueChange={(value, { reason }) => {
        if (reason !== "removed") return;
        const title = steps.find((step) => step.value === value)?.title;
        setStatus(
          `Gift wrap was removed from the order, so you are on ${title}.`,
        );
      }}
    >
      <StepperList>
        <StepItems steps={gift ? steps : CHECKOUT} />
      </StepperList>
      <StepPanels steps={gift ? steps : CHECKOUT} />
      <div className="flex items-center gap-2">
        <Switch id="gift-wrap" checked={gift} onCheckedChange={setGift} />
        <Label htmlFor="gift-wrap">Gift wrap</Label>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </Stepper>
  );
}

const meta: Meta = {
  title: "Components/Stepper/Core",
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

export const Default: Story = { render: () => <Checkout /> };

export const Vertical: Story = {
  render: () => <Checkout orientation="vertical" showDescription />,
};

export const Responsive: Story = { render: () => <ResponsiveCheckout /> };

export const InformationalOnly: Story = {
  name: "Informational",
  render: () => <Informational />,
};

export const AnyOrderSteps: Story = {
  name: "Any Order",
  render: () => <AnyOrder />,
};

export const OptionalSkipStep: Story = {
  name: "Optional Skip",
  render: () => <OptionalSkip />,
};

export const StartsMidFlowStep: Story = {
  name: "Starts Mid Flow",
  render: () => <StartsMidFlow />,
};

export const CustomIndicatorSteps: Story = {
  name: "Custom Indicators",
  render: () => <CustomIndicators />,
};

export const IndicatorVariants: Story = {
  render: () => <IndicatorVariantRows />,
};

export const SeparatorVariants: Story = {
  render: () => <SeparatorVariantRows />,
};

export const StatusText: Story = {
  name: "Status Text",
  render: () => <StatusTextRows />,
};

export const LockedReasonSteps: Story = {
  name: "Locked Reason",
  render: () => <LockedReason />,
};

export const VisitedSteps: Story = {
  name: "Visited",
  render: () => <Visited />,
};

export const LongLabelSteps: Story = {
  name: "Long Labels",
  render: () => <LongLabels />,
};

export const TranslatedLabels: Story = {
  name: "Translated Labels",
  render: () => <Translated />,
};

export const BranchRemovalSteps: Story = {
  name: "Branch Removal",
  render: () => <BranchRemoval />,
};

export const RTL: Story = {
  render: () => (
    <div dir="rtl">
      <Checkout />
    </div>
  ),
};
