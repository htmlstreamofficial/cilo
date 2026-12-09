import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const MESSAGE_BLOCKS = [
  block("b-message-1", {
    title: "Message Demo",
    description:
      "A short thread between two people with avatars and bubbles on both sides, a Delivered footer, a thumbs-up reaction and a shimmering 'is typing' status marker.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "avatar", "marker"],
    shadcnExample: "MessageDemo",
    shadcnAdapted: "public GitHub avatars instead of site paths",
  }),
  block("b-message-2", {
    title: "Message with Avatar",
    description: "MessageAvatar beside the bubble on each side of the thread.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "avatar"],
    shadcnExample: "MessageAvatarDemo",
    shadcnAdapted: "public GitHub avatars instead of site paths",
  }),
  block("b-message-3", {
    title: "Message Group",
    description: "MessageGroup for consecutive rows from one sender.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "avatar"],
    shadcnExample: "MessageGroupDemo",
    shadcnAdapted: "public GitHub avatars instead of site paths",
  }),
  block("b-message-4", {
    title: "Message Header and Footer",
    description:
      "A MessageHeader naming the sender above an incoming bubble, and a MessageFooter under an outgoing bubble giving its read status (Read Yesterday).",
    categories: ["message-examples"],
    deps: ["message", "bubble"],
    shadcnExample: "MessageHeaderFooterDemo",
  }),
  block("b-message-5", {
    title: "Message Actions",
    description:
      "Footer actions under messages: Copy, Like and Dislike icon buttons under an incoming reply, and a 'Failed to send' note with a Retry icon button under an outgoing message.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "button"],
    shadcnExample: "MessageActionsDemo",
    shadcnAdapted: "marked use client, which phosphor icons need",
  }),
  block("b-message-6", {
    title: "Message with Attachment",
    description:
      "Single attachments inside messages: a photo sent above the user's bubble, and a PDF file card with its name, type and size and a Download action under the reply.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "attachment"],
    shadcnExample: "MessageAttachmentDemo",
  }),
  block("b-message-7", {
    title: "Message with Attachment Group",
    description:
      "An AttachmentGroup of three photos above the user's text, aligned to the end of the row as one part of the message.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "attachment"],
  }),
  block("b-message-8", {
    title: "Message with Citations",
    description:
      "An assistant reply whose [n] marks link to a numbered Sources list in the MessageFooter, readable without hover, the linked entry highlighted.",
    categories: ["message-examples"],
    deps: ["message", "bubble"],
  }),
  block("b-message-9", {
    title: "Tool Call Messages",
    description:
      "A run's tool calls as Message rows: the avatar carries the status (pending, running, done) and the content the tool name, arguments and, once done, the duration.",
    categories: ["message-examples"],
    deps: ["message", "spinner"],
  }),
  block("b-message-10", {
    title: "Group Chat Senders",
    description:
      "A group chat in runs from one sender: the name and time open each run from others (your own has none), the avatar closes it, and every row names its sender in hidden text.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "avatar"],
  }),
  block("b-message-11", {
    title: "Seen By",
    description:
      "Group read receipts in the MessageFooter: the readers' avatars beside Seen by Ana, Ben and 1 other, shown only under the newest message each person read, never by an icon or color alone.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "avatar"],
  }),
  block("b-message-12", {
    title: "Thread Replies",
    description:
      "A footer button with aria-expanded shows the message's replies right under it as an indented, labeled MessageGroup; focus stays on the button, which then reads Hide replies.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "avatar", "button"],
  }),
  block("b-message-13", {
    title: "Response Versions",
    description:
      "A regenerated reply that keeps its place and pages its versions in the MessageFooter, with Previous, Next and Regenerate and a status saying which version is shown.",
    categories: ["message-examples"],
    deps: ["message", "bubble", "button"],
  }),
  block("b-message-14", {
    title: "Long Content Message",
    description:
      "A reply with a long link and file name that wrap inside it, and a command that scrolls sideways in its own focusable, labeled region, so the thread never scrolls sideways.",
    categories: ["message-examples"],
    deps: ["message", "bubble"],
  }),
  block("b-message-15", {
    title: "Tool Call with Result",
    description:
      "A run's tool calls as Message rows that show what came back under each call: a record as a definition list of facts, retrieved passages as a numbered list an answer can cite.",
    categories: ["message-examples"],
    deps: ["message"],
  }),
];
