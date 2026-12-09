import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockSize } from "@/blocks/code-block/b-code-block-14";

const meta: Meta<typeof CodeBlockSize> = {
  title: "Blocks/CodeBlock/CodeBlockSize",
  component: CodeBlockSize,
};

export default meta;
type Story = StoryObj<typeof CodeBlockSize>;

export const Default: Story = {};
