"use client";

import * as React from "react";
import { PreviewCard } from "@base-ui/react/preview-card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

type Person = {
  name: string;
  initials: string;
  role: string;
  location: string;
  href: string;
  image?: string;
};

const PEOPLE = {
  shadcn: {
    name: "shadcn",
    initials: "CN",
    role: "Design engineer · Platform",
    location: "Remote",
    href: "https://github.com/shadcn",
    image: "https://github.com/shadcn.png",
  },
  maya: {
    name: "Maya Chen",
    initials: "MC",
    role: "Staff engineer · Payments",
    location: "Berlin office",
    href: "https://example.com/people/maya-chen",
  },
} satisfies Record<string, Person>;

// The name is the link to the profile, so the sentence still says who
// reviewed it when the card never opens.
function Mention({
  person,
  handle,
}: {
  person: Person;
  handle: PreviewCard.Handle<Person>;
}) {
  return (
    <HoverCardTrigger
      handle={handle}
      payload={person}
      delay={300}
      render={
        <a
          href={person.href}
          className="font-medium underline underline-offset-4"
        />
      }
    >
      {person.name}
    </HoverCardTrigger>
  );
}

// Without a photo, or when it fails to load, the initials take its place:
// a missing image says nothing about the person.
function PersonMentionHoverCard() {
  const [handle] = React.useState(() => PreviewCard.createHandle<Person>());

  return (
    <>
      <p className="max-w-sm text-sm leading-relaxed">
        Reviewed by <Mention person={PEOPLE.shadcn} handle={handle} /> and{" "}
        <Mention person={PEOPLE.maya} handle={handle} /> before Friday&apos;s
        release.
      </p>
      <HoverCard handle={handle}>
        {({ payload }) => {
          // The stock HoverCard wrapper types its payload as unknown.
          const person = payload as Person | undefined;

          return person ? (
            <HoverCardContent className="w-72">
              <div className="flex gap-3">
                <Avatar size="lg">
                  {person.image ? (
                    <AvatarImage src={person.image} alt="" />
                  ) : null}
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <p className="font-semibold">{person.name}</p>
                  <p className="text-sm text-muted-foreground">{person.role}</p>
                  <p className="text-xs text-muted-foreground">
                    {person.location}
                  </p>
                </div>
              </div>
            </HoverCardContent>
          ) : null;
        }}
      </HoverCard>
    </>
  );
}

export { PersonMentionHoverCard };
