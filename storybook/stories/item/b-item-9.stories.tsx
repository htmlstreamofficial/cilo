import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemLink } from "@/blocks/item/b-item-9";

const meta: Meta<typeof ItemLink> = {
  title: "Blocks/Item/ItemLink",
  component: ItemLink,
};

export default meta;
type Story = StoryObj<typeof ItemLink>;

export const Default: Story = {};
