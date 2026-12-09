import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockDiff } from "@/blocks/code-block/b-code-block-10";

const meta: Meta<typeof CodeBlockDiff> = {
  title: "Blocks/CodeBlock/CodeBlockDiff",
  component: CodeBlockDiff,
};

export default meta;
type Story = StoryObj<typeof CodeBlockDiff>;

export const Default: Story = {};
