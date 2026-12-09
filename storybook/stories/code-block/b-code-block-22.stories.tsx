import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockAnsi } from "@/blocks/code-block/b-code-block-22";

const meta: Meta<typeof CodeBlockAnsi> = {
  title: "Blocks/CodeBlock/CodeBlockAnsi",
  component: CodeBlockAnsi,
};

export default meta;
type Story = StoryObj<typeof CodeBlockAnsi>;

export const Default: Story = {};
