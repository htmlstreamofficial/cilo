"use client";

import * as React from "react";

import { mergeProps } from "@base-ui/react/merge-props";
import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

import { cn } from "@/lib/utils";
import { ProgressIndicator, ProgressTrack } from "@/components/ui/progress";

type MeterLevel = "optimum" | "suboptimum" | "critical";
type MeterReadingKind =
  "value" | "unknown" | "invalid-range" | "above" | "below";

interface MeterLabels {
  unavailable: string;
  aboveRange: string;
  belowRange: string;
}

interface MeterReadingInput {
  value: number | null | undefined;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
}

interface MeterReading {
  kind: MeterReadingKind;
  // The value as given when it is a finite number, else null.
  value: number | null;
  min: number;
  max: number;
  // The value held within the range: null without a reading or a valid range.
  clamped: number | null;
  // Where the clamped value sits in the range, 0 to 100; 0 without a reading.
  percent: number;
  level: MeterLevel | undefined;
}

type MeterProps = Omit<MeterPrimitive.Root.Props, "value"> & {
  value: number | null;
  low?: number;
  high?: number;
  optimum?: number;
  labels?: Partial<MeterLabels>;
};

type MeterValueProps = Omit<MeterPrimitive.Value.Props, "children"> & {
  children?: (
    formatted: string,
    value: number | null,
    reading: MeterReading,
  ) => React.ReactNode;
};

interface MeterContextValue {
  reading: MeterReading;
  labels: MeterLabels;
  // The words shown and spoken when there is no reading on the scale; null for a reading.
  text: string | null;
  // The reading as given, formatted, or the unavailable word: what a value render function gets.
  formatted: string;
}

// The words the component writes; a meter's labels prop replaces any of them.
const METER_LABELS: MeterLabels = {
  unavailable: "Unavailable",
  aboveRange: "Above range",
  belowRange: "Below range",
};

const MeterContext = React.createContext<MeterContextValue | undefined>(
  undefined,
);

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

// The native meter's regions, with Chromium's edges: a bound belongs to the region nearer the optimum.
function meterLevel(
  value: number,
  { min, max, low, high, optimum }: Required<Omit<MeterReadingInput, "value">>,
): MeterLevel {
  const lowBound = clamp(low, min, max);
  const highBound = Math.max(lowBound, clamp(high, min, max));
  const best = clamp(optimum, min, max);

  if (best < lowBound) {
    if (value <= lowBound) return "optimum";
    return value <= highBound ? "suboptimum" : "critical";
  }
  if (best > highBound) {
    if (value >= highBound) return "optimum";
    return value >= lowBound ? "suboptimum" : "critical";
  }

  return value >= lowBound && value <= highBound ? "optimum" : "suboptimum";
}

// One reading for the bar and the ring: unknown and out-of-range values are never shown as a
// clamped number, and a level exists only when low or high is given.
function meterReading({
  value,
  min = 0,
  max = 100,
  low,
  high,
  optimum,
}: MeterReadingInput): MeterReading {
  const given =
    typeof value === "number" && Number.isFinite(value) ? value : null;
  if (!Number.isFinite(min) || !Number.isFinite(max) || min >= max) {
    return {
      kind: "invalid-range",
      value: given,
      min,
      max,
      clamped: null,
      percent: 0,
      level: undefined,
    };
  }
  if (given === null) {
    return {
      kind: "unknown",
      value: null,
      min,
      max,
      clamped: null,
      percent: 0,
      level: undefined,
    };
  }

  const clamped = clamp(given, min, max);
  const kind: MeterReadingKind =
    given > max ? "above" : given < min ? "below" : "value";
  const level =
    low === undefined && high === undefined
      ? undefined
      : meterLevel(clamped, {
          min,
          max,
          low: low ?? min,
          high: high ?? max,
          optimum: optimum ?? (min + max) / 2,
        });

  return {
    kind,
    value: given,
    min,
    max,
    clamped,
    percent: ((clamped - min) * 100) / (max - min),
    level,
  };
}

// Base UI formats the clamped value; out of range the component formats the reading as given.
function formatReading(
  reading: MeterReading,
  format: Intl.NumberFormatOptions | undefined,
  locale: Intl.LocalesArgument | undefined,
) {
  const value = reading.value ?? reading.min;
  if (format) return new Intl.NumberFormat(locale, format).format(value);

  return new Intl.NumberFormat(locale, { style: "percent" }).format(
    (value - reading.min) / (reading.max - reading.min),
  );
}

function readingText(
  reading: MeterReading,
  labels: MeterLabels,
  formatted: string,
) {
  if (reading.kind === "value") return null;
  if (reading.clamped === null) return labels.unavailable;

  const word = reading.kind === "above" ? labels.aboveRange : labels.belowRange;

  return `${formatted} · ${word}`;
}

function useMeter() {
  const context = React.useContext(MeterContext);
  if (!context) {
    throw new Error("useMeter must be used within a <Meter />");
  }

  return context;
}

