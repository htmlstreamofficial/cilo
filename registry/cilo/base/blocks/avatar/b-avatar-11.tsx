"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

type Presence = "Available" | "Away" | "Do not disturb" | "Offline";

const PEOPLE: {
  name: string;
  first: string;
  abbreviation: string;
  src: string;
  presence: Presence;
}[] = [
  {
    name: "Alex Johnson",
    first: "Alex",
    abbreviation: "AJ",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=96&h=96&dpr=2&q=80",
    presence: "Available",
  },
  {
    name: "Sarah Chen",
    first: "Sarah",
    abbreviation: "SC",
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=96&h=96&dpr=2&q=80",
    presence: "Away",
  },
  {
    name: "Michael Rodriguez",
    first: "Michael",
    abbreviation: "MR",
    src: "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=96&h=96&dpr=2&q=80",
    presence: "Do not disturb",
  },
  {
    name: "Emma Wilson",
    first: "Emma",
    abbreviation: "EW",
    src: "https://images.unsplash.com/photo-1485893086445-ed75865251e0?w=96&h=96&dpr=2&q=80",
    presence: "Offline",
  },
];

function PresenceBadge({ presence }: { presence: Presence }) {
  if (presence === "Available") return <AvatarBadge className="bg-success" />;
  if (presence === "Offline") return null;

  return (
    <AvatarBadge>
      {presence === "Away" ? (
        <IconPlaceholder
          lucide="MoonIcon"
          hugeicons="Moon02Icon"
          phosphor="MoonIcon"
          tabler="IconMoon"
          remixicon="RiMoonLine"
        />
      ) : (
        <IconPlaceholder
          lucide="MinusIcon"
          hugeicons="MinusSignIcon"
          phosphor="MinusIcon"
          tabler="IconMinus"
          remixicon="RiSubtractLine"
        />
      )}
    </AvatarBadge>
  );
}

// Presence is its own fact: the caption says it in words, and the badge differs
// by shape as well as color, so nobody has to read a dot's hue to know it.
function PresenceAvatar() {
  return (
    <ul className="grid grid-cols-4 gap-3">
      {PEOPLE.map((person) => (
        <li
          key={person.name}
          className="flex flex-col items-center gap-1.5 text-center text-xs"
        >
          <Avatar size="lg">
            <AvatarImage src={person.src} alt={person.name} />
            <AvatarFallback>
              <span aria-hidden="true">{person.abbreviation}</span>
              <span className="sr-only">{person.name}</span>
            </AvatarFallback>
            <PresenceBadge presence={person.presence} />
          </Avatar>
          <span aria-hidden="true" className="font-medium">
            {person.first}
          </span>
          <span className="text-muted-foreground">{person.presence}</span>
        </li>
      ))}
    </ul>
  );
}

export { PresenceAvatar };
