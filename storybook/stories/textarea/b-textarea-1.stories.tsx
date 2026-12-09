import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextareaDemo } from "@/blocks/textarea/b-textarea-1";

const meta: Meta<typeof TextareaDemo> = {
  title: "Blocks/Textarea/TextareaDemo",
  component: TextareaDemo,
};

export default meta;
type Story = StoryObj<typeof TextareaDemo>;

export const Default: Story = {};
