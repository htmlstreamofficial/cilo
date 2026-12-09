import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckedAndOpenedRows } from "@/blocks/item/b-item-21";

const meta: Meta<typeof CheckedAndOpenedRows> = {
  title: "Blocks/Item/CheckedAndOpenedRows",
  component: CheckedAndOpenedRows,
};

export default meta;
type Story = StoryObj<typeof CheckedAndOpenedRows>;

export const Default: Story = {};
