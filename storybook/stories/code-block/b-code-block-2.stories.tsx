import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockBasic } from "@/blocks/code-block/b-code-block-2";

const meta: Meta<typeof CodeBlockBasic> = {
  title: "Blocks/CodeBlock/CodeBlockBasic",
  component: CodeBlockBasic,
};

export default meta;
type Story = StoryObj<typeof CodeBlockBasic>;

export const Default: Story = {};
