import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectDisabled } from "@/blocks/select/b-select-5";

const meta: Meta<typeof SelectDisabled> = {
  title: "Blocks/Select/SelectDisabled",
  component: SelectDisabled,
};

export default meta;
type Story = StoryObj<typeof SelectDisabled>;

export const Default: Story = {};
