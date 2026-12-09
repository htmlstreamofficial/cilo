import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchInvalid } from "@/blocks/switch/b-switch-5";

const meta: Meta<typeof SwitchInvalid> = {
  title: "Blocks/Switch/SwitchInvalid",
  component: SwitchInvalid,
};

export default meta;
type Story = StoryObj<typeof SwitchInvalid>;

export const Default: Story = {};
