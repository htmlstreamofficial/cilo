import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemFooterMeta } from "@/blocks/item/b-item-11";

const meta: Meta<typeof ItemFooterMeta> = {
  title: "Blocks/Item/ItemFooterMeta",
  component: ItemFooterMeta,
};

export default meta;
type Story = StoryObj<typeof ItemFooterMeta>;

export const Default: Story = {};
