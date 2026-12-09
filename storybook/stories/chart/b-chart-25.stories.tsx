import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectableBarsChart } from "@/blocks/chart/b-chart-25";

const meta: Meta<typeof SelectableBarsChart> = {
  title: "Blocks/Chart/SelectableBarsChart",
  component: SelectableBarsChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SelectableBarsChart>;

export const Default: Story = {};
