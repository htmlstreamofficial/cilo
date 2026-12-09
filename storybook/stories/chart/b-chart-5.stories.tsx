import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartBarDemoTooltip } from "@/blocks/chart/b-chart-5";

const meta: Meta<typeof ChartBarDemoTooltip> = {
  title: "Blocks/Chart/ChartBarDemoTooltip",
  component: ChartBarDemoTooltip,
};

export default meta;
type Story = StoryObj<typeof ChartBarDemoTooltip>;

export const Default: Story = {};
