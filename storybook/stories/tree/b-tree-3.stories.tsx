import type { Meta, StoryObj } from "@storybook/react-vite";

import { OutlineNavigationTree } from "@/blocks/tree/b-tree-3";

const meta: Meta<typeof OutlineNavigationTree> = {
  title: "Blocks/Tree/OutlineNavigationTree",
  component: OutlineNavigationTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof OutlineNavigationTree>;

export const Default: Story = {};
