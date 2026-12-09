import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { DirectionProvider } from "@/components/ui/direction";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemHeader,
  ItemTitle,
} from "@/components/ui/item";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import {
  Sortable,
  SortableContent,
  SortableItem,
  SortableItemHandle,
  SortableOverlay,
  useSortableItem,
} from "@/components/ui/cilo/sortable/sortable";
import type {
  SortableActions,
  SortableChangeDetails,
  SortableTarget,
} from "@/components/ui/cilo/sortable/sortable";

interface Task {
  id: string;
  title: string;
  note?: string;
  locked?: boolean;
}

interface Tag {
  id: string;
  label: string;
}

interface Photo {
  id: string;
  title: string;
  place: string;
}

// One entry of a Move menu: where it sends the item, from its place now.
interface MoveStep {
  text: string;
  to: (place: { index: number; count: number }) => SortableTarget;
}

const TASKS: Task[] = [
  { id: "newsletter", title: "Newsletter", note: "Draft due Thursday" },
  { id: "budget", title: "Budget review", note: "With finance, 30 min" },
  { id: "hiring", title: "Hiring plan", note: "Two roles for the spring" },
  { id: "launch", title: "Launch checklist", note: "Sign-off from support" },
  { id: "offsite", title: "Team offsite", note: "Pick a venue" },
];

const ARCHIVED: Task[] = [
  { id: "retro", title: "Sprint retro", note: "Notes shared" },
  { id: "pricing", title: "Pricing page", note: "Shipped Monday" },
  { id: "onboarding", title: "Onboarding emails", note: "Sent to 1,200 users" },
];

const WITH_LOCKED: Task[] = [
  {
    id: "agenda",
    title: "Board agenda",
    note: "Locked while legal reviews it",
    locked: true,
  },
  { id: "forecast", title: "Revenue forecast", note: "Numbers from Tuesday" },
  { id: "survey", title: "Customer survey", note: "Close on Friday" },
  { id: "roadmap", title: "Roadmap update", note: "Draft for review" },
];

const LONG_TASKS: Task[] = [
  {
    id: "lease",
    title:
      "Renew the office lease and confirm the parking spaces with facilities",
  },
  {
    id: "contracts",
    title:
      "Collect the signed contractor agreements before the audit window closes",
  },
  {
    id: "inbox",
    title:
      "Move the support inbox to the shared mailbox and archive the old one",
  },
  { id: "travel", title: "Book travel for the quarterly planning week" },
];

const COLUMNS: Task[] = [
  { id: "name", title: "Name" },
  { id: "status", title: "Status" },
  { id: "owner", title: "Owner" },
  { id: "due", title: "Due date" },
  { id: "priority", title: "Priority" },
];

const TAGS: Tag[] = [
  { id: "urgent", label: "Urgent" },
  { id: "design", label: "Design" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "docs", label: "Docs" },
  { id: "research", label: "Research" },
];

const PHOTOS: Photo[] = [
  { id: "harbour", title: "Harbour", place: "Lisbon" },
  { id: "dunes", title: "Dunes", place: "Namib" },
  { id: "glacier", title: "Glacier", place: "Patagonia" },
  { id: "canyon", title: "Canyon", place: "Utah" },
  { id: "lagoon", title: "Lagoon", place: "Bora Bora" },
  { id: "meadow", title: "Meadow", place: "Tyrol" },
];

const ROW_JUMPS: MoveStep[] = [
  { text: "Move to top", to: () => ({ index: 0 }) },
  { text: "Move to bottom", to: ({ count }) => ({ index: count - 1 }) },
];

const TILE_STEPS: MoveStep[] = [
  { text: "Move earlier", to: ({ index }) => ({ index: index - 1 }) },
  { text: "Move later", to: ({ index }) => ({ index: index + 1 }) },
  { text: "Move to start", to: () => ({ index: 0 }) },
  { text: "Move to end", to: ({ count }) => ({ index: count - 1 }) },
];

const SAVE_MS = 800;

// Move up and down for the item this sits in; a place it cannot take leaves the button disabled.
function MoveUpDown({ label }: { label: string }) {
  const { index, canMove, move } = useSortableItem();
  const up = { index: index - 1 };
  const down = { index: index + 1 };

  return (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={!canMove(up)}
        onClick={(event) => move(up, event.nativeEvent)}
      >
        <IconPlaceholder
          lucide="ChevronUpIcon"
          tabler="IconChevronUp"
          hugeicons="ArrowUp01Icon"
          phosphor="CaretUpIcon"
          remixicon="RiArrowUpSLine"
        />
        <span className="sr-only">Move {label} up</span>
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={!canMove(down)}
        onClick={(event) => move(down, event.nativeEvent)}
      >
        <IconPlaceholder
          lucide="ChevronDownIcon"
          tabler="IconChevronDown"
          hugeicons="ArrowDown01Icon"
          phosphor="CaretDownIcon"
          remixicon="RiArrowDownSLine"
        />
        <span className="sr-only">Move {label} down</span>
      </Button>
    </>
  );
}

