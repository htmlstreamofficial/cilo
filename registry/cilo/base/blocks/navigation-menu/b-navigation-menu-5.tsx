"use client";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const SECTIONS = [
  {
    label: "Product",
    links: [
      { href: "#projects", label: "Projects" },
      { href: "#reports", label: "Reports" },
      { href: "#integrations", label: "Integrations" },
    ],
  },
  {
    label: "Solutions",
    links: [
      { href: "#engineering", label: "Engineering" },
      { href: "#agencies", label: "Agencies" },
      { href: "#enterprise", label: "Enterprise" },
    ],
  },
];

// Only the page you are on is aria-current; its section's trigger gets a quieter
// underline and a spoken "current section", never the current-page state itself.
function NavigationMenuCurrentSection({
  current = "#reports",
}: {
  current?: string;
}) {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        {SECTIONS.map((section) => {
          const inSection = section.links.some((link) => link.href === current);

          return (
            <NavigationMenuItem key={section.label}>
              <NavigationMenuTrigger>
                <span
                  className={cn(
                    inSection &&
                      "underline decoration-muted-foreground decoration-2 underline-offset-4",
                  )}
                >
                  {section.label}
                </span>
                {inSection && (
                  <span className="sr-only">, current section</span>
                )}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-48">
                  {section.links.map((link) => {
                    const active = link.href === current;

                    return (
                      <li key={link.href}>
                        <NavigationMenuLink href={link.href} active={active}>
                          <span
                            className={cn(
                              active &&
                                "underline decoration-2 underline-offset-4",
                            )}
                          >
                            {link.label}
                          </span>
                        </NavigationMenuLink>
                      </li>
                    );
                  })}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          );
        })}
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#pricing"
            active={current === "#pricing"}
            className={navigationMenuTriggerStyle()}
          >
            <span
              className={cn(
                current === "#pricing" &&
                  "underline decoration-2 underline-offset-4",
              )}
            >
              Pricing
            </span>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export { NavigationMenuCurrentSection };
