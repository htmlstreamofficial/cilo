import type { Meta, StoryObj } from "@storybook/react-vite";

import { MissingValueChart } from "@/blocks/chart/b-chart-16";

const meta: Meta<typeof MissingValueChart> = {
  title: "Blocks/Chart/MissingValueChart",
  component: MissingValueChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MissingValueChart>;

export const Default: Story = {};
