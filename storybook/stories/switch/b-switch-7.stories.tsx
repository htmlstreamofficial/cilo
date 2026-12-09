import type { Meta, StoryObj } from "@storybook/react-vite";

import { SwitchScheduledRuns } from "@/blocks/switch/b-switch-7";

const meta: Meta<typeof SwitchScheduledRuns> = {
  title: "Blocks/Switch/SwitchScheduledRuns",
  component: SwitchScheduledRuns,
};

export default meta;
type Story = StoryObj<typeof SwitchScheduledRuns>;

export const Default: Story = {};
