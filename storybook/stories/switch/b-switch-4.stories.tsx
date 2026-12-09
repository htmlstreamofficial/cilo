import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchDisabled } from "@/blocks/switch/b-switch-4";

const meta: Meta<typeof SwitchDisabled> = {
  title: "Blocks/Switch/SwitchDisabled",
  component: SwitchDisabled,
};

export default meta;
type Story = StoryObj<typeof SwitchDisabled>;

export const Default: Story = {};
