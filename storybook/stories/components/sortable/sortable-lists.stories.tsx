import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { Kbd } from "@/components/ui/kbd";
import {
  SORTABLE_LABELS,
  SortableItem,
  SortableItemHandle,
  SortableOverlay,
  useSortableItem,
} from "@/components/ui/cilo/sortable/sortable";
import type {
  SortableLabels,
  SortableTarget,
} from "@/components/ui/cilo/sortable/sortable";
import {
  SortableList,
  SortableListContent,
  SortableListEmpty,
  SortableLists,
} from "@/components/ui/cilo/sortable/sortable-lists";
import type { SortableListsChangeDetails } from "@/components/ui/cilo/sortable/sortable-lists";

interface Task {
  id: string;
  title: string;
  note?: string;
}

// One list of a board, in the order the block draws them; its title is the list's label.
interface Column {
  id: string;
  title: string;
  hint?: string;
  empty?: string;
}

// One entry of a Move menu: where it sends the item, from its place now.
interface MoveStep {
  text: string;
  to: (place: { index: number; count: number }) => SortableTarget;
}

// The control that takes focus when a Move sends the card into a list that does not draw it.
type Landing = (list: string) => HTMLElement | null;

type Lane = "backlog" | "progress" | "done";

interface BoardTask {
  id: string;
  title: string;
  status: Lane;
  due: string;
}

const IN_LIST_STEPS: MoveStep[] = [
  { text: "Move up", to: ({ index }) => ({ index: index - 1 }) },
  { text: "Move down", to: ({ index }) => ({ index: index + 1 }) },
  { text: "Move to top", to: () => ({ index: 0 }) },
  { text: "Move to bottom", to: ({ count }) => ({ index: count - 1 }) },
];

const STAGES: Column[] = [
  { id: "todo", title: "To do" },
  { id: "done", title: "Done" },
];

const STAGE_TASKS: Record<string, Task[]> = {
  todo: [
    { id: "newsletter", title: "Newsletter", note: "Draft due Thursday" },
    { id: "budget", title: "Budget review", note: "With finance, 30 min" },
    { id: "hiring", title: "Hiring plan", note: "Two roles for the spring" },
  ],
  done: [
    { id: "launch", title: "Launch checklist", note: "Sign-off from support" },
    { id: "offsite", title: "Team offsite", note: "Venue booked" },
  ],
};

const INBOX: Column[] = [
  { id: "inbox", title: "Inbox" },
  { id: "done", title: "Done", empty: "No finished tasks yet." },
];

const INBOX_TASKS: Record<string, Task[]> = {
  inbox: [
    { id: "invoices", title: "Send invoices", note: "Three clients left" },
    { id: "survey", title: "Customer survey", note: "Close on Friday" },
    { id: "roadmap", title: "Roadmap update", note: "Draft for review" },
  ],
  done: [],
};

const SPRINT: Column[] = [
  { id: "backlog", title: "Backlog" },
  { id: "sprint", title: "This sprint" },
];

const SPRINT_TASKS: Record<string, Task[]> = {
  backlog: [
    { id: "pricing", title: "Pricing page", note: "Copy from marketing" },
    {
      id: "onboarding",
      title: "Onboarding emails",
      note: "Two of five drafted",
    },
    { id: "survey", title: "Customer survey", note: "Close on Friday" },
    { id: "invoices", title: "Send invoices", note: "Three clients left" },
    { id: "roadmap", title: "Roadmap update", note: "Draft for review" },
    {
      id: "contracts",
      title: "Contractor agreements",
      note: "Before the audit",
    },
    { id: "travel", title: "Book travel", note: "Planning week" },
    { id: "payroll", title: "Payroll check", note: "Before noon" },
  ],
  sprint: [
    { id: "newsletter", title: "Newsletter", note: "Draft due Thursday" },
    { id: "budget", title: "Budget review", note: "With finance, 30 min" },
    { id: "hiring", title: "Hiring plan", note: "Two roles for the spring" },
    { id: "standup", title: "Stand-up notes", note: "Share by 10:00" },
    { id: "review", title: "Code review", note: "Search filters" },
  ],
};

const LIMIT = 3;

const PLANNING: Column[] = [
  { id: "backlog", title: "Backlog" },
  { id: "today", title: "Today", hint: `Holds ${LIMIT} tasks at most.` },
];

