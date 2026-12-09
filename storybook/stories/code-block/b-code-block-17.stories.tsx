import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockTabs } from "@/blocks/code-block/b-code-block-17";

const meta: Meta<typeof CodeBlockTabs> = {
  title: "Blocks/CodeBlock/CodeBlockTabs",
  component: CodeBlockTabs,
};

export default meta;
type Story = StoryObj<typeof CodeBlockTabs>;

export const Default: Story = {};
