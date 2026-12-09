import type { Meta, StoryObj } from "@storybook/react-vite";

import { CodeBlockDestructive } from "@/blocks/code-block/b-code-block-15";

const meta: Meta<typeof CodeBlockDestructive> = {
  title: "Blocks/CodeBlock/CodeBlockDestructive",
  component: CodeBlockDestructive,
};

export default meta;
type Story = StoryObj<typeof CodeBlockDestructive>;

export const Default: Story = {};
