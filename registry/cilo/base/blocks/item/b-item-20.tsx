import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

const MEMBERS = [
  {
    name: "Amara Kone",
    initials: "AK",
    email: "amara@harbor.build",
    role: "Admin",
    active: "2 min ago",
  },
  {
    name: "Jonas Lindqvist-Haraldsen",
    initials: "JL",
    email: "jonas@harbor.build",
    role: "Editor",
    active: "Yesterday",
  },
  {
    name: "Rosa Serrano",
    initials: "RS",
    email: "rosa@harbor.build",
    role: "Viewer",
    active: "Oct 2",
  },
];

// Reflows on its container's width: wide, role and last active line up in a trailing
// column; narrow, they move under the name and Manage takes its own line in the row.
function ReflowingMemberRows() {
  return (
    <div className="@container w-full max-w-xl">
      <ItemGroup aria-label="Members">
        {MEMBERS.map((member) => (
          <Item key={member.email} variant="outline" role="listitem">
            <ItemMedia aria-hidden="true">
              <Avatar>
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent className="min-w-0">
              <ItemTitle>{member.name}</ItemTitle>
              <ItemDescription>{member.email}</ItemDescription>
              <ItemDescription className="@md:hidden">
                {member.role} · Active {member.active}
              </ItemDescription>
            </ItemContent>
            <ItemContent className="hidden w-32 @md:flex">
              <ItemDescription>{member.role}</ItemDescription>
              <ItemDescription>Active {member.active}</ItemDescription>
            </ItemContent>
            <ItemActions className="basis-full @md:basis-auto">
              <Button
                variant="outline"
                size="sm"
                aria-label={`Manage ${member.name}`}
              >
                Manage
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}

export { ReflowingMemberRows };
