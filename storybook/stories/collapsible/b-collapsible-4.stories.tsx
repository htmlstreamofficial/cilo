import type { Meta, StoryObj } from "@storybook/react-vite";

import { CollapsibleFileTree } from "@/blocks/collapsible/b-collapsible-4";

const meta: Meta<typeof CollapsibleFileTree> = {
  title: "Blocks/Collapsible/CollapsibleFileTree",
  component: CollapsibleFileTree,
};

export default meta;
type Story = StoryObj<typeof CollapsibleFileTree>;

export const Default: Story = {};
