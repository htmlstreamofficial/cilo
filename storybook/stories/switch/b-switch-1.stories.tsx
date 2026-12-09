import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchDemo } from "@/blocks/switch/b-switch-1";

const meta: Meta<typeof SwitchDemo> = {
  title: "Blocks/Switch/SwitchDemo",
  component: SwitchDemo,
};

export default meta;
type Story = StoryObj<typeof SwitchDemo>;

export const Default: Story = {};
