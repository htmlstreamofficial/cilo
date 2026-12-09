import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function DropdownMenuSides() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(
        [
          "inline-start",
          "left",
          "top",
          "bottom",
          "right",
          "inline-end",
        ] as const
      ).map((side) => (
        <DropdownMenu key={side}>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            {side.charAt(0).toUpperCase() + side.slice(1).replace("-", " ")}
          </DropdownMenuTrigger>
          <DropdownMenuContent side={side}>
            <DropdownMenuGroup>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  );
}

export { DropdownMenuSides };
