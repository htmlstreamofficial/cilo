import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkedHighlightChart } from "@/blocks/chart/b-chart-30";

const meta: Meta<typeof LinkedHighlightChart> = {
  title: "Blocks/Chart/LinkedHighlightChart",
  component: LinkedHighlightChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LinkedHighlightChart>;

export const Default: Story = {};
