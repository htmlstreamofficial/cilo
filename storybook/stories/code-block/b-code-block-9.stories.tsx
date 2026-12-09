import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockHighlightedLines } from "@/blocks/code-block/b-code-block-9";

const meta: Meta<typeof CodeBlockHighlightedLines> = {
  title: "Blocks/CodeBlock/CodeBlockHighlightedLines",
  component: CodeBlockHighlightedLines,
};

export default meta;
type Story = StoryObj<typeof CodeBlockHighlightedLines>;

export const Default: Story = {};
