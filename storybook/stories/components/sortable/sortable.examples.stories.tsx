import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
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
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import {
  Sortable,
  SortableContent,
  SortableItem,
  SortableItemHandle,
  SortableOverlay,
  useSortableItem,
} from "@/components/ui/cilo/sortable/sortable";
import type { SortableTarget } from "@/components/ui/cilo/sortable/sortable";
import {
  SortableList,
  SortableListContent,
  SortableListEmpty,
  SortableLists,
} from "@/components/ui/cilo/sortable/sortable-lists";

interface Section {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface Column {
  id: string;
  title: string;
}

// One entry of a Move menu: where it sends the item, from its place now.
interface MoveStep {
  text: string;
  to: (place: { index: number; count: number }) => SortableTarget;
}

const FAVORITES: Section[] = [
  {
    id: "newsletter",
    label: "Newsletter",
    icon: (
      <IconPlaceholder
        lucide="BellIcon"
        tabler="IconBell"
        hugeicons="Notification01Icon"
        phosphor="BellIcon"
        remixicon="RiNotification3Line"
      />
    ),
  },
  {
    id: "downloads",
    label: "Downloads",
    icon: (
      <IconPlaceholder
        lucide="CloudDownloadIcon"
        tabler="IconCloudDownload"
        hugeicons="CloudDownloadIcon"
        phosphor="CloudArrowDownIcon"
        remixicon="RiDownloadCloud2Line"
      />
    ),
  },
  {
    id: "team",
    label: "Team Account",
    icon: (
      <IconPlaceholder
        lucide="UsersIcon"
        tabler="IconUsers"
        hugeicons="UserMultipleIcon"
        phosphor="UsersIcon"
        remixicon="RiTeamLine"
      />
    ),
  },
];

const OTHERS: Section[] = [
  {
    id: "questions",
    label: "Questions",
    icon: (
      <IconPlaceholder
        lucide="CircleHelpIcon"
        tabler="IconHelpCircle"
        hugeicons="HelpCircleIcon"
        phosphor="QuestionIcon"
        remixicon="RiQuestionLine"
      />
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: (
      <IconPlaceholder
        lucide="UserCogIcon"
        tabler="IconUserCog"
        hugeicons="UserSettings01Icon"
        phosphor="UserGearIcon"
        remixicon="RiUserSettingsLine"
      />
    ),
  },
  {
    id: "activity",
    label: "Activity",
    icon: (
      <IconPlaceholder
        lucide="ActivityIcon"
        tabler="IconActivity"
        hugeicons="Activity01Icon"
        phosphor="PulseIcon"
        remixicon="RiPulseLine"
      />
    ),
  },
];

const SHARED: Column[] = [
  { id: "favorites", title: "Favorites" },
  { id: "others", title: "Other sections" },
];

const SHARED_SECTIONS: Record<"favorites" | "others", Section[]> = {
  favorites: FAVORITES,
  others: OTHERS,
};

const IN_LIST_STEPS: MoveStep[] = [
  { text: "Move up", to: ({ index }) => ({ index: index - 1 }) },
  { text: "Move down", to: ({ index }) => ({ index: index + 1 }) },
  { text: "Move to top", to: () => ({ index: 0 }) },
  { text: "Move to bottom", to: ({ count }) => ({ index: count - 1 }) },
];

// The way to move a row without dragging. In shared lists a move may remount the row in the other
// list, where the sortable focuses its trigger again, so the menu returns focus only when nothing moved.
function MoveMenu({ label, lists }: { label: string; lists?: Column[] }) {
  const { index, count, list, canMove, move } = useSortableItem();
  const moved = React.useRef(false);
  const others = (lists ?? []).filter((each) => each.id !== list);

  function run(to: SortableTarget, event: React.MouseEvent) {
    moved.current = move(to, event.nativeEvent);
  }

  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) moved.current = false;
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
        finalFocus={lists ? () => !moved.current : undefined}
      >
        <DropdownMenuGroup>
          {IN_LIST_STEPS.map((step) => {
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
        {others.length ? (
          <>
            <DropdownMenuSeparator />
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
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// A section row: the whole row drags, and its trailing grip is the keyboard's way in.
function SectionRow({
  section,
  lists,
}: {
  section: Section;
  lists?: Column[];
}) {
  return (
    <SortableItem
      value={section.id}
      dragArea="item"
      render={<Item variant="outline" size="sm" />}
    >
      <ItemMedia variant="icon">{section.icon}</ItemMedia>
      <ItemContent>
        <ItemTitle>{section.label}</ItemTitle>
      </ItemContent>
      <ItemActions>
        <MoveMenu label={section.label} lists={lists} />
        <SortableItemHandle />
      </ItemActions>
    </SortableItem>
  );
}

// Only the leading handle drags, so the row's text stays selectable.
function HandleRow({ section }: { section: Section }) {
  return (
    <SortableItem
      value={section.id}
      render={<Item variant="outline" size="sm" />}
    >
      <SortableItemHandle>
        <IconPlaceholder
          lucide="MoveIcon"
          tabler="IconArrowsMove"
          hugeicons="MoveIcon"
          phosphor="ArrowsOutCardinalIcon"
          remixicon="RiDragMove2Line"
        />
      </SortableItemHandle>
      <ItemContent>
        <ItemTitle>{section.label}</ItemTitle>
      </ItemContent>
      <ItemActions>
        <MoveMenu label={section.label} />
      </ItemActions>
    </SortableItem>
  );
}

function DefaultListDemo() {
  const [sections, setSections] = React.useState(FAVORITES);

  return (
    <Sortable
      value={sections}
      onValueChange={setSections}
      getItemLabel={(section) => section.label}
      className="w-full max-w-xs"
    >
      <SortableContent aria-label="Favorites" render={<ItemGroup />}>
        {sections.map((section) => (
          <SectionRow key={section.id} section={section} />
        ))}
      </SortableContent>
    </Sortable>
  );
}

function DragHandleDemo() {
  const [sections, setSections] = React.useState(FAVORITES);

  return (
    <Sortable
      value={sections}
      onValueChange={setSections}
      getItemLabel={(section) => section.label}
      className="w-full max-w-xs"
    >
      <SortableContent aria-label="Favorites" render={<ItemGroup />}>
        {sections.map((section) => (
          <HandleRow key={section.id} section={section} />
        ))}
      </SortableContent>
    </Sortable>
  );
}

// Each list is headed, since a row's Move menu names the other list by that heading.
function SharedList({ column }: { column: Column }) {
  const titleId = React.useId();

  return (
    <SortableList value={column.id} className="flex flex-col gap-2">
      <h3 id={titleId} className="text-sm font-medium">
        {column.title}
      </h3>
      <SortableListContent aria-labelledby={titleId} render={<ItemGroup />}>
        {(section: Section) => <SectionRow section={section} lists={SHARED} />}
      </SortableListContent>
      <SortableListEmpty />
    </SortableList>
  );
}

// One column, two from md: rows drag between the lists, and the overlay follows the pointer.
function SharedListsDemo() {
  const [lists, setLists] = React.useState(SHARED_SECTIONS);

  return (
    <SortableLists
      value={lists}
      onValueChange={setLists}
      getItemLabel={(section) => section.label}
      getListLabel={(list) =>
        SHARED.find((column) => column.id === list)?.title ?? list
      }
      className="grid grid-cols-1 gap-5 md:grid-cols-2"
    >
      {SHARED.map((column) => (
        <SharedList key={column.id} column={column} />
      ))}
      <SortableOverlay>
        {({ item }: { value: string; item: Section }) => (
          <SectionRow section={item} lists={SHARED} />
        )}
      </SortableOverlay>
    </SortableLists>
  );
}

const meta: Meta = {
  title: "Components/Sortable/Examples",
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const DefaultList: Story = { render: () => <DefaultListDemo /> };

export const DragHandle: Story = { render: () => <DragHandleDemo /> };

export const SharedLists: Story = { render: () => <SharedListsDemo /> };
