import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockLineNumbers } from "@/blocks/code-block/b-code-block-6";

const meta: Meta<typeof CodeBlockLineNumbers> = {
  title: "Blocks/CodeBlock/CodeBlockLineNumbers",
  component: CodeBlockLineNumbers,
};

export default meta;
type Story = StoryObj<typeof CodeBlockLineNumbers>;

export const Default: Story = {};
