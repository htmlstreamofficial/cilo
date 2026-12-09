import type { Meta, StoryObj } from "@storybook/react-vite";

import { RowsWithANextStep } from "@/blocks/item/b-item-25";

const meta: Meta<typeof RowsWithANextStep> = {
  title: "Blocks/Item/RowsWithANextStep",
  component: RowsWithANextStep,
};

export default meta;
type Story = StoryObj<typeof RowsWithANextStep>;

export const Default: Story = {};
