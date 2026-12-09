"use client";

import * as React from "react";

import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";

type Side = "guest" | "room";
type Bed = "king" | "twin";

type Guest = {
  id: string;
  name: string;
  firstName: string;
  facts: string;
  bed?: Bed;
  quiet?: boolean;
  accessible?: boolean;
  highFloor?: boolean;
};

type Room = {
  id: string;
  name: string;
  facts: string;
  bed: Bed;
  floor: number;
  quiet?: boolean;
  accessible?: boolean;
  street?: boolean;
};

const GUESTS: Guest[] = [
  {
    id: "mia",
    name: "Mia Chen",
    firstName: "Mia",
    facts: "King bed · quiet",
    bed: "king",
    quiet: true,
  },
  {
    id: "leo",
    name: "Leo Park",
    firstName: "Leo",
    facts: "Accessible bath",
    accessible: true,
  },
  {
    id: "ana",
    name: "Ana Ruiz",
    firstName: "Ana",
    facts: "Twin beds · high floor",
    bed: "twin",
    highFloor: true,
  },
  {
    id: "jon",
    name: "Jon Ortiz",
    firstName: "Jon",
    facts: "King bed",
    bed: "king",
  },
];

const ROOMS: Room[] = [
  {
    id: "607",
    name: "Room 607",
    facts: "King · quiet · floor 6",
    bed: "king",
    floor: 6,
    quiet: true,
  },
  {
    id: "312",
    name: "Room 312",
    facts: "Twin · floor 3",
    bed: "twin",
    floor: 3,
  },
  {
    id: "104",
    name: "Room 104",
    facts: "King · accessible · floor 1",
    bed: "king",
    floor: 1,
    accessible: true,
  },
  {
    id: "815",
    name: "Room 815",
    facts: "Twin · floor 8",
    bed: "twin",
    floor: 8,
  },
  {
    id: "410",
    name: "Room 410",
    facts: "King · street side · floor 4",
    bed: "king",
    floor: 4,
    street: true,
  },
];

const HIGH_FLOOR = 5;

// The first ask the room misses, phrased for the row that shows it: a room says
// what it lacks, a guest says what they need. Null when the pair fits.
function mismatch(guest: Guest, room: Room, shownOn: Side) {
  if (guest.bed && guest.bed !== room.bed) {
    return shownOn === "room"
      ? `${room.bed === "king" ? "King bed" : "Twin beds"}, not ${guest.bed}`
      : `Needs ${guest.bed === "king" ? "a king bed" : "twin beds"}`;
  }
  if (guest.quiet && !room.quiet) {
    return shownOn === "room"
      ? room.street
        ? "Street side, not quiet"
        : "Not a quiet room"
      : "Needs a quiet room";
  }
  if (guest.accessible && !room.accessible) {
    return shownOn === "room"
      ? "No accessible bath"
      : "Needs an accessible bath";
  }
  if (guest.highFloor && room.floor < HIGH_FLOOR) {
    return shownOn === "room"
      ? `Floor ${room.floor}, not high`
      : "Needs a high floor";
  }

  return null;
}

type Picked = { side: Side; id: string } | null;

