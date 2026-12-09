import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectGroupsDemo } from "@/blocks/select/b-select-3";

const meta: Meta<typeof SelectGroupsDemo> = {
  title: "Blocks/Select/SelectGroupsDemo",
  component: SelectGroupsDemo,
};

export default meta;
type Story = StoryObj<typeof SelectGroupsDemo>;

export const Default: Story = {};
