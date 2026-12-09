import type { Meta, StoryObj } from "@storybook/react-vite";

import { CollapsibleBasic } from "@/blocks/collapsible/b-collapsible-2";

const meta: Meta<typeof CollapsibleBasic> = {
  title: "Blocks/Collapsible/CollapsibleBasic",
  component: CollapsibleBasic,
};

export default meta;
type Story = StoryObj<typeof CollapsibleBasic>;

export const Default: Story = {};
