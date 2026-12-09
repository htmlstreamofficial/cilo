import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemDemo } from "@/blocks/item/b-item-1";

const meta: Meta<typeof ItemDemo> = {
  title: "Blocks/Item/ItemDemo",
  component: ItemDemo,
};

export default meta;
type Story = StoryObj<typeof ItemDemo>;

export const Default: Story = {};
