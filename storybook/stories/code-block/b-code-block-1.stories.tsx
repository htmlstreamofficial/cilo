import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockDemo } from "@/blocks/code-block/b-code-block-1";

const meta: Meta<typeof CodeBlockDemo> = {
  title: "Blocks/CodeBlock/CodeBlockDemo",
  component: CodeBlockDemo,
};

export default meta;
type Story = StoryObj<typeof CodeBlockDemo>;

export const Default: Story = {};
