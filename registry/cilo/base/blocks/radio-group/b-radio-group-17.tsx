"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Spinner } from "@/components/ui/spinner";

type Theme = "light" | "dark" | "system";
type Status = "idle" | "saving" | "saved" | "failed";

const OPTIONS: { value: Theme; title: string; line: string }[] = [
  {
    value: "light",
    title: "Light",
    line: "White pages and dark ink, best by day",
  },
  {
    value: "dark",
    title: "Dark",
    line: "Easier on the eyes at an evening knit night",
  },
  {
    value: "system",
    title: "Match my device",
    line: "Follows your device's own setting",
  },
];

// A stand-in for the request that stores the choice; swap in your own.
async function saveTheme(_theme: Theme) {
  await new Promise((resolve) => setTimeout(resolve, 600));
}

const DARK = "(prefers-color-scheme: dark)";

function subscribe(change: () => void) {
  const query = window.matchMedia?.(DARK);
  query?.addEventListener("change", change);

  return () => query?.removeEventListener("change", change);
}

// The shop's yarns on the product, the first one ringed in the theme's accent.
const YARNS = ["harbour", "gorse", "seaglass", "rowan"] as const;

// Three columns of Vs, four rows down: the knitted fabric, small.
const STITCHES = [0, 1, 2, 3]
  .flatMap((row) =>
    [0, 1, 2].map((col) => `M${13 + col * 8} ${26 + row * 7}l3 4 3-4`),
  )
  .join("");

// Each preview is a picture of its theme, so its paints stay fixed whatever the page wears.
function Page({ look }: { look: "light" | "dark" }) {
  const dark = look === "dark";

  return (
    <g>
      <rect
        x="0.5"
        y="0.5"
        width="95"
        height="63"
        rx="6"
        className={cn(
          dark
            ? "fill-radio-group-night stroke-radio-group-night-edge"
            : "fill-radio-group-paper stroke-radio-group-paper-edge",
        )}
      />
      <rect
        x="7"
        y="6.5"
        width="5"
        height="5"
        rx="1.2"
        className={cn(
          dark ? "fill-radio-group-paper" : "fill-radio-group-night",
        )}
      />
      <rect
        x="16"
        y="8"
        width="11"
        height="2"
        rx="1"
        className={cn(
          dark ? "fill-radio-group-night-mute" : "fill-radio-group-paper-mute",
        )}
      />
      <rect
        x="30"
        y="8"
        width="9"
        height="2"
        rx="1"
        className={cn(
          dark ? "fill-radio-group-night-mute" : "fill-radio-group-paper-mute",
        )}
      />
      <rect
        x="42"
        y="8"
        width="9"
        height="2"
        rx="1"
        className={cn(
          dark ? "fill-radio-group-night-mute" : "fill-radio-group-paper-mute",
        )}
      />
      <rect
        x="7"
        y="18"
        width="34"
        height="39"
        rx="3"
        className="fill-radio-group-harbour"
      />
      <path
        d={STITCHES}
        fill="none"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-radio-group-stitch"
      />
      <rect
        x="47"
        y="19"
        width="38"
        height="3"
        rx="1.5"
        className={cn(
          dark ? "fill-radio-group-paper" : "fill-radio-group-night",
        )}
      />
      <rect
        x="47"
        y="25.5"
        width="20"
        height="2.5"
        rx="1.25"
        className={cn(
          dark ? "fill-radio-group-night-mute" : "fill-radio-group-paper-mute",
        )}
      />
      {YARNS.map((yarn, i) => (
        <circle
          key={yarn}
          cx={50 + i * 8}
          cy={36}
          r={2.6}
          className={cn(
            yarn === "harbour" && "fill-radio-group-harbour",
            yarn === "gorse" && "fill-radio-group-gorse",
            yarn === "seaglass" && "fill-radio-group-seaglass",
            yarn === "rowan" && "fill-radio-group-rowan",
          )}
        />
      ))}
      <circle
        cx={50}
        cy={36}
        r={4.3}
        fill="none"
        strokeWidth="1"
        className={cn(
          dark
            ? "stroke-radio-group-night-accent"
            : "stroke-radio-group-day-accent",
        )}
      />
      <rect
        x="47"
        y="47"
        width="28"
        height="8"
        rx="2"
        className={cn(
          dark
            ? "fill-radio-group-night-accent"
            : "fill-radio-group-day-accent",
        )}
      />
    </g>
  );
}

