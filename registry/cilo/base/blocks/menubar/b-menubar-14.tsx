"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";

const PARAGRAPHS = [
  "Revenue held steady through the quarter while support volume fell for the third month in a row.",
  "Next quarter we move the onboarding checklist into the product and retire the welcome email.",
];

type Zoom = "75" | "100" | "125";

const WORDS = "32 words";

// Checked rows keep the menu open, so several settings change in one visit;
// the page beside the bar shows each one at once.
function MenubarLiveView() {
  const [ruler, setRuler] = React.useState(true);
  const [marks, setMarks] = React.useState(false);
  const [wordCount, setWordCount] = React.useState(false);
  const [zoom, setZoom] = React.useState<Zoom>("100");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Menubar className="w-fit">
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent className="w-48">
            <MenubarGroup>
              <MenubarCheckboxItem checked={ruler} onCheckedChange={setRuler}>
                Ruler
              </MenubarCheckboxItem>
              <MenubarCheckboxItem checked={marks} onCheckedChange={setMarks}>
                Paragraph Marks
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                checked={wordCount}
                onCheckedChange={setWordCount}
              >
                Word Count
              </MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel inset>Zoom</MenubarLabel>
              <MenubarRadioGroup
                value={zoom}
                onValueChange={(value) => setZoom(value as Zoom)}
              >
                <MenubarRadioItem inset value="75">
                  75%
                </MenubarRadioItem>
                <MenubarRadioItem inset value="100">
                  100%
                </MenubarRadioItem>
                <MenubarRadioItem inset value="125">
                  125%
                </MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <section
        aria-label="Quarterly notes"
        className="flex flex-col gap-2 rounded-lg border p-4"
      >
        {ruler && (
          <div
            aria-hidden="true"
            className="flex justify-between border-b pb-1 text-xs text-muted-foreground tabular-nums"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((inch) => (
              <span key={inch}>{inch}</span>
            ))}
          </div>
        )}
        <div
          className={cn(
            "flex flex-col gap-2",
            zoom === "75" && "text-xs",
            zoom === "100" && "text-sm",
            zoom === "125" && "text-base",
          )}
        >
          {PARAGRAPHS.map((text) => (
            <p key={text}>
              {text}
              {marks && (
                <span aria-hidden="true" className="text-muted-foreground">
                  {" ¶"}
                </span>
              )}
            </p>
          ))}
        </div>
        <p className="flex justify-between text-xs text-muted-foreground tabular-nums">
          <span>{wordCount ? WORDS : ""}</span>
          <span>{zoom}%</span>
        </p>
      </section>
    </div>
  );
}

export { MenubarLiveView };
