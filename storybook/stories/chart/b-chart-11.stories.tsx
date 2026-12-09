import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScatterRelationshipChart } from "@/blocks/chart/b-chart-11";

const meta: Meta<typeof ScatterRelationshipChart> = {
  title: "Blocks/Chart/ScatterRelationshipChart",
  component: ScatterRelationshipChart,
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ScatterRelationshipChart>;

export const Default: Story = {};
