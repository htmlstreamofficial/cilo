import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockLanguages } from "@/blocks/code-block/b-code-block-21";

const meta: Meta<typeof CodeBlockLanguages> = {
  title: "Blocks/CodeBlock/CodeBlockLanguages",
  component: CodeBlockLanguages,
};

export default meta;
type Story = StoryObj<typeof CodeBlockLanguages>;

export const Default: Story = {};
