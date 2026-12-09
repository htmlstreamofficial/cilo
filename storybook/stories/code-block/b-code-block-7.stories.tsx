import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockStartLine } from "@/blocks/code-block/b-code-block-7";

const meta: Meta<typeof CodeBlockStartLine> = {
  title: "Blocks/CodeBlock/CodeBlockStartLine",
  component: CodeBlockStartLine,
};

export default meta;
type Story = StoryObj<typeof CodeBlockStartLine>;

export const Default: Story = {};
