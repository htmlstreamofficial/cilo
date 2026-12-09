import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemInlineConfirm } from "@/blocks/item/b-item-12";

const meta: Meta<typeof ItemInlineConfirm> = {
  title: "Blocks/Item/ItemInlineConfirm",
  component: ItemInlineConfirm,
};

export default meta;
type Story = StoryObj<typeof ItemInlineConfirm>;

export const Default: Story = {};
