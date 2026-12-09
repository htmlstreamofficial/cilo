"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const PAGES = [
  {
    id: "inbox",
    title: "Inbox",
    icon: (
      <IconPlaceholder
        lucide="InboxIcon"
        hugeicons="InboxIcon"
        phosphor="TrayIcon"
        tabler="IconInbox"
        remixicon="RiInboxLine"
      />
    ),
  },
  {
    id: "drafts",
    title: "Drafts",
    icon: (
      <IconPlaceholder
        lucide="FileTextIcon"
        hugeicons="File02Icon"
        phosphor="FileTextIcon"
        tabler="IconFileText"
        remixicon="RiFileTextLine"
      />
    ),
  },
  {
    id: "sent",
    title: "Sent",
    icon: (
      <IconPlaceholder
        lucide="SendIcon"
        hugeicons="SentIcon"
        phosphor="PaperPlaneTiltIcon"
        tabler="IconSend"
        remixicon="RiSendPlaneLine"
      />
    ),
  },
  {
    id: "archive",
    title: "Archive",
    icon: (
      <IconPlaceholder
        lucide="ArchiveIcon"
        hugeicons="Archive02Icon"
        phosphor="ArchiveIcon"
        tabler="IconArchive"
        remixicon="RiArchiveLine"
      />
    ),
  },
];

type Page = (typeof PAGES)[number];

function NavLink({
  page,
  current,
  onNavigate,
}: {
  page: Page;
  current: boolean;
  onNavigate: () => void;
}) {
  const { isMobile, setOpenMobile } = useSidebar();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    // Modified clicks keep the browser's own behavior, such as a new tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    onNavigate();
    if (isMobile) setOpenMobile(false);
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={
          <a
            href={`#${page.id}`}
            aria-current={current ? "page" : undefined}
            onClick={handleClick}
          />
        }
        isActive={current}
      >
        {page.icon}
        <span>{page.title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

// A pick closes the phone drawer and focuses the new page's heading; focus
// already outside the drawer when it closes is left there, not sent to its opener.
function MobileArrivalSidebar() {
  const [current, setCurrent] = React.useState("inbox");
  const [arrivals, setArrivals] = React.useState(0);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const page = PAGES.find((item) => item.id === current) ?? PAGES[0]!;

  React.useEffect(() => {
    if (arrivals > 0) heading.current?.focus();
  }, [arrivals]);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Mail</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {PAGES.map((item) => (
                  <NavLink
                    key={item.id}
                    page={item}
                    current={item.id === current}
                    onNavigate={() => {
                      setCurrent(item.id);
                      setArrivals((count) => count + 1);
                    }}
                  />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 px-4">
          <SidebarTrigger />
        </header>
        <div className="flex flex-col gap-2 px-4">
          <h1 ref={heading} tabIndex={-1} className="text-lg font-medium">
            {page.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            On a phone, open the menu and pick a folder: the drawer closes and
            this heading takes focus.
          </p>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export { MobileArrivalSidebar };
