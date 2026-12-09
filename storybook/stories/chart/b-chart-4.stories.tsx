import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartBarDemoAxis } from "@/blocks/chart/b-chart-4";

const meta: Meta<typeof ChartBarDemoAxis> = {
  title: "Blocks/Chart/ChartBarDemoAxis",
  component: ChartBarDemoAxis,
};

export default meta;
type Story = StoryObj<typeof ChartBarDemoAxis>;

export const Default: Story = {};
