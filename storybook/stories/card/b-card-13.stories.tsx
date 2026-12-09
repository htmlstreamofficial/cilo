import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkedCardWithSave } from "@/blocks/card/b-card-13";

const meta: Meta<typeof LinkedCardWithSave> = {
  title: "Blocks/Card/LinkedCardWithSave",
  component: LinkedCardWithSave,
};

export default meta;
type Story = StoryObj<typeof LinkedCardWithSave>;

export const Default: Story = {};
