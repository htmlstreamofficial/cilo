"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const SENDER = "Dana Ortiz";
const DURATION = 38;

// Decorative amplitudes of the recording; the Slider is the one progress cue.
const WAVEFORM = [
  0.3, 0.5, 0.8, 0.6, 0.4, 0.7, 1, 0.8, 0.5, 0.3, 0.6, 0.9, 0.7, 0.4, 0.2, 0.5,
  0.8, 1, 0.6, 0.4, 0.7, 0.5, 0.3, 0.6, 0.8, 0.4, 0.3, 0.2,
];

// A fixed locale, so the server and the browser format the same text.
const LOCALE = "en-US";

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// The clock stands in for an <audio> element: play()/pause() on the button,
// timeupdate into position, and seeking writes currentTime.
function VoiceMessageBubble({ interval = 1000 }: { interval?: number }) {
  const seekId = React.useId();
  const [playback, setPlayback] = React.useState({
    playing: false,
    position: 0,
  });
  const { playing, position } = playback;

  React.useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () =>
        setPlayback((current) => {
          // A tick queued before Pause or the end may land after it; it changes nothing.
          if (!current.playing) return current;

          return current.position + 1 >= DURATION
            ? { playing: false, position: 0 }
            : { playing: true, position: current.position + 1 };
        }),
      interval,
    );

    return () => clearInterval(timer);
  }, [interval, playing]);

  return (
    <Bubble variant="outline">
      <BubbleContent>
        <div className="flex w-64 items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            aria-label={`${playing ? "Pause" : "Play"} voice message from ${SENDER}`}
            onClick={() =>
              setPlayback((current) => ({
                ...current,
                playing: !current.playing,
              }))
            }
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
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div
              aria-hidden="true"
              className="flex h-6 items-center gap-px text-muted-foreground"
            >
              {WAVEFORM.map((amplitude, index) => (
                <span
                  key={index}
                  style={
                    {
                      "--bar-h": `${amplitude * 100}%`,
                    } as React.CSSProperties
                  }
                  className="h-(--bar-h) w-0.5 rounded-full bg-current"
                />
              ))}
            </div>
            <span id={seekId} className="sr-only">
              Seek voice message from {SENDER}
            </span>
            <Slider
              aria-labelledby={seekId}
              value={[position]}
              onValueChange={(next) => {
                const [seconds = 0] = next as number[];
                setPlayback((current) => ({ ...current, position: seconds }));
              }}
              min={0}
              max={DURATION}
              step={1}
              format={{ style: "unit", unit: "second", unitDisplay: "long" }}
              locale={LOCALE}
            />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">
            {formatTime(position)} / {formatTime(DURATION)}
          </span>
        </div>
      </BubbleContent>
    </Bubble>
  );
}

export { VoiceMessageBubble };
