import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockTypeset } from "@/blocks/code-block/b-code-block-19";

const meta: Meta<typeof CodeBlockTypeset> = {
  title: "Blocks/CodeBlock/CodeBlockTypeset",
  component: CodeBlockTypeset,
};

export default meta;
type Story = StoryObj<typeof CodeBlockTypeset>;

export const Default: Story = {};
