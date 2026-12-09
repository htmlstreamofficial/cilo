import type { Meta, StoryObj } from "@storybook/react-vite";

import { CheckboxScopeTree } from "@/blocks/tree/b-tree-7";

const meta: Meta<typeof CheckboxScopeTree> = {
  title: "Blocks/Tree/CheckboxScopeTree",
  component: CheckboxScopeTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CheckboxScopeTree>;

export const Default: Story = {};
