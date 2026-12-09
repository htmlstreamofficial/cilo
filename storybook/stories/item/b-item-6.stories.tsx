import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemImage } from "@/blocks/item/b-item-6";

const meta: Meta<typeof ItemImage> = {
  title: "Blocks/Item/ItemImage",
  component: ItemImage,
};

export default meta;
type Story = StoryObj<typeof ItemImage>;

export const Default: Story = {};
