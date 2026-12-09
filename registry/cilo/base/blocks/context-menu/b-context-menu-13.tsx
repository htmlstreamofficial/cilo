"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Each status as the row shows it and as its menu item offers it.
const STATUSES = {
  todo: { label: "To do", action: "Mark to do" },
  "in-progress": { label: "In progress", action: "Mark in progress" },
  done: { label: "Done", action: "Mark done" },
} as const;

type Status = keyof typeof STATUSES;

type Task = {
  id: string;
  title: string;
  status: Status;
};

const TASKS: Task[] = [
  { id: "survey", title: "Site survey", status: "done" },
  { id: "permits", title: "File permits", status: "in-progress" },
  { id: "order", title: "Order steel", status: "todo" },
];

function otherStatuses(task: Task) {
  return (Object.keys(STATUSES) as Status[]).filter(
    (status) => status !== task.status,
  );
}

// Each row is its own trigger, so the menu is about the row it opened on;
// its ⋯ button opens the same list for keyboard and touch.
function StatusContextMenu() {
  const [tasks, setTasks] = React.useState(TASKS);

  function mark(id: string, status: Status) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  }

  return (
    <ul className="flex w-full max-w-sm flex-col gap-2">
      {tasks.map((task) => (
        <li key={task.id}>
          <ContextMenu>
            <ContextMenuTrigger className="flex h-10 items-center rounded-xl border text-sm">
              <div className="flex flex-1 items-center gap-2 ps-3 pe-1.5">
                <span className="flex-1">{task.title}</span>
                <span className="text-muted-foreground">
                  {STATUSES[task.status].label}
                </span>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="ghost" size="icon-sm" />}
                    aria-label={`Actions for ${task.title}`}
                  >
                    <IconPlaceholder
                      lucide="MoreHorizontalIcon"
                      hugeicons="MoreHorizontalCircle01Icon"
                      phosphor="DotsThreeOutlineIcon"
                      tabler="IconDots"
                      remixicon="RiMoreLine"
                    />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>{task.title}</DropdownMenuLabel>
                      {otherStatuses(task).map((status) => (
                        <DropdownMenuItem
                          key={status}
                          onClick={() => mark(task.id, status)}
                        >
                          {STATUSES[status].action}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuGroup>
                <ContextMenuLabel>{task.title}</ContextMenuLabel>
                {otherStatuses(task).map((status) => (
                  <ContextMenuItem
                    key={status}
                    onClick={() => mark(task.id, status)}
                  >
                    {STATUSES[status].action}
                  </ContextMenuItem>
                ))}
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>
        </li>
      ))}
    </ul>
  );
}

export { StatusContextMenu };
