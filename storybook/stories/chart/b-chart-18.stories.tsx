import type { Meta, StoryObj } from "@storybook/react-vite";

import { RangeSelectorChart } from "@/blocks/chart/b-chart-18";

const meta: Meta<typeof RangeSelectorChart> = {
  title: "Blocks/Chart/RangeSelectorChart",
  component: RangeSelectorChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RangeSelectorChart>;

export const Default: Story = {};
