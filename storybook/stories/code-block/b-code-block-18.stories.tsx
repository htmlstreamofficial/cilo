import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockChat } from "@/blocks/code-block/b-code-block-18";

const meta: Meta<typeof CodeBlockChat> = {
  title: "Blocks/CodeBlock/CodeBlockChat",
  component: CodeBlockChat,
};

export default meta;
type Story = StoryObj<typeof CodeBlockChat>;

export const Default: Story = {};
