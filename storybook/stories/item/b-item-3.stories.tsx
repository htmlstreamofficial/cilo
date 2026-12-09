import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemSizeDemo } from "@/blocks/item/b-item-3";

const meta: Meta<typeof ItemSizeDemo> = {
  title: "Blocks/Item/ItemSizeDemo",
  component: ItemSizeDemo,
};

export default meta;
type Story = StoryObj<typeof ItemSizeDemo>;

export const Default: Story = {};