// Base UI's root adds a hidden "x" for VoiceOver, presentational only inside role meter: without
// a reading the root is a group, so the root's own children replace Base UI's.
function withoutReadingChildren(
  render: MeterPrimitive.Root.Props["render"],
  children: React.ReactNode,
): NonNullable<MeterPrimitive.Root.Props["render"]> {
  return function renderRoot(renderProps, state) {
    const props = { ...renderProps, children };
    if (typeof render === "function") return render(props, state);
    // Merged as Base UI merges an element: its own props win, the root's ref stays.
    if (render) {
      const merged = mergeProps<"div">(
        props,
        render.props as React.ComponentProps<"div">,
      );

      return React.cloneElement(
        render as React.ReactElement<React.ComponentProps<"div">>,
        { ...merged, ref: props.ref },
      );
    }

    return <div {...props} />;
  };
}

// The root alone, for parts that draw the reading another way (the ring); Meter adds the bar.
function MeterRoot({
  value,
  min = 0,
  max = 100,
  low,
  high,
  optimum,
  format,
  locale,
  labels: labelsProp,
  render,
  children,
  ...props
}: MeterProps) {
  const reading = React.useMemo(
    () => meterReading({ value, min, max, low, high, optimum }),
    [value, min, max, low, high, optimum],
  );
  // Per key, so a wrapper forwarding an unset label keeps the default word.
  const labels = React.useMemo<MeterLabels>(
    () => ({
      unavailable: labelsProp?.unavailable ?? METER_LABELS.unavailable,
      aboveRange: labelsProp?.aboveRange ?? METER_LABELS.aboveRange,
      belowRange: labelsProp?.belowRange ?? METER_LABELS.belowRange,
    }),
    [labelsProp?.unavailable, labelsProp?.aboveRange, labelsProp?.belowRange],
  );
  const formatted =
    reading.clamped === null
      ? labels.unavailable
      : formatReading(reading, format, locale);
  const text = readingText(reading, labels, formatted);
  const context = React.useMemo<MeterContextValue>(
    () => ({ reading, labels, text, formatted }),
    [reading, labels, text, formatted],
  );

  // Logged once per mount, after render, so StrictMode and re-renders add nothing.
  const reported = React.useRef(false);
  const invalid = reading.kind === "invalid-range";
  React.useEffect(() => {
    if (!invalid || reported.current) return;
    reported.current = true;
    console.error(
      `<Meter /> needs finite min and max with min below max; got min ${min} and max ${max}. The meter shows its unavailable label.`,
    );
  }, [invalid, min, max]);

  const isReading = reading.kind === "value";

  return (
    <MeterContext.Provider value={context}>
      <MeterPrimitive.Root
        data-slot="meter"
        data-level={reading.level}
        data-out-of-range={
          reading.kind === "above" || reading.kind === "below"
            ? reading.kind
            : undefined
        }
        data-unknown={reading.clamped === null ? "" : undefined}
        value={reading.clamped ?? 0}
        min={invalid ? 0 : min}
        max={invalid ? 100 : max}
        format={format}
        locale={locale}
        render={
          isReading
            ? render
            : withoutReadingChildren(
                render,
                <>
                  {children}
                  <span className="sr-only">{text}</span>
                </>,
              )
        }
        {...props}
        {...(isReading
          ? null
          : {
              role: "group",
              "aria-valuenow": undefined,
              "aria-valuemin": undefined,
              "aria-valuemax": undefined,
              "aria-valuetext": undefined,
            })}
      >
        {children}
      </MeterPrimitive.Root>
    </MeterContext.Provider>
  );
}

function Meter({ className, children, ...props }: MeterProps) {
  return (
    <MeterRoot className={cn("flex flex-wrap gap-3", className)} {...props}>
      {children}
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </MeterRoot>
  );
}

function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  );
}

// Base UI's value in every kind, hidden as it is while the root says the reading. Past the range
// a value function still runs, the range's word after it; without a reading the words stand alone.
function MeterValue({ className, children, ...props }: MeterValueProps) {
  const { reading, labels, text, formatted } = useMeter();
  const word = reading.kind === "above" ? labels.aboveRange : labels.belowRange;

  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      className={cn(
        "text-muted-foreground ms-auto text-sm tabular-nums",
        className,
      )}
      {...props}
    >
      {(value, raw) => {
        if (text === null) {
          return children ? children(value, raw, reading) : value;
        }
        if (!children || reading.clamped === null) return text;

        return (
          <>
            {children(formatted, reading.value, reading)} · {word}
          </>
        );
      }}
    </MeterPrimitive.Value>
  );
}

// The stock Progress track in a Progress root kept from assistive tech: the bar takes the
// project's style while the meter alone speaks. Without a reading no track is drawn.
function MeterTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  const { reading } = useMeter();
  if (reading.clamped === null) return null;

  return (
    <ProgressPrimitive.Root
      aria-hidden
      value={reading.clamped}
      min={reading.min}
      max={reading.max}
      className="contents"
    >
      <ProgressTrack
        data-slot="meter-track"
        className={cn("forced-colors:border", className)}
        {...props}
      />
    </ProgressPrimitive.Root>
  );
}

// The fill ends with a border in forced colours, where a background is not drawn.
function MeterIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  const { reading } = useMeter();

  return (
    <ProgressIndicator
      data-slot="meter-indicator"
      data-level={reading.level}
      className={cn(
        "data-[level=critical]:bg-destructive forced-colors:border motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export {
  Meter,
  MeterRoot,
  MeterLabel,
  MeterValue,
  MeterTrack,
  MeterIndicator,
  METER_LABELS,
  meterReading,
  useMeter,
};
export type {
  MeterProps,
  MeterValueProps,
  MeterLabels,
  MeterLevel,
  MeterReading,
  MeterReadingKind,
};
