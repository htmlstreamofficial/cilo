"use client";

import * as React from "react";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

import { cn } from "@/lib/utils";
import {
  meterReading,
  MeterRoot,
  useMeter,
  type MeterLevel,
  type MeterProps,
} from "@/components/ui/cilo/meter/meter";

type MeterRingSize = "sm" | "default" | "lg";

interface ProgressRingLabels {
  indeterminate: string;
}

type MeterRingProps = MeterProps & {
  size?: MeterRingSize;
};

type ProgressRingProps = ProgressPrimitive.Root.Props & {
  size?: MeterRingSize;
  labels?: Partial<ProgressRingLabels>;
};

interface RingContextValue {
  slot: "meter-ring" | "progress-ring";
  // The share of the circle drawn, 0 to 100; null when there is no value to draw.
  percent: number | null;
  indeterminate: boolean;
  level: MeterLevel | undefined;
}

// The words the ring writes; a ProgressRing's labels prop replaces them.
const PROGRESS_RING_LABELS: ProgressRingLabels = {
  indeterminate: "In progress",
};

const RingContext = React.createContext<RingContextValue | undefined>(
  undefined,
);

function useRing(part: string) {
  const context = React.useContext(RingContext);
  if (!context) {
    throw new Error(
      `${part} must be used within a <MeterRing /> or a <ProgressRing />`,
    );
  }

  return context;
}

// The meter's reading for the ring's parts; the root says the words of a reading off the scale.
function MeterRingBody({ children }: { children?: React.ReactNode }) {
  const { reading } = useMeter();
  const ring = React.useMemo<RingContextValue>(
    () => ({
      slot: "meter-ring",
      percent: reading.clamped === null ? null : reading.percent,
      indeterminate: false,
      level: reading.level,
    }),
    [reading],
  );

  return (
    <RingContext.Provider value={ring}>
      {children ?? (
        <>
          <MeterRingTrack />
          <MeterRingIndicator />
        </>
      )}
    </RingContext.Provider>
  );
}

function MeterRing({
  className,
  size = "default",
  children,
  ...props
}: MeterRingProps) {
  return (
    <MeterRoot
      data-slot="meter-ring"
      data-size={size}
      className={cn(
        "relative inline-flex size-6 shrink-0 items-center justify-center data-[size=lg]:size-8 data-[size=sm]:size-4",
        className,
      )}
      {...props}
    >
      <MeterRingBody>{children}</MeterRingBody>
    </MeterRoot>
  );
}

// Base UI's Progress with the meter's ring: a null value spins, and is said as in progress.
function ProgressRing({
  className,
  size = "default",
  children,
  value,
  min = 0,
  max = 100,
  labels: labelsProp,
  getAriaValueText,
  ...props
}: ProgressRingProps) {
  const indeterminateLabel =
    labelsProp?.indeterminate ?? PROGRESS_RING_LABELS.indeterminate;
  const reading = meterReading({ value, min, max });
  const invalid = reading.kind === "invalid-range";
  const indeterminate = reading.clamped === null;

  // Logged once per mount, after render; the ring then spins and says it is in progress.
  const reported = React.useRef(false);
  React.useEffect(() => {
    if (!invalid || reported.current) return;
    reported.current = true;
    console.error(
      `<ProgressRing /> needs finite min and max with min below max; got min ${min} and max ${max}. The ring shows an unknown amount.`,
    );
  }, [invalid, min, max]);
  const ring = React.useMemo<RingContextValue>(
    () => ({
      slot: "progress-ring",
      percent: indeterminate ? null : reading.percent,
      indeterminate,
      level: undefined,
    }),
    [indeterminate, reading.percent],
  );

  return (
    <ProgressPrimitive.Root
      data-slot="progress-ring"
      data-size={size}
      value={invalid ? null : value}
      min={invalid ? 0 : min}
      max={invalid ? 100 : max}
      getAriaValueText={
        getAriaValueText ??
        ((formatted, raw) =>
          raw != null && Number.isFinite(raw) ? formatted : indeterminateLabel)
      }
      className={cn(
        "relative inline-flex size-6 shrink-0 items-center justify-center data-[size=lg]:size-8 data-[size=sm]:size-4",
        className,
      )}
      {...props}
    >
      <RingContext.Provider value={ring}>
        {children ?? (
          <>
            <MeterRingTrack />
            <MeterRingIndicator />
          </>
        )}
      </RingContext.Provider>
    </ProgressPrimitive.Root>
  );
}

// The full circle under the value. An unknown reading dashes it in a visible colour, and
// so does a spinning ring when motion is reduced: neither may read as a value.
function MeterRingTrack({ className, ...props }: React.ComponentProps<"svg">) {
  const ring = useRing("MeterRingTrack");
  const unknown = ring.percent === null && !ring.indeterminate;

  return (
    <svg
      data-slot={`${ring.slot}-track`}
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(
        "stroke-muted absolute inset-0 size-full -rotate-90 fill-none",
        unknown && "stroke-muted-foreground",
        className,
      )}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        strokeWidth="3"
        strokeDasharray={unknown ? "3 3" : undefined}
        className={cn(ring.indeterminate && "motion-reduce:hidden")}
      />
      {ring.indeterminate ? (
        <circle
          cx="12"
          cy="12"
          r="10"
          strokeWidth="3"
          strokeDasharray="3 3"
          className="stroke-muted-foreground hidden motion-reduce:inline"
        />
      ) : null}
    </svg>
  );
}

// The arc from 12 o'clock, clockwise in either direction. A value ends square, since a round
// cap would overstate it; only the spinning arc is rounded. Nothing is drawn at 0.
function MeterRingIndicator({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  const ring = useRing("MeterRingIndicator");
  if (!ring.indeterminate && !ring.percent) return null;

  return (
    <svg
      data-slot={`${ring.slot}-indicator`}
      data-level={ring.level}
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(
        "stroke-primary data-[level=critical]:stroke-destructive absolute inset-0 size-full -rotate-90 fill-none",
        ring.indeterminate && "motion-safe:animate-spin motion-reduce:hidden",
        className,
      )}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        strokeWidth="3"
        pathLength={100}
        strokeDasharray={`${ring.indeterminate ? 25 : ring.percent} 100`}
        strokeLinecap={ring.indeterminate ? "round" : "butt"}
      />
    </svg>
  );
}

// What sits in the middle of the ring: decoration, kept from assistive tech in every kind.
function MeterRingContent({
  className,
  ...props
}: React.ComponentProps<"span">) {
  const ring = useRing("MeterRingContent");

  return (
    <span
      data-slot={`${ring.slot}-content`}
      aria-hidden
      className={cn(
        "relative flex items-center justify-center [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

export {
  MeterRing,
  ProgressRing,
  MeterRingTrack,
  MeterRingIndicator,
  MeterRingContent,
  PROGRESS_RING_LABELS,
};
export type {
  MeterRingProps,
  ProgressRingProps,
  ProgressRingLabels,
  MeterRingSize,
};
