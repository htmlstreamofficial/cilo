import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockShowMoreScroll } from "@/blocks/code-block/b-code-block-13";

const meta: Meta<typeof CodeBlockShowMoreScroll> = {
  title: "Blocks/CodeBlock/CodeBlockShowMoreScroll",
  component: CodeBlockShowMoreScroll,
};

export default meta;
type Story = StoryObj<typeof CodeBlockShowMoreScroll>;

export const Default: Story = {};
