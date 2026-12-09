import type { Meta, StoryObj } from "@storybook/react-vite";

import { RangePager } from "@/blocks/button-group/b-button-group-19";

const meta: Meta<typeof RangePager> = {
  title: "Blocks/ButtonGroup/RangePager",
  component: RangePager,
};

export default meta;
type Story = StoryObj<typeof RangePager>;

export const Default: Story = {};
