"use client";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const LINKS = [
  { href: "#overview", label: "Overview" },
  { href: "#components", label: "Components" },
  { href: "#templates", label: "Templates" },
  { href: "#pricing", label: "Pricing" },
];

// `active` marks the page you are on: aria-current="page" plus the stock data-active fill,
// and an underline so the mark shows in every style and never reads as hover.
function NavigationMenuCurrent({
  current = "#components",
}: {
  current?: string;
}) {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        {LINKS.map((link) => {
          const active = link.href === current;

          return (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink
                href={link.href}
                active={active}
                className={navigationMenuTriggerStyle()}
              >
                <span
                  className={cn(
                    active && "underline decoration-2 underline-offset-4",
                  )}
                >
                  {link.label}
                </span>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export { NavigationMenuCurrent };
