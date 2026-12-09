import type { Meta, StoryObj } from "@storybook/react-vite";

import { WaterfallChart } from "@/blocks/chart/b-chart-22";

const meta: Meta<typeof WaterfallChart> = {
  title: "Blocks/Chart/WaterfallChart",
  component: WaterfallChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof WaterfallChart>;

export const Default: Story = {};
