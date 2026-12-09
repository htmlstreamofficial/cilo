import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const ATTACHMENT_BLOCKS = [
  block("b-attachment-1", {
    title: "Attachment Demo",
    description:
      "shadcn's attachment demo: a group of vertical image tiles, a file uploading with a spinner and a code file with a remove action.",
    categories: ["attachment-examples"],
    deps: ["attachment", "spinner"],
    shadcnExample: "AttachmentDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-attachment-2", {
    title: "Image Attachments",
    description:
      "shadcn's Image example: vertical image tiles in a group, each with a remove action and a trigger link that opens the image.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
    shadcnExample: "AttachmentImage",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-attachment-3", {
    title: "Attachment States",
    description:
      "shadcn's States example: idle, uploading, processing, error and done, each with its own media and actions.",
    categories: ["attachment-examples"],
    deps: ["attachment", "spinner"],
    shadcnExample: "AttachmentStates",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-attachment-4", {
    title: "Attachment Sizes",
    description: "shadcn's Sizes example: the default, sm and xs attachment.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
    shadcnExample: "AttachmentSizes",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-attachment-5", {
    title: "Attachment Group",
    description:
      "shadcn's Group example: files and an image in a scrolling AttachmentGroup row, each removable.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
    shadcnExample: "AttachmentGroupDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-attachment-6", {
    title: "Attachment Trigger",
    description:
      "shadcn's Trigger example: AttachmentTrigger as a DialogTrigger fills the card and opens a preview, while Copy link and Remove stay clickable.",
    categories: ["attachment-examples"],
    deps: ["attachment", "dialog"],
    shadcnExample: "AttachmentTriggerDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-attachment-7", {
    title: "Basic Attachment",
    description:
      "A finished file: its kind in the media tile, the name as the title, format and size beneath, and one download action that does not open it.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
  }),
  block("b-attachment-8", {
    title: "Image Attachment",
    description:
      "An image shows itself instead of a kind icon — the tile crops the photo to the same square and the title carries the name, so the alt stays empty.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
  }),
  block("b-attachment-9", {
    title: "Uploading Attachment",
    description:
      "One file uploading, its percentage in the description and a shimmering title; Cancel becomes Remove once it is done, and either leaves an Upload again button that starts over.",
    categories: ["attachment-examples"],
    deps: ["attachment", "button"],
  }),
  block("b-attachment-10", {
    title: "Failed Attachment",
    description:
      "A failed upload that keeps the file in place with the reason where the size would be; Retry re-uploads under the same name and Remove leaves a Reset that brings it back.",
    categories: ["attachment-examples"],
    deps: ["attachment", "button"],
  }),
  block("b-attachment-11", {
    title: "Removable Attachments",
    description:
      "A list where removing one moves focus to the next remove button and a live region says what left, so keyboard users stay in the list.",
    categories: ["attachment-examples"],
    deps: ["attachment", "button"],
  }),
  block("b-attachment-12", {
    title: "Link Attachment",
    description:
      "The whole card is one download link (the trigger rendered as an anchor) while the copy-link action stays clickable above it.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
  }),
  block("b-attachment-13", {
    title: "Preview Attachment",
    description:
      "The card's trigger is a button that opens an in-place preview, stating what it controls and whether it is open; download stays a separate action.",
    categories: ["attachment-examples"],
    deps: ["attachment", "collapsible"],
  }),
  block("b-attachment-14", {
    title: "Image Attachment Strip",
    description:
      "A strip of photos as vertical image tiles with no content region — the name lives in the alt and a remove action sits on each corner.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
  }),
  block("b-attachment-15", {
    title: "File Kind Attachments",
    description:
      "Document, spreadsheet, code, archive, audio and video — the media tile identifies the kind of file before the name is read.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
  }),
  block("b-attachment-16", {
    title: "Truncated Attachment",
    description:
      "A long file name in a narrow card, horizontal and vertical: the title truncates, the extension repeats in the description, and the full name shows on the download action's tooltip.",
    categories: ["attachment-examples"],
    deps: ["attachment", "tooltip"],
  }),
  block("b-attachment-17", {
    title: "Processing Attachment",
    description:
      "An attachment row still processing on the server: a shimmering title and a disabled action until processing resolves and the row turns done.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
  }),
  block("b-attachment-18", {
    title: "Drop Zone Attachment",
    description:
      "A drop zone attachment whose idle card is the empty slot itself: a file within the 25 MB limit takes its place, a larger one is refused with the reason, extra files are named.",
    categories: ["attachment-examples"],
    deps: ["@cilo/file-upload", "attachment"],
  }),
  block("b-attachment-19", {
    title: "Image Attachment States",
    description:
      "Photo tiles in a row, one per upload state: a thumbnail dims while uploading, processing or failed, the frame and text carry the error, and a rejected photo offers only Remove.",
    categories: ["attachment-examples"],
    deps: ["attachment"],
  }),
  block("b-attachment-20", {
    title: "Attachment Field",
    description:
      "A form field of attachments: a fieldset names the group, the list stacks, the summary counts files against a limit and names files past it as not added, and the add button says why it stops.",
    categories: ["attachment-examples"],
    deps: ["@cilo/file-upload", "attachment", "field"],
  }),
  block("b-attachment-21", {
    title: "Selectable Attachments",
    description:
      "Choosing files to share: each card is a pressed/unpressed toggle, chosen ones show a check, and the count travels into the button that acts on them.",
    categories: ["attachment-examples"],
    deps: ["attachment", "button"],
  }),
  block("b-attachment-22", {
    title: "Folder Attachment",
    description:
      "A folder attachment: one card names the chosen folder and sums up its files, subfolders and total size; Remove clears it and returns focus to the chooser.",
    categories: ["attachment-examples"],
    deps: ["attachment", "button", "field"],
  }),
];
