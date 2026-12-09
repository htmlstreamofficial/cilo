import type { Meta, StoryObj } from "@storybook/react-vite";

import { SortableNumberedTree } from "@/blocks/tree/b-tree-5";

const meta: Meta<typeof SortableNumberedTree> = {
  title: "Blocks/Tree/SortableNumberedTree",
  component: SortableNumberedTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SortableNumberedTree>;

export const Default: Story = {};
