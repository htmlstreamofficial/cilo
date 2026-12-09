import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemDropdown } from "@/blocks/item/b-item-10";

const meta: Meta<typeof ItemDropdown> = {
  title: "Blocks/Item/ItemDropdown",
  component: ItemDropdown,
};

export default meta;
type Story = StoryObj<typeof ItemDropdown>;

export const Default: Story = {};
