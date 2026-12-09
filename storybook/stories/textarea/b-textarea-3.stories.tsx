import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextareaDisabled } from "@/blocks/textarea/b-textarea-3";

const meta: Meta<typeof TextareaDisabled> = {
  title: "Blocks/Textarea/TextareaDisabled",
  component: TextareaDisabled,
};

export default meta;
type Story = StoryObj<typeof TextareaDisabled>;

export const Default: Story = {};
