import type { Meta, StoryObj } from "@storybook/react-vite";

import { PlanVsActualChart } from "@/blocks/chart/b-chart-23";

const meta: Meta<typeof PlanVsActualChart> = {
  title: "Blocks/Chart/PlanVsActualChart",
  component: PlanVsActualChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PlanVsActualChart>;

export const Default: Story = {};
