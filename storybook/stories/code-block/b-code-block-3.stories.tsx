import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockHeaderExample } from "@/blocks/code-block/b-code-block-3";

const meta: Meta<typeof CodeBlockHeaderExample> = {
  title: "Blocks/CodeBlock/CodeBlockHeaderExample",
  component: CodeBlockHeaderExample,
};

export default meta;
type Story = StoryObj<typeof CodeBlockHeaderExample>;

export const Default: Story = {};
