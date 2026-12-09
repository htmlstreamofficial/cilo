import type { Meta, StoryObj } from "@storybook/react-vite";

import { DonutShareChart } from "@/blocks/chart/b-chart-13";

const meta: Meta<typeof DonutShareChart> = {
  title: "Blocks/Chart/DonutShareChart",
  component: DonutShareChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DonutShareChart>;

export const Default: Story = {};
