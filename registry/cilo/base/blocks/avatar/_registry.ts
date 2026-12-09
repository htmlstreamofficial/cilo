import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const AVATAR_BLOCKS = [
  block("b-avatar-1", {
    title: "Avatar Demo",
    description:
      "shadcn's avatar demo: a grayscale photo, a photo with a presence badge and a grayscale group with a +3 count.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    cssVars: STATUS_CSS_VARS,
    shadcnExample: "AvatarDemo",
    shadcnAdapted:
      "badge dot on the success status token instead of bg-green-600",
  }),
  block("b-avatar-2", {
    title: "Basic Avatar",
    description:
      "shadcn's Basic example: a photo with initials behind it as the fallback.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    shadcnExample: "AvatarBasic",
  }),
  block("b-avatar-3", {
    title: "Avatar with Badge",
    description:
      "shadcn's Badge example: a presence dot in AvatarBadge, colored with the success status token the block declares.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    cssVars: STATUS_CSS_VARS,
    shadcnExample: "AvatarWithBadge",
    shadcnAdapted:
      "badge dot on the success status token instead of bg-green-600",
  }),
  block("b-avatar-4", {
    title: "Avatar Badge with Icon",
    description:
      "shadcn's Badge with Icon example: a plus icon inside the AvatarBadge.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    shadcnExample: "AvatarBadgeIconExample",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-avatar-5", {
    title: "Avatar Group",
    description: "shadcn's Avatar Group example: three overlapping avatars.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    shadcnExample: "AvatarGroupExample",
  }),
  block("b-avatar-6", {
    title: "Avatar Group Count",
    description:
      "shadcn's Avatar Group Count example: a stack ending in a +3 count.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    shadcnExample: "AvatarGroupCountExample",
  }),
  block("b-avatar-7", {
    title: "Avatar Group with Icon",
    description:
      "shadcn's Avatar Group with Icon example: the count slot holds a plus icon.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    shadcnExample: "AvatarGroupCountIconExample",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-avatar-8", {
    title: "Avatar Sizes",
    description: "shadcn's Sizes example: the sm, default and lg avatars.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    shadcnExample: "AvatarSizeExample",
  }),
  block("b-avatar-9", {
    title: "Avatar Dropdown",
    description:
      "shadcn's Dropdown example: an avatar as the trigger of an account DropdownMenu.",
    categories: ["avatar-examples"],
    deps: ["avatar", "dropdown-menu", "button"],
    shadcnExample: "AvatarDropdown",
  }),
  block("b-avatar-10", {
    title: "Delayed Fallback Avatar",
    description:
      "A fallback with a 600ms delay, so a photo that loads quickly never flashes initials first; the footprint is stable either way.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
  }),
  block("b-avatar-11", {
    title: "Presence Avatar",
    description:
      "Available, away, do-not-disturb and offline said in a caption under each avatar and told apart by badge shape — a success dot, a moon, a minus, none — so color never speaks alone.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-avatar-12", {
    title: "Overflow Members Popover",
    description:
      "A project's avatar stack whose +4 count is a button opening a popover that lists all seven members by name with an Online or Last seen line, Escape returning focus to the count.",
    categories: ["avatar-examples"],
    deps: ["avatar", "popover", "button"],
  }),
  block("b-avatar-13", {
    title: "Avatar Upload",
    description:
      "A profile photo slot: Upload photo previews the image in the avatar, and Remove photo returns to the initials and hands focus back to the upload button.",
    categories: ["avatar-examples"],
    deps: ["avatar", "button", "field"],
  }),
  block("b-avatar-14", {
    title: "Fallback Avatars",
    description:
      "The avatar fallback chain in one row: a photo, abbreviations supplied with the data and a generic person mark when nothing is supplied, each captioned with the full name.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
  }),
  block("b-avatar-15", {
    title: "Responsive Avatar Group",
    description:
      "A named member stack that shows as many avatars as its container fits, in a fixed order; the count always equals the members left out and disappears when everyone fits.",
    categories: ["avatar-examples"],
    deps: ["avatar"],
  }),
];
