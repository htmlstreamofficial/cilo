import type { Meta, StoryObj } from "@storybook/react-vite";

import { MetricDrilldownDialog } from "@/blocks/dialog/b-dialog-7";

const meta: Meta<typeof MetricDrilldownDialog> = {
  title: "Blocks/Dialog/MetricDrilldownDialog",
  component: MetricDrilldownDialog,
};

export default meta;
type Story = StoryObj<typeof MetricDrilldownDialog>;

export const Default: Story = {};
