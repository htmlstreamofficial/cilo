import type { Meta, StoryObj } from "@storybook/react-vite";

import { PeerRankChart } from "@/blocks/chart/b-chart-34";

const meta: Meta<typeof PeerRankChart> = {
  title: "Blocks/Chart/PeerRankChart",
  component: PeerRankChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PeerRankChart>;

export const Default: Story = {};
