import type { Meta, StoryObj } from "@storybook/react-vite";

import { CollapsibleDemo } from "@/blocks/collapsible/b-collapsible-1";

const meta: Meta<typeof CollapsibleDemo> = {
  title: "Blocks/Collapsible/CollapsibleDemo",
  component: CollapsibleDemo,
};

export default meta;
type Story = StoryObj<typeof CollapsibleDemo>;

export const Default: Story = {};
