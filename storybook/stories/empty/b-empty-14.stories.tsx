import type { Meta, StoryObj } from "@storybook/react-vite";

import { NoOpenAlerts } from "@/blocks/empty/b-empty-14";

const meta: Meta<typeof NoOpenAlerts> = {
  title: "Blocks/Empty/NoOpenAlerts",
  component: NoOpenAlerts,
};

export default meta;
type Story = StoryObj<typeof NoOpenAlerts>;

export const Default: Story = {};
