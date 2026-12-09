import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const ITEM_BLOCKS = [
  block("b-item-1", {
    title: "Item Demo",
    description:
      "An outline row with its own action, then a small row that is one link as a whole.",
    categories: ["item-examples"],
    deps: ["item", "button"],
    shadcnExample: "ItemDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-item-2", {
    title: "Item Variants",
    description: "The default, outline and muted surfaces of the same row.",
    categories: ["item-examples"],
    deps: ["item"],
    shadcnExample: "ItemVariant",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-item-3", {
    title: "Item Sizes",
    description: "The default, sm and xs densities of the same row.",
    categories: ["item-examples"],
    deps: ["item"],
    shadcnExample: "ItemSizeDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-item-4", {
    title: "Icon Item",
    description:
      "An outline row led by an icon tile: a Security Alert title, a new-login description and a Review button as its trailing action.",
    categories: ["item-examples"],
    deps: ["item", "button"],
    shadcnExample: "ItemIcon",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-item-5", {
    title: "Avatar Item",
    description:
      "Item rows with avatars as their media: one person's avatar with last-seen text and an Invite icon button, and a No Team Members row led by a stack of overlapping grayscale avatars.",
    categories: ["item-examples"],
    deps: ["item", "avatar", "button"],
    shadcnExample: "ItemAvatar",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-item-6", {
    title: "Image Item",
    description: "Cropped cover images leading rows of title and artist.",
    categories: ["item-examples"],
    deps: ["item"],
    shadcnExample: "ItemImage",
    shadcnAdapted: "next/image replaced by img",
  }),
  block("b-item-7", {
    title: "Item Group",
    description:
      "An ItemGroup of outlined person rows, each with its own add action.",
    categories: ["item-examples"],
    deps: ["item", "avatar", "button"],
    shadcnExample: "ItemGroupExample",
    shadcnAdapted: "unused index parameter dropped",
  }),
  block("b-item-8", {
    title: "Item Header",
    description:
      "A full-width ItemHeader holding a preview image above the title and description.",
    categories: ["item-examples"],
    deps: ["item"],
    shadcnExample: "ItemHeaderDemo",
    shadcnAdapted: "next/image replaced by img",
  }),
  block("b-item-9", {
    title: "Link Item",
    description: "Whole-row links through render, internal and external.",
    categories: ["item-examples"],
    deps: ["item"],
    shadcnExample: "ItemLink",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-item-10", {
    title: "Item in Dropdown",
    description: "Extra-small Items laying out the rows of a dropdown menu.",
    categories: ["item-examples"],
    deps: ["item", "avatar", "dropdown-menu", "button"],
    shadcnExample: "ItemDropdown",
  }),
  block("b-item-11", {
    title: "Item Footer",
    description:
      "A full-width ItemFooter carrying the record's metadata below its content.",
    categories: ["item-examples"],
    deps: ["item"],
  }),
  block("b-item-12", {
    title: "Item with Inline Confirm",
    description:
      "Remove turns the row into its own Keep / Remove question instead of a dialog, and focus stays with the row being worked on.",
    categories: ["item-examples"],
    deps: ["item", "button"],
  }),
  block("b-item-13", {
    title: "Selection Detail Item",
    description:
      "Items rendered as buttons choose what a panel beside them shows: the open row is muted with aria-current and a start bar, the same mark a nav uses for the current page.",
    categories: ["item-examples"],
    deps: ["item"],
  }),
  block("b-item-14", {
    title: "Annotated Item",
    description:
      "A note set under a record as a thin toned start rule and small type, lighter than an Alert: info, warning, destructive and success notes that fade in.",
    categories: ["item-examples"],
    deps: ["item", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-item-15", {
    title: "Default Choice Items",
    description:
      "Saved cards as items where one row carries the Default badge and the others a Set as default button; an expired card says why it can't be the default.",
    categories: ["item-examples"],
    deps: ["item", "button", "badge"],
  }),
  block("b-item-16", {
    title: "Integration Connection Items",
    description:
      "Integration rows whose Connect shows a spinner while it waits, then becomes Disconnect, or keeps the row with the reason and a Retry; a Coming soon row says why it can't connect.",
    categories: ["item-examples"],
    deps: ["item", "button", "spinner"],
  }),
  block("b-item-17", {
    title: "Pick and Pair Items",
    description:
      "Two lists, arriving guests and ready rooms, paired by picking one row and then the other; rows that don't fit stay focusable with the reason, and either side can go first.",
    categories: ["item-examples"],
    deps: ["item"],
  }),
  block("b-item-18", {
    title: "Inset Separator Items",
    description:
      "Contacts divided by ItemSeparator, inset past the avatars so the faces read as one column, with no line after the last row.",
    categories: ["item-examples"],
    deps: ["item", "avatar"],
  }),
  block("b-item-19", {
    title: "Thumbnail Fallback Items",
    description:
      "Recipe rows whose photo slot keeps its size: a photo that fails shows a neutral image mark in the same slot, and a recipe without one keeps its title on the shared edge.",
    categories: ["item-examples"],
    deps: ["item"],
  }),
  block("b-item-20", {
    title: "Reflowing Member Rows",
    description:
      "Member rows that reflow on their container: wide, role and last active line up in a trailing column; narrow, they move under the name and Manage takes its own line inside its row.",
    categories: ["item-examples"],
    deps: ["item", "avatar", "button"],
  }),
  block("b-item-21", {
    title: "Checked and Opened Rows",
    description:
      "Inbox rows with two targets: a checkbox named for the message selects it, the subject link opens it; checked rows are muted, and the count and Archive sit above the list.",
    categories: ["item-examples"],
    deps: ["item", "checkbox", "button"],
  }),
  block("b-item-22", {
    title: "Starred Rows That Survive Sorting",
    description:
      "Each project row has its own pressed star named for it; switching the sort between Name and Recent reorders the rows and every star stays with its project.",
    categories: ["item-examples"],
    deps: ["item", "button", "toggle-group", "utils"],
  }),
  block("b-item-23", {
    title: "Item with Meta Line",
    description:
      "An item whose description is a line of marks and values instead of words, each mark hidden with its word beside the value as screen-reader text.",
    categories: ["item-examples"],
    deps: ["item", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-item-24", {
    title: "Grouped Status Checklist",
    description:
      "Labeled groups of study rows in a card, each with a dot and its state as a word (Done, To come, or a destructive Again) and a note on why; the footer counts the done rows.",
    categories: ["item-examples"],
    deps: ["item", "card", "utils"],
  }),
  block("b-item-25", {
    title: "Rows with a Next Step",
    description:
      "Whole-row links with a monogram, the name and a meta line, and the next step trailing each row, in the warning tone when it falls this week; ItemSeparator between rows.",
    categories: ["item-examples"],
    deps: ["item", "avatar", "card", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-item-26", {
    title: "Sticky Group Headers",
    description:
      "A list of grower orders in a ScrollArea with sticky group headers: each group's head sticks with its count while its rows scroll under it.",
    categories: ["item-examples"],
    deps: ["item", "avatar", "card", "scroll-area", "utils"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-item-27", {
    title: "Grouped Tile Grid",
    description:
      "Items laid out as a grid in two labeled groups, four tiles to a row on a wide card and two on a narrow one: an icon, the name, a count and a note clamped to two lines.",
    categories: ["item-examples"],
    deps: ["item", "card"],
  }),
];
