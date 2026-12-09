import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const MESSAGE_SCROLLER_BLOCKS = [
  block("b-message-scroller-1", {
    title: "Message Scroller",
    description:
      "A chat transcript in a MessageScroller: each sent question is a scrollAnchor turn that settles near the top while the reply streams in below, and MessageScrollerButton returns to the newest message.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button"],
    shadcnExample: "MessageScrollerDemo",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-2", {
    title: "Message Scroller Anchoring",
    description:
      "A ToggleGroup picks which role carries scrollAnchor, user questions or assistant replies, so sent turns settle at the top by that rule.",
    categories: ["message-scroller-examples"],
    deps: [
      "message-scroller",
      "message",
      "bubble",
      "card",
      "button",
      "toggle-group",
    ],
    shadcnExample: "MessageScrollerAnchoring",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-3", {
    title: "Message Scroller Group Chat",
    description:
      "A group chat whose join Marker is a MessageScrollerItem with scrollAnchor, so the event anchors like a message; MessageHeader names the other senders.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button", "marker"],
    shadcnExample: "MessageScrollerGroupChat",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-4", {
    title: "Message Scroller Previous Context",
    description:
      "scrollPreviousItemPeek on the provider, set with a Slider from 64 to 128px, keeps that much of the previous reply visible above each new anchored turn.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button", "slider"],
    shadcnExample: "MessageScrollerPreviousContext",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-5", {
    title: "Message Scroller Streaming",
    description:
      "autoScroll on the provider follows a reply streamed word by word while the reader stays at the bottom, and backs off once they scroll up.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button"],
    shadcnExample: "MessageScrollerStreaming",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-6", {
    title: "Message Scroller Opening Position",
    description:
      "Tabs switch defaultScrollPosition between start, the last anchored turn and end, where a saved transcript opens.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "tabs"],
    shadcnExample: "MessageScrollerOpeningPosition",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-7", {
    title: "Message Scroller Load History",
    description:
      "Load History prepends earlier messages and the viewport keeps the reader's place (preserveScrollOnPrepend).",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button"],
    shadcnExample: "MessageScrollerLoadHistory",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-8", {
    title: "Message Scroller Animation",
    description:
      "A Select picks how sent messages enter (fade, slide up, zoom) with tw-animate-css inside each MessageScrollerItem, and none under reduced motion.",
    categories: ["message-scroller-examples"],
    deps: [
      "message-scroller",
      "message",
      "bubble",
      "card",
      "button",
      "select",
      "utils",
    ],
    shadcnExample: "MessageScrollerAnimation",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-9", {
    title: "Message Scroller Commands",
    description:
      "A Jump to… DropdownMenu calls useMessageScroller().scrollToMessage to bring any question to the top of the transcript.",
    categories: ["message-scroller-examples"],
    deps: [
      "message-scroller",
      "message",
      "bubble",
      "card",
      "button",
      "dropdown-menu",
    ],
    shadcnExample: "MessageScrollerCommands",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-10", {
    title: "Message Scroller Visibility",
    description:
      "useMessageScrollerVisibility's currentAnchorId marks the turn being read in an outline of buttons that jump to each turn.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button"],
    shadcnExample: "MessageScrollerVisibility",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-11", {
    title: "Message Scroller Scrollable",
    description:
      "useMessageScrollerScrollable reports whether the transcript can scroll toward its start or end, and the footer says which way the reader can go.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card"],
    shadcnExample: "MessageScrollerScrollable",
    shadcnAdapted: "self-contained: shadcn imports site-only AI modules",
  }),
  block("b-message-scroller-12", {
    title: "Message Scroller Agent Run",
    description:
      "A message scroller for an agent run rather than a two-sided chat: the ask is the one anchored turn, numbered steps append beneath it, and the run can stop and resume.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "card", "button", "utils"],
  }),
  block("b-message-scroller-13", {
    title: "Message Scroller Reply Quote Jump",
    description:
      "A reply quoting the message it answers as a button that scrolls to the original with scrollToMessage, moves focus onto it and briefly switches its Bubble from tinted to outline.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card"],
  }),
  block("b-message-scroller-14", {
    title: "Message Scroller New Messages",
    description:
      "A message scroller that keeps the reader's place when new messages arrive, with a button counting them that takes the reader to the newest.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button"],
  }),
  block("b-message-scroller-15", {
    title: "Message Scroller First Unread",
    description:
      "A thread that opens at the unread separator instead of the end: the Marker is the only scrollAnchor, so defaultScrollPosition last-anchor brings it to the top with a peek of the last read message.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "marker"],
  }),
  block("b-message-scroller-16", {
    title: "Message Scroller Load Earlier",
    description:
      "A message scroller where earlier messages load a page at a time and prepend without moving the reader, with a status line and Retry for a page that couldn't load.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button"],
  }),
  block("b-message-scroller-17", {
    title: "Message Scroller Find",
    description:
      "A find field for a message scroller that steps through the messages containing the query, centering the current match, with a status line counting matches and focus kept in the field.",
    categories: ["message-scroller-examples"],
    deps: ["message-scroller", "message", "bubble", "card", "button", "input"],
  }),
];
