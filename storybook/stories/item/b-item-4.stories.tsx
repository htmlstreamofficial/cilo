import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemIcon } from "@/blocks/item/b-item-4";

const meta: Meta<typeof ItemIcon> = {
  title: "Blocks/Item/ItemIcon",
  component: ItemIcon,
};

export default meta;
type Story = StoryObj<typeof ItemIcon>;

export const Default: Story = {};
