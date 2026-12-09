import type { Meta, StoryObj } from "@storybook/react-vite";

import { PickAndPairItems } from "@/blocks/item/b-item-17";

const meta: Meta<typeof PickAndPairItems> = {
  title: "Blocks/Item/PickAndPairItems",
  component: PickAndPairItems,
};

export default meta;
type Story = StoryObj<typeof PickAndPairItems>;

export const Default: Story = {};
