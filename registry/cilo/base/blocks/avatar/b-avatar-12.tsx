import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const MEMBERS = [
  {
    name: "Mia Chen",
    initials: "MC",
    src: "https://images.unsplash.com/photo-1485893086445-ed75865251e0?w=96&h=96&dpr=2&q=80",
    status: "Online",
  },
  {
    name: "Leo Park",
    initials: "LP",
    src: "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=96&h=96&dpr=2&q=80",
    status: "Last seen 5 min ago",
  },
  {
    name: "Ana Ruiz",
    initials: "AR",
    src: "https://images.unsplash.com/photo-1485206412256-701ccc5b93ca?w=96&h=96&dpr=2&q=80",
    status: "Online",
  },
  { name: "Sam Okafor", initials: "SO", status: "Last seen 3 hours ago" },
  {
    name: "Priya Nair",
    initials: "PN",
    src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=96&h=96&dpr=2&q=80",
    status: "Last seen yesterday",
  },
  {
    name: "Tom Lowry",
    initials: "TL",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=96&h=96&dpr=2&q=80",
    status: "Online",
  },
  { name: "Jonas Weber", initials: "JW", status: "Last seen Sep 28" },
];
const MAX = 3;

// The +N count is a real button: its popover names every member, not only the
// hidden ones, with presence in words; Escape returns focus to the count.
function OverflowMembersPopover() {
  const shown = MEMBERS.slice(0, MAX);
  const rest = MEMBERS.length - MAX;
  const online = MEMBERS.filter((member) => member.status === "Online").length;

  return (
    <AvatarGroup role="group" aria-label="Checkout redesign members">
      {shown.map((member) => (
        <Avatar key={member.name}>
          <AvatarImage src={member.src} alt={member.name} />
          <AvatarFallback>
            <span aria-hidden="true">{member.initials}</span>
            <span className="sr-only">{member.name}</span>
          </AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>
        <Popover>
          <PopoverTrigger
            aria-label={`+${rest} more, show all ${MEMBERS.length} ${MEMBERS.length === 1 ? "member" : "members"}`}
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-full rounded-full"
              />
            }
          >
            +{rest}
          </PopoverTrigger>
          <PopoverContent align="start" className="w-72">
            <PopoverHeader>
              <PopoverTitle>Checkout redesign</PopoverTitle>
              <PopoverDescription>
                {MEMBERS.length} {MEMBERS.length === 1 ? "member" : "members"} ·{" "}
                {online} online
              </PopoverDescription>
            </PopoverHeader>
            <ul className="flex flex-col gap-2">
              {MEMBERS.map((member) => (
                <li key={member.name} className="flex items-center gap-2">
                  <Avatar size="sm" aria-hidden="true">
                    {member.src && <AvatarImage src={member.src} alt="" />}
                    <AvatarFallback>{member.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-col text-sm">
                    <span className="font-medium">{member.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {member.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      </AvatarGroupCount>
    </AvatarGroup>
  );
}

export { OverflowMembersPopover };
