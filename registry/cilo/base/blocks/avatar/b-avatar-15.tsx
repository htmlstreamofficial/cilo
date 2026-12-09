"use client";

import * as React from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";

const MEMBERS = [
  {
    name: "Jordan Lee",
    initials: "JL",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=96&h=96&dpr=2&q=80",
  },
  { name: "Ana Ruiz", initials: "AR" },
  {
    name: "Leo Park",
    initials: "LP",
    src: "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=96&h=96&dpr=2&q=80",
  },
  { name: "Sam Okafor", initials: "SO" },
  {
    name: "Priya Nair",
    initials: "PN",
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=96&h=96&dpr=2&q=80",
  },
  { name: "Tom Lowry", initials: "TL" },
  { name: "Jonas Weber", initials: "JW" },
  { name: "Mia Chen", initials: "MC" },
  { name: "Ravi Shah", initials: "RS" },
];

// Shown before the first measurement, so the server and the client agree.
const DEFAULT_SHOWN = 4;

// How many avatars fit in `width`, given one avatar's width and the distance
// between neighbours; when some are left out, the count takes one slot.
function fitting(width: number, size: number, step: number) {
  if (size + step * (MEMBERS.length - 1) <= width) return MEMBERS.length;

  return Math.max(1, Math.floor((width - size) / step));
}

// The stack shows as many members as its container fits, in their fixed order;
// the count always equals the members left out, so the total stays true.
function ResponsiveAvatarGroup() {
  const [shown, setShown] = React.useState(DEFAULT_SHOWN);
  const boxRef = React.useRef<HTMLDivElement>(null);
  const groupRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof ResizeObserver === "undefined") return;

    // Sizes come from the rendered avatars, since each style draws its own.
    function measure() {
      const [first, second] = Array.from(
        groupRef.current?.children ?? [],
      ) as HTMLElement[];
      if (!box || !first || !second) return;
      const size = first.offsetWidth;
      const step = second.offsetLeft - first.offsetLeft;
      if (size > 0 && step > 0) {
        setShown(fitting(box.clientWidth, size, step));
      }
    }
    const observer = new ResizeObserver(measure);
    observer.observe(box);

    return () => observer.disconnect();
  }, []);

  const rest = MEMBERS.length - shown;

  return (
    <div ref={boxRef} className="flex w-full flex-col gap-2">
      <span className="text-sm font-medium">Checkout redesign</span>
      <AvatarGroup
        ref={groupRef}
        role="group"
        aria-label="Checkout redesign, 9 members"
      >
        {MEMBERS.slice(0, shown).map((member) => (
          <Avatar key={member.name}>
            {member.src && <AvatarImage src={member.src} alt="" />}
            <AvatarFallback aria-hidden="true">
              {member.initials}
            </AvatarFallback>
            <span className="sr-only">{member.name}</span>
          </Avatar>
        ))}
        {rest > 0 && (
          <AvatarGroupCount>
            <span aria-hidden="true">+{rest}</span>
            <span className="sr-only">{rest} more</span>
          </AvatarGroupCount>
        )}
      </AvatarGroup>
    </div>
  );
}

export { ResponsiveAvatarGroup };
