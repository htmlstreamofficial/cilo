import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultiSelectDownloadTree } from "@/blocks/tree/b-tree-4";

const meta: Meta<typeof MultiSelectDownloadTree> = {
  title: "Blocks/Tree/MultiSelectDownloadTree",
  component: MultiSelectDownloadTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof MultiSelectDownloadTree>;

export const Default: Story = {};
