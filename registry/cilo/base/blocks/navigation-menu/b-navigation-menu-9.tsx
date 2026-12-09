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

const ADMIN = [
  {
    href: "#members",
    title: "Members",
    description: "Invite people and set their roles.",
  },
  {
    href: "#billing",
    title: "Billing",
    description: "Invoices and payment methods.",
  },
];

// Audit log stays listed because a plan unlocks it, but as plain text that says why,
// not a link that quietly does nothing; Compare plans is the real way forward.
function NavigationMenuUnavailable() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Admin</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72">
              {ADMIN.map((link) => (
                <li key={link.href}>
                  <NavigationMenuLink href={link.href}>
                    <div className="flex flex-col gap-1">
                      <div className="leading-none font-medium">
                        {link.title}
                      </div>
                      <div className="text-muted-foreground">
                        {link.description}
                      </div>
                    </div>
                  </NavigationMenuLink>
                </li>
              ))}
              <li className="flex flex-col gap-1 p-2 text-sm">
                <div className="leading-none font-medium text-muted-foreground">
                  Audit log
                </div>
                <div className="text-muted-foreground">
                  On the Business plan.{" "}
                  <a
                    href="#plans"
                    className="text-foreground underline underline-offset-4"
                  >
                    Compare plans
                  </a>
                </div>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="#help"
            className={navigationMenuTriggerStyle()}
          >
            Help
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export { NavigationMenuUnavailable };
