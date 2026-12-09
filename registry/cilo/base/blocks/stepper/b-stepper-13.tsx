"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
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
import { Spinner } from "@/components/ui/spinner";

type Row = {
  label: string;
  value: string;
};

type Step = {
  value: string;
  title: string;
  summary: string;
  rows?: Row[];
};

type Flags = Record<string, boolean>;

// A record not there yet is absence; a lookup that threw is a failure to check at all.
type Failure = "notFound" | "unreachable" | null;

const DOMAIN = "shop.example.com";

// The step whose record Verify checks.
const CHECKED = "dns";
const CHECK_DELAY_MS = 1200;

const STEPS: Step[] = [
  {
    value: "domain",
    title: "Domain",
    summary: "Your store will answer at this address.",
    rows: [{ label: "Domain", value: DOMAIN }],
  },
  {
    value: CHECKED,
    title: "DNS record",
    summary: "Add this TXT record at your DNS provider, then verify it.",
    rows: [
      { label: "Type", value: "TXT" },
      { label: "Name", value: "_verify.shop" },
      { label: "Value", value: "site-verification=8f3a2c91d7e4b605" },
    ],
  },
  {
    value: "live",
    title: "Go live",
    summary: `Send visitors to your store at ${DOMAIN}. It can take a few minutes to reach everyone.`,
  },
];

const CHECK_STATUS = {
  idle: "Add a TXT record",
  checking: "Checking DNS records…",
  notFound: "Record not found",
  found: "Record found",
  unreachable: "Could not check",
};

// A result that lands after the person moved takes no focus, so the status line says it.
const LATE_RESULT = {
  found: "DNS record found: the DNS record step is completed.",
  notFound: "DNS record not found yet: the DNS record step needs attention.",
  unreachable:
    "Could not check the DNS record: the DNS record step needs attention.",
};

// The footer action is named apart from the Go live step it completes.
const GO_LIVE = {
  action: "Publish domain",
  todo: "Publish the domain",
  done: "Live",
  note: `${DOMAIN} is live`,
};

const FAILURE_MESSAGE = {
  notFound:
    "We could not find the TXT record yet. DNS changes can take a few minutes to spread, so check the record above and verify again.",
  unreachable:
    "We could not reach the DNS lookup, so the record was not checked. Your record is unchanged; verify again in a moment.",
};

// DNS propagation, roughly: the first lookup misses and a later one finds the record.
function propagate(attempt: number) {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => resolve(attempt > 0), CHECK_DELAY_MS);
  });
}

function stepDescription(
  value: string,
  checking: boolean,
  failure: Failure,
  completed: Flags,
) {
  if (value === STEPS[0]!.value) return DOMAIN;
  if (value === CHECKED) {
    if (checking) return CHECK_STATUS.checking;
    if (failure) return CHECK_STATUS[failure];

    return completed[CHECKED] ? CHECK_STATUS.found : CHECK_STATUS.idle;
  }

  return completed[value] ? GO_LIVE.done : GO_LIVE.todo;
}

