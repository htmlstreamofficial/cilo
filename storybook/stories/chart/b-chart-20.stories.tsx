import type { Meta, StoryObj } from "@storybook/react-vite";

import { CompactTrendChart } from "@/blocks/chart/b-chart-20";

const meta: Meta<typeof CompactTrendChart> = {
  title: "Blocks/Chart/CompactTrendChart",
  component: CompactTrendChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CompactTrendChart>;

export const Default: Story = {};
