import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockShowMore } from "@/blocks/code-block/b-code-block-12";

const meta: Meta<typeof CodeBlockShowMore> = {
  title: "Blocks/CodeBlock/CodeBlockShowMore",
  component: CodeBlockShowMore,
};

export default meta;
type Story = StoryObj<typeof CodeBlockShowMore>;

export const Default: Story = {};
