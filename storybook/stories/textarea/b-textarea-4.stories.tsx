import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextareaInvalid } from "@/blocks/textarea/b-textarea-4";

const meta: Meta<typeof TextareaInvalid> = {
  title: "Blocks/Textarea/TextareaInvalid",
  component: TextareaInvalid,
};

export default meta;
type Story = StoryObj<typeof TextareaInvalid>;

export const Default: Story = {};