// Earlier and later along a row: the chevrons turn round on a right-to-left page.
function MoveEarlierLater({ label }: { label: string }) {
  const { index, canMove, move } = useSortableItem();
  const earlier = { index: index - 1 };
  const later = { index: index + 1 };

  return (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={!canMove(earlier)}
        onClick={(event) => move(earlier, event.nativeEvent)}
      >
        <IconPlaceholder
          lucide="ChevronLeftIcon"
          tabler="IconChevronLeft"
          hugeicons="ArrowLeft01Icon"
          phosphor="CaretLeftIcon"
          remixicon="RiArrowLeftSLine"
          className="rtl:rotate-180"
        />
        <span className="sr-only">Move {label} earlier</span>
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        disabled={!canMove(later)}
        onClick={(event) => move(later, event.nativeEvent)}
      >
        <IconPlaceholder
          lucide="ChevronRightIcon"
          tabler="IconChevronRight"
          hugeicons="ArrowRight01Icon"
          phosphor="CaretRightIcon"
          remixicon="RiArrowRightSLine"
          className="rtl:rotate-180"
        />
        <span className="sr-only">Move {label} later</span>
      </Button>
    </>
  );
}

// A Move menu with its own trigger, never the grip; after a move the sortable puts focus back
// on this trigger, so the menu keeps its default return focus.
function MoveMenu({ label, steps }: { label: string; steps: MoveStep[] }) {
  const { index, count, canMove, move } = useSortableItem();

  return (
    <DropdownMenu>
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
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          {steps.map((step) => {
            const to = step.to({ index, count });

            return (
              <DropdownMenuItem
                key={step.text}
                disabled={!canMove(to)}
                onClick={(event) => move(to, event.nativeEvent)}
              >
                {step.text}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ItemTitle keeps to one line; a long label goes in as plain text, which wraps.
function TaskRow({ task, wrap = false }: { task: Task; wrap?: boolean }) {
  return (
    <SortableItem
      value={task.id}
      disabled={task.locked}
      render={<Item variant="outline" size="sm" />}
    >
      <SortableItemHandle />
      <ItemContent>
        {wrap ? task.title : <ItemTitle>{task.title}</ItemTitle>}
        {task.note ? <ItemDescription>{task.note}</ItemDescription> : null}
      </ItemContent>
      <ItemActions>
        <MoveUpDown label={task.title} />
        <MoveMenu label={task.title} steps={ROW_JUMPS} />
      </ItemActions>
    </SortableItem>
  );
}

function TaskList({
  title,
  hint,
  initial,
  disabled,
  wrap,
}: {
  title: string;
  hint?: React.ReactNode;
  initial: Task[];
  disabled?: boolean;
  wrap?: boolean;
}) {
  const [tasks, setTasks] = React.useState(initial);
  const titleId = React.useId();

  return (
    <Sortable
      value={tasks}
      onValueChange={setTasks}
      getItemLabel={(task) => task.title}
      disabled={disabled}
      className="flex flex-col gap-3"
    >
      <div className="flex flex-col gap-1">
        <h3 id={titleId} className="text-sm font-medium">
          {title}
        </h3>
        {hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
      </div>
      <SortableContent aria-labelledby={titleId} render={<ItemGroup />}>
        {tasks.map((task) => (
          <TaskRow key={task.id} task={task} wrap={wrap} />
        ))}
      </SortableContent>
    </Sortable>
  );
}

// The visible hint repeats what the handles' description tells screen readers.
const KEYBOARD_HINT = (
  <>
    Drag a handle, or focus one and press <Kbd>Space</Kbd>, move with the arrow
    keys and press <Kbd>Space</Kbd> again to drop. <Kbd>Esc</Kbd> cancels.
  </>
);

function TagChip({ tag }: { tag: Tag }) {
  return (
    <SortableItem
      value={tag.id}
      render={<Item variant="outline" size="sm" />}
      className="w-fit shrink-0 flex-nowrap"
    >
      <SortableItemHandle />
      <ItemTitle>{tag.label}</ItemTitle>
      <ItemActions>
        <MoveEarlierLater label={tag.label} />
      </ItemActions>
    </SortableItem>
  );
}

// One row that never wraps: it scrolls sideways instead; a row that wraps is a grid. -m-1 p-1
// keep a dragged chip's outline uncut, in line; each chip is relative, so its names stay inside.
function TagRow() {
  const [tags, setTags] = React.useState(TAGS);
  const titleId = React.useId();

  return (
    <Sortable
      value={tags}
      onValueChange={setTags}
      getItemLabel={(tag) => tag.label}
      orientation="horizontal"
      className="flex flex-col gap-3"
    >
      <h3 id={titleId} className="text-sm font-medium">
        Tag order
      </h3>
      <SortableContent
        aria-labelledby={titleId}
        className="-m-1 flex flex-nowrap gap-2 overflow-x-auto p-1 pb-2"
      >
        {tags.map((tag) => (
          <TagChip key={tag.id} tag={tag} />
        ))}
      </SortableContent>
    </Sortable>
  );
}

// The whole tile drags; its handle is the keyboard's way in, and its menu the way without a drag.
function PhotoTile({ photo }: { photo: Photo }) {
  return (
    <SortableItem
      value={photo.id}
      dragArea="item"
      render={<Item variant="outline" />}
    >
      <ItemHeader>
        <div className="flex aspect-square w-full items-center justify-center rounded-sm bg-muted text-muted-foreground">
          <IconPlaceholder
            lucide="ImageIcon"
            tabler="IconPhoto"
            hugeicons="Image01Icon"
            phosphor="ImageIcon"
            remixicon="RiImageLine"
          />
        </div>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>{photo.title}</ItemTitle>
        <ItemDescription>{photo.place}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <SortableItemHandle />
        <MoveMenu label={photo.title} steps={TILE_STEPS} />
      </ItemActions>
    </SortableItem>
  );
}

// The overlay draws the same tile under the pointer; the tile left in place marks where it lands.
function Gallery() {
  const [photos, setPhotos] = React.useState(PHOTOS);
  const titleId = React.useId();

  return (
    <Sortable
      value={photos}
      onValueChange={setPhotos}
      getItemLabel={(photo) => photo.title}
      orientation="grid"
      className="flex flex-col gap-3"
    >
      <h3 id={titleId} className="text-sm font-medium">
        Album
      </h3>
      <SortableContent
        aria-labelledby={titleId}
        render={<ItemGroup />}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3"
      >
        {photos.map((photo) => (
          <PhotoTile key={photo.id} photo={photo} />
        ))}
      </SortableContent>
      <SortableOverlay>
        {({ item }: { value: string; item: Photo }) => (
          <PhotoTile photo={item} />
        )}
      </SortableOverlay>
    </Sortable>
  );
}

function ColumnRow({ column }: { column: Task }) {
  return (
    <SortableItem
      value={column.id}
      render={<Item variant="outline" size="xs" />}
    >
      <SortableItemHandle />
      <ItemContent>
        <ItemTitle>{column.title}</ItemTitle>
      </ItemContent>
      <ItemActions>
        <MoveUpDown label={column.title} />
      </ItemActions>
    </SortableItem>
  );
}

// Escape during a keyboard drag cancels the drag only; a second Escape closes the popover.
function ColumnsPopover() {
  const [columns, setColumns] = React.useState(COLUMNS);
  const titleId = React.useId();

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <IconPlaceholder
          lucide="Columns3Icon"
          tabler="IconColumns3"
          hugeicons="LayoutThreeColumnIcon"
          phosphor="ColumnsIcon"
          remixicon="RiLayoutColumnLine"
        />
        Arrange columns
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle id={titleId}>Columns</PopoverTitle>
          <PopoverDescription>
            The table shows them in this order.
          </PopoverDescription>
        </PopoverHeader>
        <Sortable
          value={columns}
          onValueChange={setColumns}
          getItemLabel={(column) => column.title}
        >
          <SortableContent aria-labelledby={titleId} render={<ItemGroup />}>
            {columns.map((column) => (
              <ColumnRow key={column.id} column={column} />
            ))}
          </SortableContent>
        </Sortable>
      </PopoverContent>
    </Popover>
  );
}

// The id of the task this one follows, or null for the first.
function neighbourOf(tasks: Task[], id: string) {
  const at = tasks.findIndex((task) => task.id === id);

  return at > 0 ? (tasks[at - 1]?.id ?? null) : null;
}

// The moved task goes back after its old neighbour, found by id in the order held before.
function putBack(tasks: Task[], id: string, after: string | null) {
  const moved = tasks.find((task) => task.id === id);
  if (!moved) return tasks;
  const rest = tasks.filter((task) => task.id !== id);
  const at =
    after === null ? 0 : rest.findIndex((task) => task.id === after) + 1;

  return [...rest.slice(0, at), moved, ...rest.slice(at)];
}

// The owner saves each move; a failed save sets the old order back as value, which says nothing
// and moves no focus, so the block says it through the sortable's own region.
function SavedOrder() {
  const [tasks, setTasks] = React.useState(TASKS);
  const [failNext, setFailNext] = React.useState(true);
  const [status, setStatus] = React.useState("All changes saved");
  const actionsRef = React.useRef<SortableActions | null>(null);
  const timers = React.useRef(new Set<number>());
  // Per task, its newest unsaved move: the neighbour it followed when its place was last saved,
  // and its last save, which the next one waits for.
  const unsaved = React.useRef(
    new Map<string, { after: string | null; sent: Promise<unknown> }>(),
  );
  const titleId = React.useId();
  const switchId = React.useId();

  React.useEffect(() => {
    const pending = timers.current;

    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  // The stand-in server: one save takes SAVE_MS and fails when the switch said so.
  function send(fail: boolean) {
    return new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(() => {
        timers.current.delete(timer);
        if (fail) reject(new Error("Couldn't save"));
        else resolve();
      }, SAVE_MS);
      timers.current.add(timer);
    });
  }

  function save(next: Task[], details: SortableChangeDetails) {
    const { id } = details;
    const label = tasks.find((task) => task.id === id)?.title ?? id;
    const last = unsaved.current.get(id);
    const fail = failNext;
    // One task's saves go out one at a time, so they settle in the order its moves were made.
    const saving = (last?.sent ?? Promise.resolve()).then(() => send(fail));
    const move = {
      after: last ? last.after : neighbourOf(tasks, id),
      sent: saving.catch(() => undefined),
    };
    unsaved.current.set(id, move);
    setTasks(next);
    setFailNext(false);
    setStatus("Saving…");
    saving.then(
      () => {
        const newest = unsaved.current.get(id);
        // A newer move of the task is still saving: this place is where its failure goes back to.
        if (newest !== move) {
          if (newest) newest.after = neighbourOf(next, id);
          return;
        }
        unsaved.current.delete(id);
        if (unsaved.current.size > 0) return;
        setStatus("All changes saved");
        actionsRef.current?.announce("Order saved.");
      },
      () => {
        // A newer move of the task replaced this one, so the task stays where that put it.
        if (unsaved.current.get(id) !== move) return;
        unsaved.current.delete(id);
        setTasks((current) => putBack(current, id, move.after));
        setStatus("Couldn't save, the order was put back");
        actionsRef.current?.announce(
          `Couldn't save the order. ${label} is back where it was.`,
        );
      },
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Switch
          id={switchId}
          checked={failNext}
          onCheckedChange={setFailNext}
        />
        <Label htmlFor={switchId}>Fail the next save</Label>
      </div>
      <Sortable
        value={tasks}
        onValueChange={save}
        getItemLabel={(task) => task.title}
        actionsRef={actionsRef}
        className="flex flex-col gap-3"
      >
        <h3 id={titleId} className="text-sm font-medium">
          This week
        </h3>
        <SortableContent aria-labelledby={titleId} render={<ItemGroup />}>
          {tasks.map((task) => (
            <TaskRow key={task.id} task={task} />
          ))}
        </SortableContent>
      </Sortable>
      <div className="flex flex-col gap-1 text-sm text-muted-foreground">
        <p>{status}</p>
        <p>Order: {tasks.map((task) => task.title).join(", ")}</p>
      </div>
    </div>
  );
}

function DisabledLists() {
  return (
    <div className="flex flex-col gap-8">
      <TaskList
        title="Last sprint (archived)"
        hint="An archived list can't be reordered."
        initial={ARCHIVED}
        disabled
      />
      <TaskList
        title="Board prep"
        hint="The locked agenda stays put; the others move around it."
        initial={WITH_LOCKED}
      />
    </div>
  );
}

function RightToLeft() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-col gap-8">
        <TagRow />
        <Gallery />
      </div>
    </DirectionProvider>
  );
}

const meta: Meta = {
  title: "Components/Sortable/Core",
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <TaskList title="This week" hint={KEYBOARD_HINT} initial={TASKS} />
  ),
};

export const Horizontal: Story = { render: () => <TagRow /> };

export const Grid: Story = { render: () => <Gallery /> };

export const Disabled: Story = { render: () => <DisabledLists /> };

export const InPopover: Story = {
  name: "In Popover",
  render: () => <ColumnsPopover />,
};

export const Controlled: Story = { render: () => <SavedOrder /> };

export const RTL: Story = { render: () => <RightToLeft /> };

// Long labels on a phone-width column: they wrap, the handle and Move controls keep their size.
export const Narrow: Story = {
  render: () => (
    <div className="w-full max-w-xs">
      <TaskList title="Admin" initial={LONG_TASKS} wrap />
    </div>
  ),
};
