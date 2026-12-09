import type { Meta, StoryObj } from "@storybook/react-vite";

import { SelectableFileTree } from "@/blocks/tree/b-tree-1";

const meta: Meta<typeof SelectableFileTree> = {
  title: "Blocks/Tree/SelectableFileTree",
  component: SelectableFileTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SelectableFileTree>;

export const Default: Story = {};
