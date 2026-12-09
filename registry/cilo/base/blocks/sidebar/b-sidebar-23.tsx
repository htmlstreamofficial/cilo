"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";

const JOBS = [
  { id: "harbor", name: "Harbor St. tower" },
  { id: "northwind", name: "Northwind retrofit" },
  { id: "elm", name: "Elm school" },
  { id: "pier", name: "Pier 4 deck" },
  { id: "mill", name: "Mill loft" },
  { id: "route9", name: "Route 9 bridge" },
];

type Job = (typeof JOBS)[number];

type Moved = {
  id: string;
  pinned: boolean;
};

function JobRow({
  job,
  pinned,
  onToggle,
  buttonRef,
}: {
  job: Job;
  pinned: boolean;
  onToggle: () => void;
  buttonRef: React.RefCallback<HTMLButtonElement>;
}) {
  // A pick moves the row, and the block focuses its new button; any other close
  // (Escape, outside press) returns focus to the trigger as usual.
  const moving = React.useRef(false);
  function toggle() {
    moving.current = true;
    onToggle();
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton render={<a href="#" />}>
        <IconPlaceholder
          lucide="Building2Icon"
          hugeicons="Building03Icon"
          phosphor="BuildingsIcon"
          tabler="IconBuilding"
          remixicon="RiBuilding2Line"
        />
        <span>{job.name}</span>
      </SidebarMenuButton>
      <DropdownMenu>
        <DropdownMenuTrigger
          ref={buttonRef}
          render={<SidebarMenuAction showOnHover />}
        >
          <IconPlaceholder
            lucide="MoreHorizontalIcon"
            hugeicons="MoreHorizontalCircle01Icon"
            phosphor="DotsThreeOutlineIcon"
            tabler="IconDots"
            remixicon="RiMoreLine"
          />
          <span className="sr-only">More for {job.name}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="right"
          align="start"
          finalFocus={() => !moving.current}
        >
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={toggle}>
              {pinned ? "Unpin" : "Pin to top"}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  );
}

// Pin to top moves a job into the Pinned group; Unpin returns it to its own
// place in Jobs. Focus follows the moved row's menu button.
function PinToTopSidebar() {
  const [pinned, setPinned] = React.useState(() => new Set(["harbor"]));
  const [moved, setMoved] = React.useState<Moved | null>(null);
  const buttons = React.useRef(new Map<string, HTMLButtonElement>());

  // The moved row's button mounts in this commit, so focus waits for it here.
  React.useEffect(() => {
    if (moved) buttons.current.get(moved.id)?.focus();
  }, [moved]);

  const toggle = (id: string) => {
    const next = new Set(pinned);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setPinned(next);
    setMoved({ id, pinned: next.has(id) });
  };

  const row = (job: Job) => (
    <JobRow
      key={job.id}
      job={job}
      pinned={pinned.has(job.id)}
      onToggle={() => toggle(job.id)}
      buttonRef={(node) => {
        if (node) buttons.current.set(job.id, node);
        return () => {
          buttons.current.delete(job.id);
        };
      }}
    />
  );
  const movedName = JOBS.find((job) => job.id === moved?.id)?.name;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          {pinned.size > 0 && (
            <SidebarGroup>
              <SidebarGroupLabel>Pinned</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {JOBS.filter((job) => pinned.has(job.id)).map(row)}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
          <SidebarGroup>
            <SidebarGroupLabel>Jobs</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {JOBS.filter((job) => !pinned.has(job.id)).map(row)}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <p role="status" className="sr-only">
            {moved && `${movedName} ${moved.pinned ? "pinned" : "unpinned"}.`}
          </p>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

export { PinToTopSidebar };
