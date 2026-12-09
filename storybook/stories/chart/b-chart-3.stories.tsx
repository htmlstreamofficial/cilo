import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartBarDemoGrid } from "@/blocks/chart/b-chart-3";

const meta: Meta<typeof ChartBarDemoGrid> = {
  title: "Blocks/Chart/ChartBarDemoGrid",
  component: ChartBarDemoGrid,
};

export default meta;
type Story = StoryObj<typeof ChartBarDemoGrid>;

export const Default: Story = {};
