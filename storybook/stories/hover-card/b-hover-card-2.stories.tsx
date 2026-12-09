import type { Meta, StoryObj } from "@storybook/react-vite";

import { HoverCardSides } from "@/blocks/hover-card/b-hover-card-2";

const meta: Meta<typeof HoverCardSides> = {
  title: "Blocks/HoverCard/HoverCardSides",
  component: HoverCardSides,
};

export default meta;
type Story = StoryObj<typeof HoverCardSides>;

export const Default: Story = {};
