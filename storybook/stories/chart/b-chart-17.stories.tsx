import type { Meta, StoryObj } from "@storybook/react-vite";

import { LoadingRefreshChart } from "@/blocks/chart/b-chart-17";

const meta: Meta<typeof LoadingRefreshChart> = {
  title: "Blocks/Chart/LoadingRefreshChart",
  component: LoadingRefreshChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LoadingRefreshChart>;

export const Default: Story = {};
