"use client";

import * as React from "react";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

type Photo = {
  id: string;
  name: string;
  taken: number;
};

const PHOTOS: Photo[] = [
  { id: "p1", name: "footing.jpg", taken: 3 },
  { id: "p2", name: "rebar.jpg", taken: 5 },
  { id: "p3", name: "formwork.jpg", taken: 4 },
  { id: "p4", name: "pour.jpg", taken: 8 },
  { id: "p5", name: "cure.jpg", taken: 9 },
  { id: "p6", name: "stripping.jpg", taken: 12 },
];

const COLUMNS = 3;

const STEPS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -COLUMNS,
  ArrowDown: COLUMNS,
};

// Shift+F10 and the menu key open the menu at the focused tile itself, never
// at wherever the pointer last was.
function openMenuFromKeyboard(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key !== "ContextMenu" && !(event.shiftKey && event.key === "F10")) {
    return;
  }
  event.preventDefault();
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.dispatchEvent(
    new MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2,
    }),
  );
}

// A photo's menu acts on that photo; the empty space around the photos opens
// the folder's own menu, never the last photo touched.
function KeyboardTilesContextMenu() {
  const [sort, setSort] = React.useState("name");
  const [cover, setCover] = React.useState("p1");
  const [focusedId, setFocusedId] = React.useState("p1");
  const [status, setStatus] = React.useState("");
  const tileRefs = React.useRef(new Map<string, HTMLButtonElement>());

  const photos = [...PHOTOS].sort((a, b) =>
    sort === "name" ? a.name.localeCompare(b.name) : b.taken - a.taken,
  );

  function move(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const step = STEPS[event.key];
    if (step === undefined) {
      openMenuFromKeyboard(event);
      return;
    }
    event.preventDefault();
    const next = photos[index + step];
    if (!next) return;
    setFocusedId(next.id);
    tileRefs.current.get(next.id)?.focus();
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ContextMenu>
        <ContextMenuTrigger className="rounded-xl border border-dashed">
          <div
            role="group"
            aria-label="Site photos"
            className="grid grid-cols-3 gap-2 p-3"
          >
            {photos.map((photo, index) => (
              <ContextMenu key={photo.id}>
                {/* The open menu keeps a ring on its tile (group-data-popup-open). */}
                <ContextMenuTrigger className="group flex">
                  <button
                    type="button"
                    ref={(node) => {
                      if (node) tileRefs.current.set(photo.id, node);
                      else tileRefs.current.delete(photo.id);
                    }}
                    tabIndex={photo.id === focusedId ? 0 : -1}
                    onFocus={() => setFocusedId(photo.id)}
                    onKeyDown={(event) => move(event, index)}
                    onClick={() => setStatus(`Opened ${photo.name}.`)}
                    className="flex aspect-square w-full min-w-0 flex-col items-start justify-end rounded-lg bg-muted p-2 text-start text-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/50 group-data-popup-open:ring-2 group-data-popup-open:ring-ring"
                  >
                    {photo.id === cover && (
                      <span className="text-muted-foreground">Cover</span>
                    )}
                    <span className="w-full truncate">{photo.name}</span>
                  </button>
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuGroup>
                    <ContextMenuLabel>{photo.name}</ContextMenuLabel>
                    <ContextMenuItem
                      onClick={() => setStatus(`Opened ${photo.name}.`)}
                    >
                      Open
                    </ContextMenuItem>
                    <ContextMenuItem
                      disabled={photo.id === cover}
                      onClick={() => {
                        setCover(photo.id);
                        setStatus(`${photo.name} is the folder cover.`);
                      }}
                    >
                      Set as cover
                    </ContextMenuItem>
                    <ContextMenuItem
                      onClick={() => setStatus(`Downloading ${photo.name}.`)}
                    >
                      Download
                    </ContextMenuItem>
                  </ContextMenuGroup>
                </ContextMenuContent>
              </ContextMenu>
            ))}
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuLabel>Site photos</ContextMenuLabel>
            <ContextMenuItem onClick={() => setStatus("Downloading 6 photos.")}>
              Download all
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>Sort by</ContextMenuLabel>
            <ContextMenuRadioGroup value={sort} onValueChange={setSort}>
              <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
              <ContextMenuRadioItem value="newest">Newest</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
      <p className="text-sm text-muted-foreground">
        Arrow keys move between photos and Shift+F10 opens a photo&apos;s menu;
        right-click the space around them for the folder.
      </p>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { KeyboardTilesContextMenu };
