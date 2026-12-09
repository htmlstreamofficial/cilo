import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockWrap } from "@/blocks/code-block/b-code-block-8";

const meta: Meta<typeof CodeBlockWrap> = {
  title: "Blocks/CodeBlock/CodeBlockWrap",
  component: CodeBlockWrap,
};

export default meta;
type Story = StoryObj<typeof CodeBlockWrap>;

export const Default: Story = {};
