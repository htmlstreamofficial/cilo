import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockFloatingActions } from "@/blocks/code-block/b-code-block-5";

const meta: Meta<typeof CodeBlockFloatingActions> = {
  title: "Blocks/CodeBlock/CodeBlockFloatingActions",
  component: CodeBlockFloatingActions,
};

export default meta;
type Story = StoryObj<typeof CodeBlockFloatingActions>;

export const Default: Story = {};