const PLANNED: Record<"backlog" | "today", Task[]> = {
  backlog: [
    { id: "pricing", title: "Pricing page", note: "Copy from marketing" },
    {
      id: "onboarding",
      title: "Onboarding emails",
      note: "Two of five drafted",
    },
  ],
  today: [
    { id: "standup", title: "Stand-up notes", note: "Share by 10:00" },
    { id: "review", title: "Code review", note: "Search filters" },
    { id: "payroll", title: "Payroll check", note: "Before noon" },
  ],
};

// Only a full Today refuses here, so a refusal into it says the board's reason.
const LIMIT_LABELS: Partial<SortableLabels> = {
  rejected: (place) =>
    place.to.list === "today"
      ? `Today holds ${LIMIT} tasks at most.`
      : SORTABLE_LABELS.rejected(place),
};

const TODO_COLUMN: Column = { id: "todo", title: "To do" };
const REVIEW_COLUMN: Column = { id: "review", title: "In review" };
const DONE_COLUMN: Column = { id: "done", title: "Done" };
const REVIEW_COLUMNS = [TODO_COLUMN, REVIEW_COLUMN, DONE_COLUMN];

const REVIEW_TASKS: Record<"todo" | "review" | "done", Task[]> = {
  todo: [
    {
      id: "contracts",
      title: "Contractor agreements",
      note: "Before the audit",
    },
    { id: "travel", title: "Book travel", note: "Planning week" },
  ],
  review: [{ id: "budget", title: "Budget review", note: "With finance" }],
  done: [
    { id: "retro", title: "Sprint retro", note: "Notes shared" },
    { id: "pricing", title: "Pricing page", note: "Shipped Monday" },
    {
      id: "onboarding",
      title: "Onboarding emails",
      note: "Sent to 1,200 users",
    },
  ],
};

const BACKLOG_LANE = {
  id: "backlog",
  title: "Backlog",
  hint: "In priority order",
} as const;
const PROGRESS_LANE = {
  id: "progress",
  title: "In progress",
  hint: "By due date",
} as const;
const DONE_LANE = { id: "done", title: "Done", hint: "By due date" } as const;
const LANES: { id: Lane; title: string; hint: string }[] = [
  BACKLOG_LANE,
  PROGRESS_LANE,
  DONE_LANE,
];

const LANE_TITLES: Record<Lane, string> = {
  backlog: BACKLOG_LANE.title,
  progress: PROGRESS_LANE.title,
  done: DONE_LANE.title,
};

const BOARD: BoardTask[] = [
  {
    id: "pricing",
    title: "Pricing page",
    status: "backlog",
    due: "2026-12-04",
  },
  { id: "survey", title: "Survey", status: "backlog", due: "2026-12-10" },
  { id: "invoices", title: "Invoices", status: "backlog", due: "2026-11-28" },
  {
    id: "newsletter",
    title: "Newsletter",
    status: "progress",
    due: "2026-11-24",
  },
  { id: "budget", title: "Budget", status: "progress", due: "2026-11-21" },
  { id: "hiring", title: "Hiring plan", status: "progress", due: "2026-11-26" },
  { id: "launch", title: "Launch", status: "done", due: "2026-11-18" },
  { id: "retro", title: "Retro", status: "done", due: "2026-11-14" },
  { id: "offsite", title: "Offsite", status: "done", due: "2026-11-16" },
];

// Only Done → Backlog is refused here, so a refusal into the backlog says the board's reason.
const LANE_LABELS: Partial<SortableLabels> = {
  rejected: (place) =>
    place.to.list === "backlog"
      ? "Done tasks don't go back to the backlog."
      : SORTABLE_LABELS.rejected(place),
};

const DUE = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function titleOf(columns: Column[], list: string) {
  return columns.find((column) => column.id === list)?.title ?? list;
}

function byDue(a: BoardTask, b: BoardTask) {
  return a.due.localeCompare(b.due);
}

