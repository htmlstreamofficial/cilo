import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const EMPTY_BLOCKS = [
  block("b-empty-1", {
    title: "Empty Demo",
    description:
      "A first-use empty state: an icon tile, title, description, create and import actions and a learn-more link.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
    shadcnExample: "EmptyDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-empty-2", {
    title: "Empty Outline",
    description: "An empty state framed by a dashed border through className.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
    shadcnExample: "EmptyOutline",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-empty-3", {
    title: "Empty Background",
    description:
      "An empty state set apart by a muted surface instead of a border.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
    shadcnExample: "EmptyMuted",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-empty-4", {
    title: "Empty Avatar",
    description:
      "An empty state whose media is the avatar of the person whose content is absent.",
    categories: ["empty-examples"],
    deps: ["empty", "avatar", "button"],
    shadcnExample: "EmptyAvatar",
  }),
  block("b-empty-5", {
    title: "Empty Avatar Group",
    description:
      "An empty state with a group of avatars as media and an invite action.",
    categories: ["empty-examples"],
    deps: ["empty", "avatar", "button"],
    shadcnExample: "EmptyAvatarGroup",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-empty-6", {
    title: "Empty Input Group",
    description:
      "A 404 empty state whose next step is a search input group with a Kbd hint.",
    categories: ["empty-examples"],
    deps: ["empty", "input-group", "kbd"],
    shadcnExample: "EmptyInputGroup",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-empty-7", {
    title: "No Match Empty State",
    description:
      "No results that echo the whole query, its quote clamped to two lines by CSS, and hand the same words to another route through one outline action.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
  }),
  block("b-empty-8", {
    title: "Filter Cause Empty State",
    description:
      "An empty state that names the filter that emptied the list, quotes what exists without it and offers to drop the other filter, all its copy derived from the filters.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
  }),
  block("b-empty-9", {
    title: "Starter Suggestions Empty State",
    description:
      "A first-use empty state for shipping rates offering three common rates added in one press, plus an Add custom rate route; the first rate replaces it with the list.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
  }),
  block("b-empty-10", {
    title: "Couldn't Load Empty State",
    description:
      "A failed load in the empty layout that says what couldn't be shown, never that nothing exists, with a Retry that ends in the invoices, a confirmed empty state or the same failure.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
  }),
  block("b-empty-11", {
    title: "Access Restricted Empty State",
    description:
      "Content hidden from this person rather than missing: Request access confirms the request without promising access, and a second route leads somewhere useful meanwhile.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
  }),
  block("b-empty-12", {
    title: "Cleared with Undo Empty State",
    description:
      "After Archive all, a quiet finished state that asks for nothing; Undo restores exactly the archived requests, focus following each swap.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
  }),
  block("b-empty-13", {
    title: "Compact Panel Empty State",
    description:
      "A one-row empty state inside a small attachments panel that points at the panel's own Add button instead of repeating it; the icon stacks above the text when the panel is narrow.",
    categories: ["empty-examples"],
    deps: ["empty", "button"],
  }),
  block("b-empty-14", {
    title: "No Open Alerts",
    description:
      "A standing all-clear in an alerts panel that asks for nothing: a success shield, Nothing needs looking at, and the last alert named with the day it was fixed.",
    categories: ["empty-examples"],
    deps: ["empty", "card"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-empty-15", {
    title: "No Card on File",
    description:
      "A trial's payment-method panel with no card yet: the empty state names the day the trial ends and what a card keeps open, and a line under Add a card says nothing is charged until then.",
    categories: ["empty-examples"],
    deps: ["empty", "button", "card"],
  }),
  block("b-empty-16", {
    title: "File in the Bin",
    description:
      "A deleted file at its own address that says who put it in the bin, when and how long it is kept; Restore it swaps in a receipt that names the folder it is back in.",
    categories: ["empty-examples"],
    deps: ["empty", "button", "card"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-empty-17", {
    title: "Folder Moved",
    description:
      "A folder that lives somewhere else now: the state says where it went, who moved it and when, and that everything in it came along, with one Go to it action and no warning tone, since nothing is lost.",
    categories: ["empty-examples"],
    deps: ["empty", "button", "card"],
  }),
];
