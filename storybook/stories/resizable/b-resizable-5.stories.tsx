import type { Meta, StoryObj } from "@storybook/react-vite";

import { CollapsibleResizable } from "@/blocks/resizable/b-resizable-5";

const meta: Meta<typeof CollapsibleResizable> = {
  title: "Blocks/Resizable/CollapsibleResizable",
  component: CollapsibleResizable,
};

export default meta;
type Story = StoryObj<typeof CollapsibleResizable>;

export const Default: Story = {};
