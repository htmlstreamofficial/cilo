"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const pages = ["Overview", "Orders", "Products", "Customers", "Reports"];

// Opening the menu lands focus on the current page's link through
// `initialFocus`; a pick becomes the current page and closes the drawer.
function NavigationDrawer() {
  const [open, setOpen] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState("Orders");
  const currentLink = React.useRef<HTMLAnchorElement>(null);

  return (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="left">
      <DrawerTrigger render={<Button variant="outline" size="icon" />}>
        <IconPlaceholder
          lucide="MenuIcon"
          hugeicons="Menu01Icon"
          phosphor="ListIcon"
          tabler="IconMenu2"
          remixicon="RiMenuLine"
        />
        <span className="sr-only">Open navigation</span>
      </DrawerTrigger>
      <DrawerContent initialFocus={currentLink}>
        <DrawerHeader className="flex-row items-center justify-between">
          <DrawerTitle>Navigation</DrawerTitle>
          <DrawerClose render={<Button variant="ghost" size="icon-sm" />}>
            <IconPlaceholder
              lucide="XIcon"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              tabler="IconX"
              remixicon="RiCloseLine"
            />
            <span className="sr-only">Close navigation</span>
          </DrawerClose>
        </DrawerHeader>
        <nav aria-label="Main" className="flex flex-col gap-1 px-4">
          {pages.map((page) => (
            <a
              key={page}
              ref={page === currentPage ? currentLink : undefined}
              href="#"
              aria-current={page === currentPage ? "page" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setCurrentPage(page);
                setOpen(false);
              }}
              className={cn(
                buttonVariants({
                  variant: page === currentPage ? "secondary" : "ghost",
                }),
                "justify-start",
              )}
            >
              {page}
            </a>
          ))}
        </nav>
      </DrawerContent>
    </Drawer>
  );
}

export { NavigationDrawer };
