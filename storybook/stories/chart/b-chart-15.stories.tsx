import type { Meta, StoryObj } from "@storybook/react-vite";

import { LegendToggleChart } from "@/blocks/chart/b-chart-15";

const meta: Meta<typeof LegendToggleChart> = {
  title: "Blocks/Chart/LegendToggleChart",
  component: LegendToggleChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LegendToggleChart>;

export const Default: Story = {};
