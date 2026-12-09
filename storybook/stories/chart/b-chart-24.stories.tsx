import type { Meta, StoryObj } from "@storybook/react-vite";

import { CapacityBarsChart } from "@/blocks/chart/b-chart-24";

const meta: Meta<typeof CapacityBarsChart> = {
  title: "Blocks/Chart/CapacityBarsChart",
  component: CapacityBarsChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CapacityBarsChart>;

export const Default: Story = {};
