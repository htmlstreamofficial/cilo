import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchDescription } from "@/blocks/switch/b-switch-2";

const meta: Meta<typeof SwitchDescription> = {
  title: "Blocks/Switch/SwitchDescription",
  component: SwitchDescription,
};

export default meta;
type Story = StoryObj<typeof SwitchDescription>;

export const Default: Story = {};
