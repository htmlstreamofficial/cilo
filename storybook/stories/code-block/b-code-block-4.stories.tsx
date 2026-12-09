import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockActionsExample } from "@/blocks/code-block/b-code-block-4";

const meta: Meta<typeof CodeBlockActionsExample> = {
  title: "Blocks/CodeBlock/CodeBlockActionsExample",
  component: CodeBlockActionsExample,
};

export default meta;
type Story = StoryObj<typeof CodeBlockActionsExample>;

export const Default: Story = {};
