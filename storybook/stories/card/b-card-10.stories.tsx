import type { Meta, StoryObj } from "@storybook/react-vite";

import { HoverExpandCard } from "@/blocks/card/b-card-10";

const meta: Meta<typeof HoverExpandCard> = {
  title: "Blocks/Card/HoverExpandCard",
  component: HoverExpandCard,
};

export default meta;
type Story = StoryObj<typeof HoverExpandCard>;

export const Default: Story = {};
