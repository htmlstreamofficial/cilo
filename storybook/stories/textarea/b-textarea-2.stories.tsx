import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextareaField } from "@/blocks/textarea/b-textarea-2";

const meta: Meta<typeof TextareaField> = {
  title: "Blocks/Textarea/TextareaField",
  component: TextareaField,
};

export default meta;
type Story = StoryObj<typeof TextareaField>;

export const Default: Story = {};
