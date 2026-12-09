import type { Meta, StoryObj } from "@storybook/react-vite";

import { SingleOpenBranchTree } from "@/blocks/tree/b-tree-2";

const meta: Meta<typeof SingleOpenBranchTree> = {
  title: "Blocks/Tree/SingleOpenBranchTree",
  component: SingleOpenBranchTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SingleOpenBranchTree>;

export const Default: Story = {};
