import type { Meta, StoryObj } from "@storybook/react-vite";

import { RailLaneCollapsible } from "@/blocks/collapsible/b-collapsible-5";

const meta: Meta<typeof RailLaneCollapsible> = {
  title: "Blocks/Collapsible/RailLaneCollapsible",
  component: RailLaneCollapsible,
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof RailLaneCollapsible>;

export const Default: Story = {};
