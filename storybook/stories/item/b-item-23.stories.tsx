import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemWithMetaLine } from "@/blocks/item/b-item-23";

const meta: Meta<typeof ItemWithMetaLine> = {
  title: "Blocks/Item/ItemWithMetaLine",
  component: ItemWithMetaLine,
};

export default meta;
type Story = StoryObj<typeof ItemWithMetaLine>;

export const Default: Story = {};
