import type { Meta, StoryObj } from "@storybook/react-vite";

import { AverageLineBarChart } from "@/blocks/chart/b-chart-26";

const meta: Meta<typeof AverageLineBarChart> = {
  title: "Blocks/Chart/AverageLineBarChart",
  component: AverageLineBarChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AverageLineBarChart>;

export const Default: Story = {};
