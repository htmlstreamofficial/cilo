import type { Meta, StoryObj } from "@storybook/react-vite";

import { DumbbellChart } from "@/blocks/chart/b-chart-29";

const meta: Meta<typeof DumbbellChart> = {
  title: "Blocks/Chart/DumbbellChart",
  component: DumbbellChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DumbbellChart>;

export const Default: Story = {};
