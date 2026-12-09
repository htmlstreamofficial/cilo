import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectionDetailItem } from "@/blocks/item/b-item-13";

const meta: Meta<typeof SelectionDetailItem> = {
  title: "Blocks/Item/SelectionDetailItem",
  component: SelectionDetailItem,
};

export default meta;
type Story = StoryObj<typeof SelectionDetailItem>;

export const Default: Story = {};
