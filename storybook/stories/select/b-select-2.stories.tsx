import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectAlignItem } from "@/blocks/select/b-select-2";

const meta: Meta<typeof SelectAlignItem> = {
  title: "Blocks/Select/SelectAlignItem",
  component: SelectAlignItem,
};

export default meta;
type Story = StoryObj<typeof SelectAlignItem>;

export const Default: Story = {};
