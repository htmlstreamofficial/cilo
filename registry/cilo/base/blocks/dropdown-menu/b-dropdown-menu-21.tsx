"use client";

import * as React from "react";
import { Menu } from "@base-ui/react/menu";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Member = {
  id: string;
  name: string;
  initials: string;
  owner?: boolean;
};

const MEMBERS: Member[] = [
  { id: "ml", name: "Morgan Lee", initials: "ML", owner: true },
  { id: "pk", name: "Priya Kaur", initials: "PK" },
  { id: "jo", name: "Jonas Ortiz", initials: "JO" },
];

// One menu serves every row: each trigger passes its member as the payload, so
// the label, the Admin check and what's available follow the row that opened it.
function SharedRowActionsMenu() {
  const [handle] = React.useState(() => Menu.createHandle<string>());
  const [admins, setAdmins] = React.useState(new Set(["ml", "jo"]));

  function setAdmin(id: string, admin: boolean) {
    setAdmins((current) => {
      const next = new Set(current);
      if (admin) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {MEMBERS.map((member) => (
        <div
          key={member.id}
          className="flex items-center gap-3 rounded-lg border px-3 py-2"
        >
          <Avatar>
            <AvatarFallback>{member.initials}</AvatarFallback>
          </Avatar>
          <span className="flex-1 text-sm">
            {member.name}
            {member.owner ? (
              <span className="text-muted-foreground"> · Owner</span>
            ) : null}
          </span>
          <DropdownMenuTrigger
            handle={handle}
            payload={member.id}
            render={<Button variant="ghost" size="icon-sm" />}
          >
            <IconPlaceholder
              lucide="MoreHorizontalIcon"
              hugeicons="MoreHorizontalCircle01Icon"
              phosphor="DotsThreeIcon"
              tabler="IconDots"
              remixicon="RiMoreLine"
            />
            <span className="sr-only">Actions for {member.name}</span>
          </DropdownMenuTrigger>
        </div>
      ))}
      <DropdownMenu handle={handle}>
        {({ payload }) => {
          // The stock DropdownMenu wrapper types its payload as unknown.
          const member = MEMBERS.find((m) => m.id === payload);

          return member ? (
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{member.name}</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={admins.has(member.id)}
                  disabled={member.owner}
                  onCheckedChange={(admin) => setAdmin(member.id, admin)}
                >
                  Admin
                </DropdownMenuCheckboxItem>
                <DropdownMenuItem>Message</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  variant="destructive"
                  disabled={member.owner}
                  label="Remove from team"
                >
                  <span className="flex flex-col">
                    Remove from team
                    {member.owner ? (
                      <span className="text-xs text-muted-foreground">
                        Owners can&apos;t be removed
                      </span>
                    ) : null}
                  </span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          ) : null;
        }}
      </DropdownMenu>
    </div>
  );
}

export { SharedRowActionsMenu };
