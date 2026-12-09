"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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

const PRICING = { href: "#pricing", label: "Pricing" };

// The control that had focus went away with its layout: focus the same destination in
// the layout now shown, or its first control (the Menu button when compact).
function handOff(root: HTMLElement, last: HTMLElement) {
  const visible = Array.from(
    root.querySelectorAll<HTMLElement>("a[href], button"),
  ).filter((el) => el.checkVisibility());
  const href = last.getAttribute("href");

  (
    visible.find((el) => href && el.getAttribute("href") === href) ?? visible[0]
  )?.focus();
}

function CurrentLink({
  link,
  current,
  className,
}: {
  link: { href: string; label: string };
  current: string;
  className?: string;
}) {
  const active = link.href === current;

  return (
    <NavigationMenuLink href={link.href} active={active} className={className}>
      <span
        className={cn(active && "underline decoration-2 underline-offset-4")}
      >
        {link.label}
      </span>
    </NavigationMenuLink>
  );
}

// Below the container's md width the bar gives way to a Menu button that opens the same
// destinations in flow; display:none keeps the hidden copy out of the tab order.
function CompactNavigationMenu({ current = "#reports" }: { current?: string }) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const lastRef = React.useRef<HTMLElement | null>(null);

  // A focused control inside a subtree that turns display:none loses focus to the body.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onFocus = (event: FocusEvent) => {
      lastRef.current = event.target as HTMLElement;
    };
    const observer = new ResizeObserver(() => {
      const last = lastRef.current;
      if (!last || !root.contains(last) || last.checkVisibility()) return;
      const active = document.activeElement;
      if (active !== last && active !== document.body) return;
      handOff(root, last);
    });
    root.addEventListener("focusin", onFocus);
    observer.observe(root);

    return () => {
      root.removeEventListener("focusin", onFocus);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="@container w-full">
      <NavigationMenu aria-label="Main" className="hidden @md:flex">
        <NavigationMenuList>
          {SECTIONS.map((section) => (
            <NavigationMenuItem key={section.label}>
              <NavigationMenuTrigger>{section.label}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-48">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <CurrentLink link={link} current={current} />
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ))}
          <NavigationMenuItem>
            <CurrentLink
              link={PRICING}
              current={current}
              className={navigationMenuTriggerStyle()}
            />
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Collapsible className="flex flex-col gap-2 @md:hidden">
        <CollapsibleTrigger
          render={<Button variant="outline" className="self-start" />}
        >
          <IconPlaceholder
            lucide="MenuIcon"
            tabler="IconMenu2"
            hugeicons="Menu01Icon"
            phosphor="ListIcon"
            remixicon="RiMenuLine"
          />
          Menu
        </CollapsibleTrigger>
        <CollapsibleContent>
          <NavigationMenu
            aria-label="Main"
            orientation="vertical"
            className="max-w-none"
          >
            <NavigationMenuList className="flex-col items-stretch">
              {SECTIONS.map((section) => (
                <NavigationMenuItem key={section.label}>
                  <h3 className="px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground">
                    {section.label}
                  </h3>
                  <ul>
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <CurrentLink link={link} current={current} />
                      </li>
                    ))}
                  </ul>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <CurrentLink link={PRICING} current={current} />
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export { CompactNavigationMenu };
