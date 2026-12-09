import type { Meta, StoryObj } from "@storybook/react-vite";

import { ItemVariant } from "@/blocks/item/b-item-2";

const meta: Meta<typeof ItemVariant> = {
  title: "Blocks/Item/ItemVariant",
  component: ItemVariant,
};

export default meta;
type Story = StoryObj<typeof ItemVariant>;

export const Default: Story = {};
