import type { Meta, StoryObj } from "@storybook/react-vite";

import { HoverCardDemo } from "@/blocks/hover-card/b-hover-card-1";

const meta: Meta<typeof HoverCardDemo> = {
  title: "Blocks/HoverCard/HoverCardDemo",
  component: HoverCardDemo,
};

export default meta;
type Story = StoryObj<typeof HoverCardDemo>;

export const Default: Story = {};
