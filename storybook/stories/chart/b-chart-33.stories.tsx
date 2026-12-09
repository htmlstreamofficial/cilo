import type { Meta, StoryObj } from "@storybook/react-vite";

import { MirroredBarsChart } from "@/blocks/chart/b-chart-33";

const meta: Meta<typeof MirroredBarsChart> = {
  title: "Blocks/Chart/MirroredBarsChart",
  component: MirroredBarsChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MirroredBarsChart>;

export const Default: Story = {};
