"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const LINKS = [
  { href: "#profile", label: "Profile" },
  { href: "#orders", label: "Orders" },
  { href: "#returns", label: "Returns" },
  { href: "#addresses", label: "Addresses" },
  { href: "#payment-methods", label: "Payment methods" },
  { href: "#gift-cards", label: "Gift cards" },
  { href: "#notifications", label: "Notifications" },
  { href: "#security", label: "Security" },
];

// Scrolls the strip until the current link clears whichever edge is faded (scroll-fade-x
// fades min(12%, 2.5rem)); scroll-px-10 does the same for a link reached with Tab.
function reveal(strip: HTMLElement) {
  const link = strip.querySelector<HTMLElement>('[aria-current="page"]');
  if (!link) return;
  const l = link.getBoundingClientRect();
  const s = strip.getBoundingClientRect();
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const edge = Math.min(s.width * 0.12, 2.5 * rem);
  const rtl = getComputedStyle(strip).direction === "rtl";
  const left = rtl || strip.scrollLeft > 0 ? edge : 0;
  const right = !rtl || strip.scrollLeft < 0 ? edge : 0;
  if (l.left >= s.left + left && l.right <= s.right - right) return;

  if (l.right + right > s.right) strip.scrollLeft += l.right + right - s.right;
  else strip.scrollLeft -= s.left + left - l.left;
}

// A bar of links that scrolls sideways instead of wrapping, its edges faded while more
// is hidden there. The root is as wide as its links, so the first ones stay reachable.
function ScrollingNavigationMenu({
  current = "#notifications",
}: {
  current?: string;
}) {
  const stripRef = React.useRef<HTMLDivElement>(null);

  // Again whenever the link's box changes: a late web font or a narrower container
  // can push it back under the fade.
  React.useEffect(() => {
    const strip = stripRef.current;
    const link = strip?.querySelector('[aria-current="page"]');
    if (!strip || !link) return;
    reveal(strip);
    const observer = new ResizeObserver(() => reveal(strip));
    observer.observe(link);

    return () => observer.disconnect();
  }, [current]);

  return (
    <div
      ref={stripRef}
      className="no-scrollbar w-full scroll-fade-x scroll-px-10 overflow-x-auto"
    >
      <NavigationMenu aria-label="Account" className="w-max max-w-none">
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
    </div>
  );
}

export { ScrollingNavigationMenu };
