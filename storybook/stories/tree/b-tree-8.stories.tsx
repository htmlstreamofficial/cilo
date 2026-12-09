import type { Meta, StoryObj } from "@storybook/react-vite";

import { CreateAndRenameTree } from "@/blocks/tree/b-tree-8";

const meta: Meta<typeof CreateAndRenameTree> = {
  title: "Blocks/Tree/CreateAndRenameTree",
  component: CreateAndRenameTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CreateAndRenameTree>;

export const Default: Story = {};
