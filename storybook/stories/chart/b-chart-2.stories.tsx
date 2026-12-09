import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChartExample } from "@/blocks/chart/b-chart-2";

const meta: Meta<typeof ChartExample> = {
  title: "Blocks/Chart/ChartExample",
  component: ChartExample,
};

export default meta;
type Story = StoryObj<typeof ChartExample>;

export const Default: Story = {};
