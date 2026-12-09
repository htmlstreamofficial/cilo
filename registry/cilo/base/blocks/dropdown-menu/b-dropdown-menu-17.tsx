"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const THEMES = { light: "Light", dark: "Dark" };
type Theme = keyof typeof THEMES;

// Appearance is a submenu whose trigger shows the current theme; its radio rows
// are menu items, so arrow keys reach them where buttons in the menu never were.
function AppearanceMenu() {
  const [theme, setTheme] = React.useState<Theme>("light");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        ines@lattice.shop
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Signed in as ines@lattice.shop</DropdownMenuLabel>
          <DropdownMenuItem>Account settings</DropdownMenuItem>
          <DropdownMenuItem>Theme studio</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <span className="flex-1">Appearance</span>{" "}
              <span className="text-xs text-muted-foreground">
                {THEMES[theme]}
              </span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup
                value={theme}
                onValueChange={(value) => setTheme(value as Theme)}
              >
                <DropdownMenuRadioItem value="light">
                  Light
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            render={
              <a href="https://example.com" target="_blank" rel="noreferrer" />
            }
          >
            View storefront
            <IconPlaceholder
              lucide="ArrowUpRightIcon"
              hugeicons="ArrowUpRight01Icon"
              phosphor="ArrowUpRightIcon"
              tabler="IconArrowUpRight"
              remixicon="RiArrowRightUpLine"
              className="ms-auto"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </DropdownMenuItem>
          <DropdownMenuItem>Log out</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { AppearanceMenu };
