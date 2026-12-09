import type { Meta, StoryObj } from "@storybook/react-vite";

import { LinkedCrosshairChart } from "@/blocks/chart/b-chart-37";

const meta: Meta<typeof LinkedCrosshairChart> = {
  title: "Blocks/Chart/LinkedCrosshairChart",
  component: LinkedCrosshairChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LinkedCrosshairChart>;

export const Default: Story = {};
