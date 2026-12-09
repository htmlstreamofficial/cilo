"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Option = {
  value: string;
  label: string;
  mark: React.ReactNode;
  note?: string;
};

function Person({ initials }: { initials: string }) {
  return (
    <Avatar size="sm" aria-hidden="true">
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}

function Dot({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={cn("size-2 rounded-full", className)} />
  );
}

const OWNERS: Option[] = [
  {
    value: "everyone",
    label: "Everyone",
    note: "12",
    mark: (
      <AvatarGroup aria-hidden="true">
        <Person initials="AM" />
        <Person initials="JW" />
      </AvatarGroup>
    ),
  },
  {
    value: "ama",
    label: "Ama Mensah",
    note: "Buyer",
    mark: <Person initials="AM" />,
  },
  {
    value: "jonas",
    label: "Jonas Weber",
    note: "Ops",
    mark: <Person initials="JW" />,
  },
  {
    value: "lena",
    label: "Lena Brandt",
    note: "Finance",
    mark: <Person initials="LB" />,
  },
];

const STATUSES: Option[] = [
  {
    value: "any",
    label: "Any status",
    mark: <Dot className="border border-muted-foreground" />,
  },
  {
    value: "on-track",
    label: "On track",
    note: "7",
    mark: <Dot className="bg-success" />,
  },
  {
    value: "at-risk",
    label: "At risk",
    note: "3",
    mark: <Dot className="bg-warning" />,
  },
  {
    value: "blocked",
    label: "Blocked",
    note: "2",
    mark: <Dot className="bg-destructive" />,
  },
];

// The trigger wears the answer's mark (the chosen person, the chosen status),
// not a mark for the question; the question stays in the name: "Owner, Ama Mensah".
function AnswerMenu({
  name,
  options,
  value,
  onValueChange,
}: {
  name: string;
  options: Option[];
  value: string;
  onValueChange: (value: string) => void;
}) {
  const current = options.find((o) => o.value === value)!;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>
        {current.mark}
        <span className="sr-only">{name},</span> {current.label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{name}</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
            {options.map((option) => (
              <DropdownMenuRadioItem
                key={option.value}
                value={option.value}
                closeOnClick
              >
                {option.mark}
                <span className="flex-1 truncate">{option.label}</span>
                {option.note && (
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {option.note}
                  </span>
                )}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function AnswerMarkMenu() {
  const [owner, setOwner] = React.useState("ama");
  const [status, setStatus] = React.useState("blocked");

  return (
    <div className="flex w-full max-w-lg flex-wrap items-center gap-2 rounded-lg border px-4 py-2">
      <h3 className="flex-1 text-sm font-medium">Open tasks</h3>
      <AnswerMenu
        name="Owner"
        options={OWNERS}
        value={owner}
        onValueChange={setOwner}
      />
      <AnswerMenu
        name="Status"
        options={STATUSES}
        value={status}
        onValueChange={setStatus}
      />
    </div>
  );
}

export { AnswerMarkMenu };
