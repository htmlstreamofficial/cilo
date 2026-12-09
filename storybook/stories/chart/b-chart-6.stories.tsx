import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartBarDemoLegend } from "@/blocks/chart/b-chart-6";

const meta: Meta<typeof ChartBarDemoLegend> = {
  title: "Blocks/Chart/ChartBarDemoLegend",
  component: ChartBarDemoLegend,
};

export default meta;
type Story = StoryObj<typeof ChartBarDemoLegend>;

export const Default: Story = {};
