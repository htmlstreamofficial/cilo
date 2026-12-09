import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartDemo } from "@/blocks/chart/b-chart-1";

const meta: Meta<typeof ChartDemo> = {
  title: "Blocks/Chart/ChartDemo",
  component: ChartDemo,
};

export default meta;
type Story = StoryObj<typeof ChartDemo>;

export const Default: Story = {};
