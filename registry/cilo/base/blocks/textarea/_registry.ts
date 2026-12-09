import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const TEXTAREA_BLOCKS = [
  block("b-textarea-1", {
    title: "Textarea Demo",
    description:
      "The bare stock textarea with only a placeholder (Type your message here.), growing with its content. It has no label, description or send button around it.",
    categories: ["textarea-examples"],
    deps: ["textarea"],
    shadcnExample: "TextareaDemo",
  }),
  block("b-textarea-2", {
    title: "Textarea Field",
    description: "A labeled textarea with a description.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field"],
    shadcnExample: "TextareaField",
  }),
  block("b-textarea-3", {
    title: "Disabled Textarea",
    description: "A disabled textarea in a field marked data-disabled.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field"],
    shadcnExample: "TextareaDisabled",
  }),
  block("b-textarea-4", {
    title: "Invalid Textarea",
    description: "aria-invalid on the textarea and data-invalid on its field.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field"],
    shadcnExample: "TextareaInvalid",
  }),
  block("b-textarea-5", {
    title: "Textarea with Button",
    description: "A textarea above its send button.",
    categories: ["textarea-examples"],
    deps: ["textarea", "button"],
    shadcnExample: "TextareaButton",
  }),
  block("b-textarea-6", {
    title: "Textarea with Cost Note",
    description:
      "A textarea whose description follows the text with an estimate of what it will cost; past 12rem the field scrolls so the note stays in view.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field"],
  }),
  block("b-textarea-7", {
    title: "Paste Cut at Limit",
    description:
      "A textarea with a hard 280-character limit where a paste that doesn't fit goes in up to the limit without splitting an emoji, and a status says how many pasted characters were not added.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field"],
  }),
  block("b-textarea-8", {
    title: "Word Limit",
    description:
      "An abstract limited to 60 words counted with Intl.Segmenter: going over keeps the text and says how far over, and Submit raises a FieldError linked to the textarea and focuses it.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field", "button"],
  }),
  block("b-textarea-9", {
    title: "Minimum Length",
    description:
      "A refund reason textarea that needs at least 40 characters, checked only on Send request, then counting what is still needed as it is typed until Enough detail is announced.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field", "button"],
  }),
  block("b-textarea-10", {
    title: "Restored Draft",
    description:
      "A reply textarea that keeps its unsent draft in localStorage and brings it back on load with the time it was saved and Discard draft.",
    categories: ["textarea-examples"],
    deps: ["textarea", "field", "button"],
  }),
];
