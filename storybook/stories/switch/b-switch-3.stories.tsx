import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchChoiceCard } from "@/blocks/switch/b-switch-3";

const meta: Meta<typeof SwitchChoiceCard> = {
  title: "Blocks/Switch/SwitchChoiceCard",
  component: SwitchChoiceCard,
};

export default meta;
type Story = StoryObj<typeof SwitchChoiceCard>;

export const Default: Story = {};