// In-list steps where the user sets the order, then one Move to per other list. After a move the
// sortable focuses the card's own trigger again, even when the card remounts in another list.
function MoveMenu({
  label,
  columns,
  landing,
}: {
  label: string;
  columns: Column[];
  landing?: Landing;
}) {
  const { index, count, list, ranked, canMove, move } = useSortableItem();
  const landed = React.useRef<string | null>(null);
  const steps = ranked ? IN_LIST_STEPS : [];
  const others = columns.filter((column) => column.id !== list);

  function run(to: SortableTarget, event: React.MouseEvent) {
    landed.current = move(to, event.nativeEvent)
      ? (to.list ?? list ?? null)
      : null;
  }

  // Nothing moved: back to the trigger, as by default. A move: the sortable has placed focus,
  // unless the card went where it is not drawn, and then `landing` names the control that takes it.
  function returnFocus() {
    if (landed.current === null) return true;

    return landing?.(landed.current) ?? false;
  }

  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) landed.current = null;
      }}
    >
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" />}>
        <IconPlaceholder
          lucide="MoreHorizontalIcon"
          tabler="IconDots"
          hugeicons="MoreHorizontalCircle01Icon"
          phosphor="DotsThreeOutlineIcon"
          remixicon="RiMoreLine"
        />
        <span className="sr-only">Move {label}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-48"
        finalFocus={returnFocus}
      >
        {steps.length ? (
          <DropdownMenuGroup>
            {steps.map((step) => {
              const to = step.to({ index, count });

              return (
                <DropdownMenuItem
                  key={step.text}
                  disabled={!canMove(to)}
                  onClick={(event) => run(to, event)}
                >
                  {step.text}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>
        ) : null}
        {steps.length && others.length ? <DropdownMenuSeparator /> : null}
        <DropdownMenuGroup>
          {others.map((column) => {
            const to = { list: column.id };

            return (
              <DropdownMenuItem
                key={column.id}
                disabled={!canMove(to)}
                onClick={(event) => run(to, event)}
              >
                Move to {column.title}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TaskCard({
  task,
  columns,
  landing,
}: {
  task: Task;
  columns: Column[];
  landing?: Landing;
}) {
  return (
    <SortableItem value={task.id} render={<Item variant="outline" size="sm" />}>
      <SortableItemHandle />
      <ItemContent>
        <ItemTitle>{task.title}</ItemTitle>
        {task.note ? <ItemDescription>{task.note}</ItemDescription> : null}
      </ItemContent>
      <ItemActions>
        <MoveMenu label={task.title} columns={columns} landing={landing} />
      </ItemActions>
    </SortableItem>
  );
}

function LaneHeading({
  id,
  column,
  children,
}: {
  id: string;
  column: Column;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-1 flex-col gap-1">
        <h3 id={id} className="text-sm font-medium">
          {column.title}
        </h3>
        {column.hint ? (
          <p className="text-sm text-muted-foreground">{column.hint}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}

// The whole lane takes the drop: its heading, its cards and, while it has none, its empty text.
function TaskLane({
  column,
  columns,
  landing,
  scroll,
}: {
  column: Column;
  columns: Column[];
  landing?: Landing;
  scroll?: boolean;
}) {
  const titleId = React.useId();

  return (
    <SortableList value={column.id} className="flex flex-col gap-3">
      <LaneHeading id={titleId} column={column} />
      <SortableListContent
        aria-labelledby={titleId}
        render={<ItemGroup />}
        // Padding keeps a dragged card's outline uncut, and the negative margin keeps the cards in
        // line with the heading; each card is relative, so its sr-only names stay inside.
        className={scroll ? "-m-1 max-h-80 overflow-y-auto p-1" : undefined}
      >
        {(task: Task) => (
          <TaskCard task={task} columns={columns} landing={landing} />
        )}
      </SortableListContent>
      <SortableListEmpty>{column.empty}</SortableListEmpty>
    </SortableList>
  );
}

function TaskLists({
  columns,
  initial,
  hint,
  scroll,
}: {
  columns: Column[];
  initial: Record<string, Task[]>;
  hint?: React.ReactNode;
  scroll?: boolean;
}) {
  const [lists, setLists] = React.useState(initial);

  return (
    <div className="flex flex-col gap-4">
      {hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
      <SortableLists
        value={lists}
        onValueChange={setLists}
        getItemLabel={(task) => task.title}
        getListLabel={(list) => titleOf(columns, list)}
        className="grid gap-6 md:grid-cols-2"
      >
        {columns.map((column) => (
          <TaskLane
            key={column.id}
            column={column}
            columns={columns}
            scroll={scroll}
          />
        ))}
        <SortableOverlay>
          {({ item }: { value: string; item: Task }) => (
            <TaskCard task={item} columns={columns} />
          )}
        </SortableOverlay>
      </SortableLists>
    </div>
  );
}

// The visible hint repeats what the handles' description tells screen readers.
const KEYBOARD_HINT = (
  <>
    Drag a card by its handle, within its list or to the other one. Or focus a
    handle and press <Kbd>Space</Kbd>, move with the arrow keys, across the
    lists too, and press <Kbd>Space</Kbd> again to drop. <Kbd>Esc</Kbd> cancels.
  </>
);

// A full Today is closed to every card from the backlog; its own cards still reorder.
function WipLimit() {
  const [lists, setLists] = React.useState(PLANNED);
  const full = lists.today.length >= LIMIT;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        While Today is full, a card from the backlog can&apos;t go there: its
        Move to Today is disabled and a drag shows Today refused. Move a task
        out of Today to make room.
      </p>
      <SortableLists
        value={lists}
        onValueChange={setLists}
        getItemLabel={(task) => task.title}
        getListLabel={(list) => titleOf(PLANNING, list)}
        canMove={({ from, to }) =>
          to.list !== "today" || from.list === "today" || !full
        }
        labels={LIMIT_LABELS}
        className="grid gap-6 md:grid-cols-2"
      >
        {PLANNING.map((column) => (
          <TaskLane key={column.id} column={column} columns={PLANNING} />
        ))}
        <SortableOverlay>
          {({ item }: { value: string; item: Task }) => (
            <TaskCard task={item} columns={PLANNING} />
          )}
        </SortableOverlay>
      </SortableLists>
    </div>
  );
}

// A collapsed lane draws no cards, so it is closed to drags; Move to still reaches it, and the
// menu then hands focus to the lane's toggle, since the card it was opened from is gone.
function CollapsedDone() {
  const [lists, setLists] = React.useState(REVIEW_TASKS);
  const [open, setOpen] = React.useState(false);
  const titleId = React.useId();
  const toggleId = React.useId();
  const landing = (list: string) =>
    list === DONE_COLUMN.id && !open ? document.getElementById(toggleId) : null;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        While Done is collapsed it takes no drags: over it a card shows back
        home, a release there cancels and the keys skip it. Move to Done still
        reaches it, and focus then goes to Done&apos;s toggle.
      </p>
      <SortableLists
        value={lists}
        onValueChange={setLists}
        getItemLabel={(task) => task.title}
        getListLabel={(list) => titleOf(REVIEW_COLUMNS, list)}
        className="grid gap-6 md:grid-cols-3"
      >
        <TaskLane
          column={TODO_COLUMN}
          columns={REVIEW_COLUMNS}
          landing={landing}
        />
        <TaskLane
          column={REVIEW_COLUMN}
          columns={REVIEW_COLUMNS}
          landing={landing}
        />
        <SortableList value={DONE_COLUMN.id}>
          <Collapsible open={open} onOpenChange={setOpen}>
            <LaneHeading id={titleId} column={DONE_COLUMN}>
              <Badge variant="secondary">{lists.done.length}</Badge>
              <CollapsibleTrigger
                id={toggleId}
                render={<Button variant="ghost" size="icon-sm" />}
              >
                <IconPlaceholder
                  lucide="ChevronsUpDownIcon"
                  tabler="IconSelector"
                  hugeicons="UnfoldMoreIcon"
                  phosphor="CaretUpDownIcon"
                  remixicon="RiExpandUpDownLine"
                />
                <span className="sr-only">Toggle Done</span>
              </CollapsibleTrigger>
            </LaneHeading>
            <CollapsibleContent className="mt-3">
              <div className="flex flex-col gap-3">
                <SortableListContent
                  aria-labelledby={titleId}
                  render={<ItemGroup />}
                >
                  {(task: Task) => (
                    <TaskCard task={task} columns={REVIEW_COLUMNS} />
                  )}
                </SortableListContent>
                <SortableListEmpty />
              </div>
            </CollapsibleContent>
          </Collapsible>
        </SortableList>
        <SortableOverlay>
          {({ item }: { value: string; item: Task }) => (
            <TaskCard task={item} columns={REVIEW_COLUMNS} />
          )}
        </SortableOverlay>
      </SortableLists>
    </div>
  );
}

// A status lane wraps its cards: they sit by due date, not where they were dropped.
function LaneCard({ task }: { task: BoardTask }) {
  return (
    <SortableItem
      value={task.id}
      render={<Item variant="outline" size="sm" />}
      className="in-data-unranked:w-fit"
    >
      <SortableItemHandle />
      <ItemContent>
        <ItemTitle>{task.title}</ItemTitle>
        <ItemDescription>Due {DUE.format(new Date(task.due))}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <MoveMenu label={task.title} columns={LANES} />
      </ItemActions>
    </SortableItem>
  );
}

function BoardLane({ lane }: { lane: (typeof LANES)[number] }) {
  const titleId = React.useId();

  return (
    <SortableList value={lane.id} className="flex flex-col gap-3">
      <LaneHeading id={titleId} column={lane} />
      <SortableListContent
        aria-labelledby={titleId}
        render={<ItemGroup />}
        className="data-unranked:flex-row data-unranked:flex-wrap"
      >
        {(task: BoardTask) => <LaneCard task={task} />}
      </SortableListContent>
      <SortableListEmpty />
    </SortableList>
  );
}

// One flat array with a status per task: the lanes are derived from it, the backlog in the array's
// order and the status lanes by due date, and a move stamps the task with the lane it went to.
function TaskBoard() {
  const [tasks, setTasks] = React.useState(BOARD);
  const lanes = React.useMemo<Record<Lane, BoardTask[]>>(
    () => ({
      backlog: tasks.filter((task) => task.status === "backlog"),
      progress: tasks.filter((task) => task.status === "progress").sort(byDue),
      done: tasks.filter((task) => task.status === "done").sort(byDue),
    }),
    [tasks],
  );

  function place(
    next: Record<Lane, BoardTask[]>,
    details: SortableListsChangeDetails<Lane>,
  ) {
    const status = details.to.list;
    setTasks(
      LANES.flatMap((lane) => next[lane.id]).map((task) =>
        task.id === details.id ? { ...task, status } : task,
      ),
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Backlog is ranked: drag to reorder it. In progress and Done are sets
        shown by due date: a card dropped there joins the lane and takes its
        date&apos;s place. The keys stop once on each of them, and a release on
        a card&apos;s own lane cancels. Done tasks don&apos;t go back to the
        backlog.
      </p>
      <SortableLists
        value={lanes}
        onValueChange={place}
        getItemLabel={(task) => task.title}
        getListLabel={(lane) => LANE_TITLES[lane]}
        isListRanked={(lane) => lane === "backlog"}
        canMove={({ from, to }) =>
          !(from.list === "done" && to.list === "backlog")
        }
        labels={LANE_LABELS}
        className="grid gap-6 md:grid-cols-2"
      >
        <BoardLane lane={BACKLOG_LANE} />
        <div className="flex flex-col gap-6">
          <BoardLane lane={PROGRESS_LANE} />
          <BoardLane lane={DONE_LANE} />
        </div>
        <SortableOverlay>
          {({ item }: { value: string; item: BoardTask }) => (
            <LaneCard task={item} />
          )}
        </SortableOverlay>
      </SortableLists>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Sortable/Lists",
  decorators: [
    (Story) => (
      <div className="w-full max-w-4xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <TaskLists columns={STAGES} initial={STAGE_TASKS} hint={KEYBOARD_HINT} />
  ),
};

export const EmptyList: Story = {
  render: () => <TaskLists columns={INBOX} initial={INBOX_TASKS} />,
};

// Lanes taller than the board allows scroll inside a fixed height, each list its own scroller.
export const ScrollingLanes: Story = {
  render: () => (
    <TaskLists
      columns={SPRINT}
      initial={SPRINT_TASKS}
      hint="Each lane scrolls inside its own height, as a board's lanes do once they hold many cards."
      scroll
    />
  ),
};

export const RefusedList: Story = { render: () => <WipLimit /> };

export const CollapsedLane: Story = { render: () => <CollapsedDone /> };

// Lanes with no rank beside a ranked one: the status lanes hold members, the block sorts them.
export const Lanes: Story = { render: () => <TaskBoard /> };
