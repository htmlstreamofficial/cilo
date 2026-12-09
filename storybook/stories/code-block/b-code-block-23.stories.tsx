import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockStreaming } from "@/blocks/code-block/b-code-block-23";

const meta: Meta<typeof CodeBlockStreaming> = {
  title: "Blocks/CodeBlock/CodeBlockStreaming",
  component: CodeBlockStreaming,
};

export default meta;
type Story = StoryObj<typeof CodeBlockStreaming>;

export const Default: Story = {};