// The shop's page in each theme; "Match my device" is light above the diagonal, dark below.
function Preview({ theme }: { theme: Theme }) {
  const clip = `look-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 96 64"
      aria-hidden="true"
      className="block h-18 w-27 shrink-0 @md/look:h-auto @md/look:w-full"
    >
      {theme === "system" ? (
        <>
          <defs>
            <clipPath id={clip}>
              <path d="M96 0V64H0Z" />
            </clipPath>
          </defs>
          <Page look="light" />
          <g clipPath={`url(#${clip})`}>
            <Page look="dark" />
          </g>
        </>
      ) : (
        <Page look={theme} />
      )}
    </svg>
  );
}

// Choosing a card saves it, with no Save button; a quick run through all three is one
// save that reads the latest choice again as it lands and carries on until the two agree.
function AppearancePicker() {
  const legend = React.useId();
  const [theme, setTheme] = React.useState<Theme>("system");
  const [status, setStatus] = React.useState<Status>("idle");
  const latest = React.useRef<Theme>(theme);
  const saving = React.useRef(false);
  // The device's own setting is read once the page has hydrated: the server cannot know it.
  const device = React.useSyncExternalStore(
    subscribe,
    () => (window.matchMedia?.(DARK).matches ? "dark" : "light"),
    () => null,
  );

  async function choose(next: Theme) {
    latest.current = next;
    setTheme(next);
    if (saving.current) return;
    saving.current = true;
    setStatus("saving");
    let sent = next;
    // A failed request keeps the choice and says so; the next choice saves again.
    try {
      for (;;) {
        await saveTheme(sent);
        if (latest.current === sent) break;
        sent = latest.current;
      }
      setStatus("saved");
    } catch {
      setStatus("failed");
    } finally {
      saving.current = false;
    }
  }

  let line = "Saves as you choose";
  if (status === "saving") line = "Saving";
  if (status === "saved")
    line =
      theme === "system"
        ? "Saved. Each device follows its own setting"
        : `Saved. Spindle is ${theme} on every device`;
  if (status === "failed") line = "Not saved";

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader className="border-b">
        <CardTitle>Appearance</CardTitle>
      </CardHeader>
      <CardContent className="@container/look">
        <FieldSet>
          <FieldLegend id={legend} variant="label">
            Theme
          </FieldLegend>
          <FieldDescription>
            For the shop and your pattern library, on this account.
          </FieldDescription>
          <RadioGroup
            value={theme}
            onValueChange={(value) => void choose(value as Theme)}
            aria-labelledby={legend}
            className="@md/look:grid-cols-3"
          >
            {OPTIONS.map((option) => {
              const id = `${legend}-${option.value}`;

              return (
                <FieldLabel key={option.value} htmlFor={id}>
                  <Field
                    orientation="horizontal"
                    className="relative items-center @md/look:flex-col @md/look:items-start"
                  >
                    <Preview theme={option.value} />
                    <FieldContent>
                      <FieldTitle>{option.title}</FieldTitle>
                      <FieldDescription>
                        {option.value === "system" && device
                          ? `Follows your device, ${device} at the moment`
                          : option.line}
                      </FieldDescription>
                    </FieldContent>
                    <RadioGroupItem
                      value={option.value}
                      id={id}
                      className="@md/look:absolute @md/look:end-3 @md/look:top-3"
                    />
                  </Field>
                </FieldLabel>
              );
            })}
          </RadioGroup>
        </FieldSet>
      </CardContent>
      <CardFooter>
        <span
          aria-live="polite"
          className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground"
        >
          {status === "saving" && <Spinner aria-hidden="true" />}
          {status === "saved" && (
            <IconPlaceholder
              lucide="Check"
              tabler="IconCheck"
              hugeicons="Tick02Icon"
              phosphor="CheckIcon"
              remixicon="RiCheckLine"
              aria-hidden="true"
              className="size-4 text-foreground"
            />
          )}
          <span className="truncate">{line}</span>
        </span>
      </CardFooter>
    </Card>
  );
}

export { AppearancePicker };
