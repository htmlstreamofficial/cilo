import type { Meta, StoryObj } from "@storybook/react-vite";

import { RankedBarChart } from "@/blocks/chart/b-chart-14";

const meta: Meta<typeof RankedBarChart> = {
  title: "Blocks/Chart/RankedBarChart",
  component: RankedBarChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RankedBarChart>;

export const Default: Story = {};
