import type { Meta, StoryObj } from "@storybook/react-vite";

import { RegroupingGrainChart } from "@/blocks/chart/b-chart-28";

const meta: Meta<typeof RegroupingGrainChart> = {
  title: "Blocks/Chart/RegroupingGrainChart",
  component: RegroupingGrainChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RegroupingGrainChart>;

export const Default: Story = {};
