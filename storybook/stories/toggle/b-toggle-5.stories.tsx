import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleDisabled } from "@/blocks/toggle/b-toggle-5";

const meta: Meta<typeof ToggleDisabled> = {
  title: "Blocks/Toggle/ToggleDisabled",
  component: ToggleDisabled,
};

export default meta;
type Story = StoryObj<typeof ToggleDisabled>;

export const Default: Story = {};
