"use client";

import * as React from "react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const GROUPS = [
  {
    heading: "By team",
    links: [
      { href: "#engineering", label: "Engineering" },
      { href: "#design", label: "Design" },
      { href: "#marketing", label: "Marketing" },
      { href: "#operations", label: "Operations" },
    ],
  },
  {
    heading: "By size",
    links: [
      { href: "#startups", label: "Startups" },
      { href: "#mid-market", label: "Mid-market" },
      { href: "#enterprise", label: "Enterprise" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "#customer-stories", label: "Customer stories" },
      { href: "#guides", label: "Guides" },
      { href: "#webinars", label: "Webinars" },
      { href: "#templates", label: "Templates" },
    ],
  },
];

// One panel, three groups read column by column; headings name their lists and aren't
// links. A panel taller than the window scrolls as one region, last link included.
function GroupedMegaMenu() {
  const id = React.useId();

  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid max-h-(--available-height) w-64 gap-4 overflow-y-auto sm:w-xl sm:grid-cols-3 sm:gap-2">
              {GROUPS.map((group, index) => (
                <div key={group.heading} className="flex flex-col gap-1">
                  <h3
                    id={`${id}-${index}`}
                    className="px-2 pt-1 text-xs font-medium text-muted-foreground"
                  >
                    {group.heading}
                  </h3>
                  <ul aria-labelledby={`${id}-${index}`}>
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <NavigationMenuLink href={link.href}>
                          {link.label}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#pricing"
            className={navigationMenuTriggerStyle()}
          >
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export { GroupedMegaMenu };
