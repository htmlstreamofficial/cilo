import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextareaButton } from "@/blocks/textarea/b-textarea-5";

const meta: Meta<typeof TextareaButton> = {
  title: "Blocks/Textarea/TextareaButton",
  component: TextareaButton,
};

export default meta;
type Story = StoryObj<typeof TextareaButton>;

export const Default: Story = {};