// Pick a guest or a room, then a fitting row on the other side to pair them; the
// other side's rows that don't fit are disabled and say why.
function PickAndPairItems() {
  const baseId = React.useId();
  const [picked, setPicked] = React.useState<Picked>(null);
  // A real desk would also offer unpairing; this block only pairs.
  const [pairs, setPairs] = React.useState<Map<string, string>>(new Map());
  const [status, setStatus] = React.useState("");
  const buttons = React.useRef(new Map<string, HTMLButtonElement>());
  const refocus = React.useRef<string | null>(null);

  // A pair disables the row just pressed, so focus moves on to the next free row.
  React.useEffect(() => {
    if (!refocus.current) return;
    buttons.current.get(refocus.current)?.focus();
    refocus.current = null;
  }, [pairs]);

  const guestOf = (roomId: string) =>
    [...pairs].find(([, r]) => r === roomId)?.[0];
  const guest = (id: string) => GUESTS.find((g) => g.id === id)!;
  const room = (id: string) => ROOMS.find((r) => r.id === id)!;

  function unavailable(side: Side, id: string) {
    const partner = side === "guest" ? pairs.get(id) : guestOf(id);
    if (partner) {
      return `Paired with ${side === "guest" ? room(partner).name : guest(partner).name}`;
    }
    if (!picked || picked.side === side) return null;

    return side === "room"
      ? mismatch(guest(picked.id), room(id), "room")
      : mismatch(guest(id), room(picked.id), "guest");
  }

  function nameOf(side: Side, id: string) {
    return side === "guest" ? guest(id).name : room(id).name;
  }

  // A row with nothing left to pair with gets a sentence, since every row on the
  // other side then only repeats its own reason.
  function noFitSentence(side: Side, id: string) {
    const fits =
      side === "guest"
        ? ROOMS.some((r) => !guestOf(r.id) && !mismatch(guest(id), r, "room"))
        : GUESTS.some(
            (g) => !pairs.has(g.id) && !mismatch(g, room(id), "guest"),
          );
    if (fits) return "";

    return side === "guest"
      ? `No ready room fits ${guest(id).firstName} now.`
      : `No arriving guest fits ${room(id).name} now.`;
  }

  // The next row still free after this one in its list, else the first free one opposite.
  function nextFree(side: Side, id: string, next: Map<string, string>) {
    const taken = new Set(next.values());
    const free = (s: Side, rid: string) =>
      s === "guest" ? !next.has(rid) : !taken.has(rid);
    const ids = (s: Side) => (s === "guest" ? GUESTS : ROOMS).map((r) => r.id);
    const own = ids(side);
    const at = own.indexOf(id);
    const after = [...own.slice(at + 1), ...own.slice(0, at)];
    const mine = after.find((rid) => free(side, rid));
    if (mine) return `${side}:${mine}`;
    const other: Side = side === "guest" ? "room" : "guest";
    const theirs = ids(other).find((rid) => free(other, rid));

    return theirs ? `${other}:${theirs}` : null;
  }

  function press(side: Side, id: string) {
    if (picked?.side === side && picked.id === id) {
      setPicked(null);
      setStatus(`Let go of ${nameOf(side, id)}.`);
      return;
    }
    if (!picked || picked.side === side) {
      setPicked({ side, id });
      setStatus(noFitSentence(side, id));
      return;
    }

    const [guestId, roomId] =
      side === "room" ? [picked.id, id] : [id, picked.id];
    const next = new Map(pairs).set(guestId, roomId);
    refocus.current = nextFree(side, id, next);
    setPairs(next);
    setPicked(null);
    setStatus(`${guest(guestId).name} paired with ${room(roomId).name}.`);
  }

  // Escape lets go only while something is picked; otherwise the key is left alone.
  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "Escape" || !picked) return;
    setPicked(null);
    setStatus(`Let go of ${nameOf(picked.side, picked.id)}.`);
  }

  function rows(side: Side) {
    const records = side === "guest" ? GUESTS : ROOMS;

    return records.map((record) => {
      const reason = unavailable(side, record.id);
      const isPicked = picked?.side === side && picked.id === record.id;

      return (
        // ItemGroup is a list and a button cannot be its item, so each row is wrapped.
        <div key={record.id} role="listitem">
          <Item
            size="sm"
            variant={isPicked ? "muted" : "default"}
            aria-pressed={isPicked}
            className="relative"
            render={
              <button
                ref={(el) => {
                  if (el) buttons.current.set(`${side}:${record.id}`, el);
                  else buttons.current.delete(`${side}:${record.id}`);
                }}
                type="button"
                disabled={!!reason}
                onClick={() => press(side, record.id)}
                onKeyDown={onKeyDown}
              />
            }
          >
            {isPicked && (
              <span
                aria-hidden="true"
                className="absolute inset-y-2 start-0 w-0.5 rounded-full bg-primary"
              />
            )}
            <ItemContent>
              <ItemTitle>{record.name}</ItemTitle>
              <ItemDescription>
                {record.facts}
                {reason && ` · ${reason}`}
              </ItemDescription>
            </ItemContent>
          </Item>
        </div>
      );
    });
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h3 id={`${baseId}-guests`} className="text-sm font-medium">
            Arriving today
          </h3>
          <ItemGroup aria-labelledby={`${baseId}-guests`}>
            {rows("guest")}
          </ItemGroup>
        </div>
        <div className="flex flex-col gap-2">
          <h3 id={`${baseId}-rooms`} className="text-sm font-medium">
            Ready rooms
          </h3>
          <ItemGroup aria-labelledby={`${baseId}-rooms`}>
            {rows("room")}
          </ItemGroup>
        </div>
      </div>
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { PickAndPairItems };
