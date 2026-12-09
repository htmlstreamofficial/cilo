"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const FROM = 6 * 60;
const TO = 24 * 60;
const STEP = 5;
const NOW = 10 * 60 + 40;
// Minutes of the day per second of play: the whole afternoon passes in a few seconds.
const RATE = 90;
const HOURS = [6, 12, 18, 24];

function hourName(hour: number) {
  return `${hour % 12 || 12} ${hour % 24 < 12 ? "AM" : "PM"}`;
}

function clock(minutes: number) {
  const hour = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, "0");

  return `${hour % 12 || 12}:${rest} ${hour % 24 < 12 ? "AM" : "PM"}`;
}

// A point on the track, measured between the thumb's first and last centre.
function at(minutes: number) {
  const share = (minutes - FROM) / (TO - FROM);

  return `calc(var(--thumb-inset) + (100% - 2 * var(--thumb-inset)) * ${share})`;
}

// Play runs the day linearly and stops at midnight; any drag or key on the slider takes
// the clock back. The time joins the label in aria-labelledby, as the stock thumb has no valuetext.
function TimeScrubberSlider() {
  const labelId = React.useId();
  const timeId = React.useId();
  const [time, setTime] = React.useState(NOW);
  const [playing, setPlaying] = React.useState(false);
  const sliderRef = React.useRef<HTMLDivElement>(null);
  const [inset, setInset] = React.useState(0);
  const latest = React.useRef(time);
  const backToNow = React.useRef(false);

  React.useEffect(() => {
    latest.current = time;
  }, [time]);

  // The thumb stays inside the track, so its centres run half a thumb in from
  // each end; the ticks take that inset from the thumb the style renders.
  React.useEffect(() => {
    const thumb = sliderRef.current?.querySelector("[data-slot=slider-thumb]");
    if (!thumb || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      setInset(thumb.getBoundingClientRect().width / 2);
    });
    observer.observe(thumb);

    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    let exact = latest.current;
    const tick = (now: number) => {
      exact = Math.min(TO, exact + ((now - last) / 1000) * RATE);
      last = now;
      setTime(Math.round(exact / STEP) * STEP);
      if (exact >= TO) setPlaying(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // Back to now leaves once the clock is back, so the focus it dropped goes to the thumb,
  // where the scrubbing goes on; focus held elsewhere stays.
  React.useLayoutEffect(() => {
    if (!backToNow.current) return;
    backToNow.current = false;
    const active = document.activeElement;
    if (!active || active === document.body)
      sliderRef.current
        ?.querySelector<HTMLElement>("[data-slot=slider-thumb] input")
        ?.focus({ preventScroll: true });
  });

  const readout = time === NOW ? `Now, ${clock(time)}` : `At ${clock(time)}`;

  return (
    <div className="grid w-full max-w-md gap-3">
      <div className="flex items-center justify-between gap-2">
        <Label id={labelId}>Time of day</Label>
        <span id={timeId} className="text-sm font-medium tabular-nums">
          {readout}
        </span>
      </div>
      <div className="flex items-start gap-3">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={playing ? "Pause the day" : "Play the day"}
          onClick={() => {
            if (!playing && time >= TO) setTime(FROM);
            setPlaying(!playing);
          }}
        >
          {playing ? (
            <IconPlaceholder
              lucide="PauseIcon"
              hugeicons="PauseIcon"
              phosphor="PauseIcon"
              tabler="IconPlayerPause"
              remixicon="RiPauseFill"
            />
          ) : (
            <IconPlaceholder
              lucide="PlayIcon"
              hugeicons="PlayIcon"
              phosphor="PlayIcon"
              tabler="IconPlayerPlay"
              remixicon="RiPlayFill"
            />
          )}
        </Button>
        <div
          ref={sliderRef}
          style={{ "--thumb-inset": `${inset}px` } as React.CSSProperties}
          className="grid flex-1 gap-1 pt-2.5"
        >
          <Slider
            aria-labelledby={`${labelId} ${timeId}`}
            value={[time]}
            onValueChange={(next) => {
              setPlaying(false);
              setTime((next as number[])[0] ?? FROM);
            }}
            min={FROM}
            max={TO}
            step={STEP}
          />
          <div aria-hidden="true" className="relative h-1.5">
            <span
              style={{ "--at": at(NOW) } as React.CSSProperties}
              className="absolute start-(--at) top-0 h-1.5 w-px bg-foreground"
            />
          </div>
          <div
            aria-hidden="true"
            className="relative h-4 text-xs text-muted-foreground"
          >
            {HOURS.map((hour, index) => (
              <span
                key={hour}
                style={{ "--at": at(hour * 60) } as React.CSSProperties}
                className={cn(
                  "absolute start-(--at) whitespace-nowrap tabular-nums",
                  index === HOURS.length - 1 &&
                    "-translate-x-full rtl:translate-x-full",
                  index > 0 &&
                    index < HOURS.length - 1 &&
                    "-translate-x-1/2 rtl:translate-x-1/2",
                )}
              >
                {hourName(hour)}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <p className="text-sm text-muted-foreground">
          Now is {clock(NOW)}, the tick under the track.
        </p>
        {time !== NOW && (
          <Button
            variant="link"
            size="sm"
            className="h-auto p-0"
            onClick={() => {
              backToNow.current = true;
              setPlaying(false);
              setTime(NOW);
            }}
          >
            Back to now
          </Button>
        )}
      </div>
      <span aria-live="polite" className="sr-only">
        {playing ? "" : readout}
      </span>
    </div>
  );
}

export { TimeScrubberSlider };
