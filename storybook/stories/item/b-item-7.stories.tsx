import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemGroupDemo } from "@/blocks/item/b-item-7";

const meta: Meta<typeof ItemGroupDemo> = {
  title: "Blocks/Item/ItemGroupDemo",
  component: ItemGroupDemo,
};

export default meta;
type Story = StoryObj<typeof ItemGroupDemo>;

export const Default: Story = {};
