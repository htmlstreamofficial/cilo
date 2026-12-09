import type { Meta, StoryObj } from "@storybook/react-vite";

import { LazyLoadingTree } from "@/blocks/tree/b-tree-9";

const meta: Meta<typeof LazyLoadingTree> = {
  title: "Blocks/Tree/LazyLoadingTree",
  component: LazyLoadingTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LazyLoadingTree>;

export const Default: Story = {};
