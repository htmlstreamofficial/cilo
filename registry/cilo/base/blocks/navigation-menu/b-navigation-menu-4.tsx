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

const PRODUCT = [
  {
    href: "#projects",
    title: "Projects",
    description: "Plan work and track it to done.",
  },
  {
    href: "#reports",
    title: "Reports",
    description: "Share progress with stakeholders.",
  },
  {
    href: "#integrations",
    title: "Integrations",
    description: "Connect the tools you already use.",
  },
];

const SOLUTIONS = [
  {
    href: "#engineering",
    title: "Engineering",
    description: "Ship releases on a shared plan.",
  },
  {
    href: "#agencies",
    title: "Agencies",
    description: "Run client work in one place.",
  },
];

function Destination({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="leading-none font-medium">{title}</div>
      <div className="text-muted-foreground">{description}</div>
    </div>
  );
}

// The trigger only opens its section; the section's own landing page is the first link
// inside, set apart from the pages under it, so opening never navigates.
function NavigationMenuOverviewLink() {
  return (
    <NavigationMenu aria-label="Main">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1 sm:w-80">
              <li className="border-b pb-1">
                <NavigationMenuLink href="#product">
                  <Destination
                    title="Product overview"
                    description="Everything the product does, on one page."
                  />
                </NavigationMenuLink>
              </li>
              {PRODUCT.map((link) => (
                <li key={link.href}>
                  <NavigationMenuLink href={link.href}>
                    <Destination {...link} />
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 gap-1 sm:w-80">
              <li className="border-b pb-1">
                <NavigationMenuLink href="#solutions">
                  <Destination
                    title="Solutions overview"
                    description="How teams of every kind use the product."
                  />
                </NavigationMenuLink>
              </li>
              {SOLUTIONS.map((link) => (
                <li key={link.href}>
                  <NavigationMenuLink href={link.href}>
                    <Destination {...link} />
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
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

export { NavigationMenuOverviewLink };
