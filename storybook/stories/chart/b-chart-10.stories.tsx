import type { Meta, StoryObj } from "@storybook/react-vite";

import { CategoryBarChart } from "@/blocks/chart/b-chart-10";

const meta: Meta<typeof CategoryBarChart> = {
  title: "Blocks/Chart/CategoryBarChart",
  component: CategoryBarChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CategoryBarChart>;

export const Default: Story = {};
