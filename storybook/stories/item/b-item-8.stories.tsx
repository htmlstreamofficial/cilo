import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemHeaderDemo } from "@/blocks/item/b-item-8";

const meta: Meta<typeof ItemHeaderDemo> = {
  title: "Blocks/Item/ItemHeaderDemo",
  component: ItemHeaderDemo,
};

export default meta;
type Story = StoryObj<typeof ItemHeaderDemo>;

export const Default: Story = {};
