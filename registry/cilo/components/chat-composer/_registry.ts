import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The chat composer, one item: the stock input group's parts in a chat's looks, every colour a theme token.
export const CHAT_COMPOSER_COMPONENT = [
  component("chat-composer", {
    title: "Chat Composer",
    description:
      "A chat's message composer on the stock input group: a box undimmed while Send is off, a text-sm field that grows, and a 28px Send. For a chat or an assistant thread.",
    files: ["chat-composer.tsx"],
    deps: ["input-group", "utils"],
  }),
];
