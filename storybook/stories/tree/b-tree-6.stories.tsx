import type { Meta, StoryObj } from "@storybook/react-vite";

import { SingleBranchSortableTree } from "@/blocks/tree/b-tree-6";

const meta: Meta<typeof SingleBranchSortableTree> = {
  title: "Blocks/Tree/SingleBranchSortableTree",
  component: SingleBranchSortableTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SingleBranchSortableTree>;

export const Default: Story = {};
