"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const DOCS = [
  { href: "#getting-started", label: "Getting started" },
  { href: "#components", label: "Components" },
  { href: "#api-reference", label: "API reference" },
];

// Docs is a link to the docs home and the chevron beside it a separate button that only
// opens the sections: two targets, two focus stops, each doing one thing.
function NavigationMenuSplitParent() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem className="flex items-center">
          <NavigationMenuLink
            href="#docs"
            className={navigationMenuTriggerStyle()}
          >
            Docs
          </NavigationMenuLink>
          <NavigationMenuTrigger>
            <span className="sr-only">Docs sections</span>
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48">
              {DOCS.map((link) => (
                <li key={link.href}>
                  <NavigationMenuLink href={link.href}>
                    {link.label}
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#blog"
            className={navigationMenuTriggerStyle()}
          >
            Blog
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#changelog"
            className={navigationMenuTriggerStyle()}
          >
            Changelog
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export { NavigationMenuSplitParent };
