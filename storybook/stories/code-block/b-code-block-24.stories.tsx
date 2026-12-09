import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockMarkdown } from "@/blocks/code-block/b-code-block-24";

const meta: Meta<typeof CodeBlockMarkdown> = {
  title: "Blocks/CodeBlock/CodeBlockMarkdown",
  component: CodeBlockMarkdown,
};

export default meta;
type Story = StoryObj<typeof CodeBlockMarkdown>;

export const Default: Story = {};
