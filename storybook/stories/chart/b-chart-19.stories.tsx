import type { Meta, StoryObj } from "@storybook/react-vite";

import { TargetReferenceChart } from "@/blocks/chart/b-chart-19";

const meta: Meta<typeof TargetReferenceChart> = {
  title: "Blocks/Chart/TargetReferenceChart",
  component: TargetReferenceChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TargetReferenceChart>;

export const Default: Story = {};