function Rows({ rows }: { rows: Row[] }) {
  return (
    <dl className="flex flex-col gap-2 rounded-lg border p-3 text-sm">
      {rows.map((row) => (
        <div key={row.label} className="flex gap-4">
          <dt className="w-14 shrink-0 text-muted-foreground">{row.label}</dt>
          <dd className="min-w-0 font-mono break-all">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Verify is disabled while it checks; Publish domain is replaced by a note that takes focus.
function DomainFooter({
  checking,
  completed,
  onVerify,
  onGoLive,
}: {
  checking: boolean;
  completed: Flags;
  onVerify: (advance: () => void) => void;
  onGoLive: () => void;
}) {
  const { value, isFirst, isLast, prev, next } = useStepper();
  const live = isLast && completed[value];
  const liveNote = React.useRef<HTMLParagraphElement>(null);
  const focusLive = React.useRef(false);

  // Only the press of Publish domain moves focus; arriving later on the live step
  // leaves it on the heading.
  React.useLayoutEffect(() => {
    if (!live || !focusLive.current) return;
    focusLive.current = false;
    liveNote.current?.focus();
  }, [live]);

  return (
    <div className="flex justify-between gap-2">
      <Button variant="outline" disabled={isFirst} onClick={() => prev()}>
        <IconPlaceholder
          lucide="ChevronLeftIcon"
          tabler="IconChevronLeft"
          hugeicons="ArrowLeft01Icon"
          phosphor="CaretLeftIcon"
          remixicon="RiArrowLeftSLine"
          data-icon="inline-start"
          className="rtl:rotate-180"
        />
        Back
      </Button>
      {value === CHECKED && !completed[CHECKED] ? (
        <Button disabled={checking} onClick={() => onVerify(() => next())}>
          {checking ? (
            <>
              <Spinner data-icon="inline-start" />
              Checking…
            </>
          ) : (
            "Verify"
          )}
        </Button>
      ) : live ? (
        <p
          ref={liveNote}
          tabIndex={-1}
          className="self-center text-sm font-medium outline-none"
        >
          {GO_LIVE.note}
        </p>
      ) : isLast ? (
        <Button
          onClick={() => {
            focusLive.current = true;
            onGoLive();
          }}
        >
          {GO_LIVE.action}
        </Button>
      ) : (
        <Button onClick={() => next()}>
          Next
          <IconPlaceholder
            lucide="ChevronRightIcon"
            tabler="IconChevronRight"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            remixicon="RiArrowRightSLine"
            data-icon="inline-end"
            className="rtl:rotate-180"
          />
        </Button>
      )}
    </div>
  );
}

function AsyncCheckStepper({
  checkRecord,
}: {
  checkRecord?: (domain: string) => Promise<boolean>;
}) {
  const isMobile = useIsMobile();
  const [completed, setCompleted] = React.useState<Flags>({
    [STEPS[0]!.value]: true,
  });
  const [failure, setFailure] = React.useState<Failure>(null);
  const [lateResult, setLateResult] = React.useState<string | null>(null);
  const [checking, startCheck] = React.useTransition();
  const attempts = React.useRef(0);
  // Counts the stepper's moves, so a result that lands after one neither moves nor focuses.
  const moves = React.useRef(0);
  const focusFailure = React.useRef(false);
  const failureMessage = React.useRef<HTMLParagraphElement>(null);

  React.useLayoutEffect(() => {
    if (!failure || !focusFailure.current) return;
    focusFailure.current = false;
    failureMessage.current?.focus();
  }, [failure]);

  function verify(advance: () => void) {
    const started = moves.current;
    const check = checkRecord ?? (() => propagate(attempts.current++));
    setFailure(null);
    setLateResult(null);
    startCheck(async () => {
      // A rejected lookup is caught here, or React would hand it to the error boundary.
      let found: boolean | null;
      try {
        found = await check(DOMAIN);
      } catch {
        found = null;
      }
      const current = moves.current === started;
      const outcome: Failure =
        found === null ? "unreachable" : found ? null : "notFound";
      startCheck(() => {
        if (found) setCompleted((flags) => ({ ...flags, [CHECKED]: true }));
        focusFailure.current = outcome !== null && current;
        setFailure(outcome);
        // A current result moves focus, which says it; only a late one is announced.
        if (!current) setLateResult(LATE_RESULT[outcome ?? "found"]);
        if (found && current) advance();
      });
    });
  }

  return (
    <Stepper
      defaultValue={CHECKED}
      onValueChange={() => {
        moves.current += 1;
      }}
      orientation={isMobile ? "vertical" : "horizontal"}
      className="flex-col"
    >
      <StepperList>
        {STEPS.map((step, i) => (
          <StepperItem
            key={step.value}
            value={step.value}
            completed={completed[step.value]}
            invalid={step.value === CHECKED && failure !== null}
          >
            <StepperTrigger>
              <StepperIndicator variant="soft">
                {checking && step.value === CHECKED ? <Spinner /> : null}
              </StepperIndicator>
              <span className="flex flex-col">
                <StepperTitle>{step.title}</StepperTitle>
                <StepperDescription>
                  {stepDescription(step.value, checking, failure, completed)}
                </StepperDescription>
              </span>
            </StepperTrigger>
            {i < STEPS.length - 1 ? <StepperSeparator /> : null}
          </StepperItem>
        ))}
      </StepperList>
      <div className="flex flex-col gap-4">
        {STEPS.map((step) => (
          <StepperContent
            key={step.value}
            value={step.value}
            className="flex flex-col gap-3"
          >
            <StepperHeading className="font-medium">
              {step.title}
            </StepperHeading>
            <p className="text-sm text-muted-foreground">{step.summary}</p>
            {step.rows ? <Rows rows={step.rows} /> : null}
            {step.value === CHECKED && failure ? (
              <p
                ref={failureMessage}
                tabIndex={-1}
                className="text-sm text-destructive outline-none"
              >
                {FAILURE_MESSAGE[failure]}
              </p>
            ) : null}
          </StepperContent>
        ))}
        {/* Outside the panels, so it stays mounted while the person is on another step. */}
        <p role="status" className="sr-only">
          {checking ? CHECK_STATUS.checking : lateResult}
        </p>
        <DomainFooter
          checking={checking}
          completed={completed}
          onVerify={verify}
          onGoLive={() =>
            setCompleted((flags) => ({
              ...flags,
              [STEPS[STEPS.length - 1]!.value]: true,
            }))
          }
        />
      </div>
    </Stepper>
  );
}

export { AsyncCheckStepper };
