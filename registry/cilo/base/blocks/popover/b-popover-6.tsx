import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// inline-start/inline-end follow the writing direction; left/right stay physical.
const ROWS = [
  [
    { side: "inline-start", label: "Inline Start" },
    { side: "left", label: "Left" },
    { side: "top", label: "Top" },
  ],
  [
    { side: "bottom", label: "Bottom" },
    { side: "right", label: "Right" },
    { side: "inline-end", label: "Inline End" },
  ],
] as const;

function PopoverSides() {
  return (
    <div className="flex flex-col gap-2">
      {ROWS.map((row) => (
        <div key={row[0].side} className="flex flex-wrap gap-2">
          {row.map(({ side, label }) => (
            <Popover key={side}>
              <PopoverTrigger
                render={<Button variant="outline" className="w-fit" />}
              >
                {label}
              </PopoverTrigger>
              <PopoverContent
                side={side}
                aria-label={`Popover on ${label.toLowerCase()}`}
                className="w-40"
              >
                <p>Popover on {label.toLowerCase()}</p>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      ))}
    </div>
  );
}

export { PopoverSides };
