import type { Meta, StoryObj } from "@storybook/react-vite";

import { MinimumLengthTextarea } from "@/blocks/textarea/b-textarea-9";

const meta: Meta<typeof MinimumLengthTextarea> = {
  title: "Blocks/Textarea/MinimumLengthTextarea",
  component: MinimumLengthTextarea,
};

export default meta;
type Story = StoryObj<typeof MinimumLengthTextarea>;

export const Default: Story = {};
