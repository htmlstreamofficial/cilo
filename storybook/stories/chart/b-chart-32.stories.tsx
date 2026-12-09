import type { Meta, StoryObj } from "@storybook/react-vite";

import { LongTailPieChart } from "@/blocks/chart/b-chart-32";

const meta: Meta<typeof LongTailPieChart> = {
  title: "Blocks/Chart/LongTailPieChart",
  component: LongTailPieChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LongTailPieChart>;

export const Default: Story = {};
