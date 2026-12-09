import type { Meta, StoryObj } from "@storybook/react-vite";

import { MasterSwitchKeptChoices } from "@/blocks/switch/b-switch-11";

const meta: Meta<typeof MasterSwitchKeptChoices> = {
  title: "Blocks/Switch/MasterSwitchKeptChoices",
  component: MasterSwitchKeptChoices,
};

export default meta;
type Story = StoryObj<typeof MasterSwitchKeptChoices>;

export const Default: Story = {};
