import type { Meta, StoryObj } from "@storybook/react-vite";

import { NestingLimitTree } from "@/blocks/tree/b-tree-10";

const meta: Meta<typeof NestingLimitTree> = {
  title: "Blocks/Tree/NestingLimitTree",
  component: NestingLimitTree,
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NestingLimitTree>;

export const Default: Story = {};
