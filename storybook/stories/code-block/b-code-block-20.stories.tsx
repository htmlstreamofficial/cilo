import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockHighlighting } from "@/blocks/code-block/b-code-block-20";

const meta: Meta<typeof CodeBlockHighlighting> = {
  title: "Blocks/CodeBlock/CodeBlockHighlighting",
  component: CodeBlockHighlighting,
};

export default meta;
type Story = StoryObj<typeof CodeBlockHighlighting>;

export const Default: Story = {};
