import type { Meta, StoryObj } from "@storybook/react-vite";

import { SparklineStat } from "@/blocks/chart/b-chart-31";

const meta: Meta<typeof SparklineStat> = {
  title: "Blocks/Chart/SparklineStat",
  component: SparklineStat,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SparklineStat>;

export const Default: Story = {};
