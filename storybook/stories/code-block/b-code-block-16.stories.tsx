import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockTrace } from "@/blocks/code-block/b-code-block-16";

const meta: Meta<typeof CodeBlockTrace> = {
  title: "Blocks/CodeBlock/CodeBlockTrace",
  component: CodeBlockTrace,
};

export default meta;
type Story = StoryObj<typeof CodeBlockTrace>;

export const Default: Story = {};
