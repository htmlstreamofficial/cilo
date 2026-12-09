import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SOURCES = [
  { name: "weather.example.com", initials: "WE" },
  { name: "Pour schedule", initials: "PS" },
  { name: "Site diary", initials: "SD" },
  { name: "Crew roster", initials: "CR" },
  { name: "Supplier email", initials: "SE" },
  { name: "Permit portal", initials: "PP" },
];
const MAX = 3;

// "+N" stands for the marks left out; its tooltip lists them, and the same
// names sit in the trigger's text, visually hidden, for readers without hover.
function OverflowCountTooltip() {
  const shown = SOURCES.slice(0, MAX);
  const rest = SOURCES.slice(MAX);

  return (
    <AvatarGroup>
      {shown.map((source) => (
        <Avatar key={source.name}>
          <AvatarFallback>
            <span aria-hidden="true">{source.initials}</span>
            <span className="sr-only">{source.name}</span>
          </AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>
        <Tooltip>
          <TooltipTrigger
            render={
              <button
                type="button"
                className="size-full rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              />
            }
          >
            +{rest.length}{" "}
            <span className="sr-only">
              more: {rest.map((source) => source.name).join(", ")}
            </span>
          </TooltipTrigger>
          <TooltipContent>
            <ul className="flex flex-col">
              {rest.map((source) => (
                <li key={source.name}>{source.name}</li>
              ))}
            </ul>
          </TooltipContent>
        </Tooltip>
      </AvatarGroupCount>
    </AvatarGroup>
  );
}

export { OverflowCountTooltip };
