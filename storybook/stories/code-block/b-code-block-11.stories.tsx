import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockHeight } from "@/blocks/code-block/b-code-block-11";

const meta: Meta<typeof CodeBlockHeight> = {
  title: "Blocks/CodeBlock/CodeBlockHeight",
  component: CodeBlockHeight,
};

export default meta;
type Story = StoryObj<typeof CodeBlockHeight>;

export const Default: Story = {};
