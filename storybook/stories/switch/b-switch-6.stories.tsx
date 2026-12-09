import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchSizes } from "@/blocks/switch/b-switch-6";

const meta: Meta<typeof SwitchSizes> = {
  title: "Blocks/Switch/SwitchSizes",
  component: SwitchSizes,
};

export default meta;
type Story = StoryObj<typeof SwitchSizes>;

export const Default: Story = {};
